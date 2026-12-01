import { ay, h } from './sources.js';
import { surahs } from './surahs.js';
import { names, groups, byId, related, sourceLink } from './asma/names.js';

const pair = text => text.split('~');
const titleOf = name => [name.ru,name.latin];
const q = (id, prompt, options, review, refs, tip, extra={}) => ({
  id, prompt:pair(prompt), options:options.map(pair), correct:0, review:pair(review), refs, tip:pair(tip),
  pages:{ismail:[]}, verse:'', ...extra
});
const nameOptions = names => names.map(n => [n.ru,n.latin].join('~'));
const list = (values, minimum=4) => [...new Set(values)].slice(0,minimum);
const catalogue = Object.fromEntries(surahs.map(row=>[row[0],row]));
export const asmaGroups = groups;
export const asmaNames = names;
export const nameRoomLimit = 40;
export function selectedAsmaNames(ids) {
  if (typeof ids !== 'string' || !/^[0-9]{1,2}(,[0-9]{1,2}){0,98}$/.test(ids)) return [];
  const selection = new Set(ids.split(',').map(Number));
  return names.filter(name => selection.has(name.id));
}
export function asmaSetTitle(ids) {
  const count = selectedAsmaNames(ids).length;
  return ['Выбранные имена · '+count, 'Selected names · '+count];
}
export const surahInfo = code => Object.hasOwn(catalogue,code)?catalogue[code]:undefined;
export const surahTitle = row => [row[1],row[2]];
export const audioByVerse = index => 'https://cdn.alislam.ru/quran/audio/128/ar.alafasy/'+index+'.mp3';
export const audioBySurah = number => 'https://cdn.alislam.ru/quran/audio-surah/128/ar.alafasy/'+number+'.mp3';
export const taF = (number, locale='ru') =>
  'https://saadi.islamenc.com/'+(locale==='en'?'ar':'ru')+'/browse/tafsir/saadi/'+number;
export const provider = {
  ar:'https://alquran.cloud/credits', audio:'https://alquran.cloud/cdn',
  ru:'https://quranenc.com/en/browse/russian_rwwad', en:'https://quranenc.com/en/browse/english_rwwad', licence:'https://quranenc.com/en/home/about/conditions'
};
export const asmaRefs = name => name.refs.map(sourceLink).filter(ref=>ref.url.startsWith('https://quran.com/')||/^https:\/\/sunnah\.com\/(bukhari|muslim):[0-9]+[a-z]?$/.test(ref.url))
  .map(ref=>({url:ref.url,label:ref.url.includes('quran.com')?['Коран '+ref.label,'Quran '+ref.label]:[ref.label,ref.label]}));
function sourceForName(name) {
  const sources=asmaRefs(name);
  return sources.length?sources:[ay('7:180')];
}
function nameQuestions(name, candidates) {
  const [ru,en]=titleOf(name);
  const variants=list([name,...related(name),...candidates,...names].filter((n,i,arr)=>arr.findIndex(x=>x.meaning[0]===n.meaning[0]||x.meaning[1]===n.meaning[1])===i));
  const sources=sourceForName(name), note=name.note.join('~'), tip=name.cue.join('~');
  const meaning=q('meaning-'+name.id,'Какое пояснение подходит к имени «'+ru+'»?~Which study gloss belongs to '+en+'?',
    variants.map(n=>n.meaning.join('~')),note,sources,tip,{format:'meaning',arabic:name.ar});
  const reverse=q('recognize-'+name.id,'Какое имя помогает вспомнить смысл «'+name.meaning[0]+'»?~Which name goes with the gloss “'+name.meaning[1]+'”?',
    nameOptions(variants),note,sources,tip,{format:'recognize'});
  const Arabic=q('arabic-'+name.id,'Какое имя здесь написано?~Which name is written here?',
    nameOptions(variants),note,sources,tip,{format:'recognize',arabic:name.ar});
  return [meaning,reverse,Arabic];
}
export function asmaQuiz(group,id) {
  if (group === 'set') {
    const set = selectedAsmaNames(id);
    return set.flatMap(name => nameQuestions(name,set));
  }
  const focus=group==='name'?byId.get(Number(id)):null;
  const set=focus?list([focus,...related(focus),...names.filter(n=>n.group===focus.group),...names],4):
    names.filter(n=>group==='all'||n.group===group);
  if(!set.length)return [];
  if(group==='all')return Object.keys(groups).flatMap(key=>names.filter(n=>n.group===key).slice(0,2).map(n=>nameQuestions(n,set)[0]));
  const pool=set.flatMap(n=>nameQuestions(n,set));
  if(focus){
    const same=sourceForName(focus).find(x=>x.url.includes('quran.com/')&&!x.url.endsWith('/7/180'));
    const others=list([same,...asmaRefs(set[1]),...asmaRefs(set[2]),ay('1:5'),ay('114:2'),ay('2:1')].filter(x=>x?.url.includes('quran.com/')).map(x=>x.label.join('~')));
    if(same&&others.length===4)pool.push(q('citation-'+focus.id,'На какой аят опирается карточка имени «'+focus.ru+'»?~Which verse is cited on the card for '+focus.latin+'?',
      others,focus.note.join('~'),[same],focus.cue.join('~'),{format:'source'}));
  }
  return pool;
}

const Q=(id,p,options,review,ref,tip,extra={})=>q(id,p,options.split('|'),review,
  ref.split(',').map(r=>r.startsWith('h:')?h(r.slice(2)):r.startsWith('m:')?h(r.slice(2),'muslim'):ay(r)),tip,extra);
const T=(title,desc,refs,questions)=>({title:pair(title),desc:desc.map(pair),refs:refs.map(r=>ay(r)),questions});

export const quranTopics = {
  relief:T('Трудность и облегчение~Hardship and relief',[
    'В «Аш-Шарх» слова о трудности и облегчении повторены дважды. До них сура напоминает о снятой ноше, а после зовёт к усердию и обращению к Господу.~Ash-Sharh repeats the statement about hardship and ease. It first recalls a lifted burden, then calls to continued effort and turning toward the Lord.',
    'В «Ад-Духа» утешение соседствует с памятью о сиротстве и конкретными наставлениями: достойно обращаться с сиротой и тем, кто просит помощи.~In Ad-Duha, reassurance sits beside the memory of orphanhood and concrete guidance on how to treat an orphan and a person asking for help.'
  ],['94:1–8','93:3–11','2:153'],[
    Q('relief-pair','Что повторяется в аятах 94:5–6?~What is repeated in 94:5–6?','Трудность и облегчение~Hardship and relief|Знание и богатство~Knowledge and wealth|День и ночь~Day and night|Ветер и дождь~Wind and rain','В обоих аятах вместе названы трудность и облегчение.~Both verses mention hardship together with ease.','94:5–6','Сура недавно напомнила о снятой ноше.~The surah has just recalled the burden that was lifted.'),
    Q('relief-after','К чему призывают последние аяты «Аш-Шарх»?~What do the closing verses of Ash-Sharh call for?','К усердию после завершения дела и обращению к Господу~Continued effort after finishing and turning to the Lord|К прекращению любого труда~Stopping all work|К переселению~Migration|К сбору каравана~Gathering a caravan','Аяты 7–8 переходят от утешения к действию и обращению к Аллаху.~Verses 7–8 move from reassurance to effort and turning toward Allah.','94:7–8','Посмотри, куда направляется стремление после освобождения от дела.~Notice where longing is directed when one has finished.'),
    Q('relief-orphan','Какое наставление дано в конце «Ад-Духа»?~Which instruction comes at the end of Ad-Duha?','Не притеснять сироту~Do not mistreat the orphan|Всегда скрывать помощь~Always hide help|Отказывать всякому просителю~Turn away anyone who asks|Не вспоминать о милости~Do not recall any kindness','Утешение в суре связано с тем, как человек поступает с другими. В 93:9 отдельно упомянут сирота.~The reassurance leads to conduct toward others. Verse 93:9 names the orphan.','93:6–11','В начале этого эпизода Пророку ﷺ напомнили, как Аллах дал ему приют.~Earlier in this passage the Prophet ﷺ is reminded of the shelter Allah gave him.'),
    Q('relief-patience','С чем стоит терпение рядом в 2:153?~What is paired with patience in 2:153?','С молитвой~Prayer|С молчанием~Silence|С богатством~Wealth|С путешествием~Travel','Верующим предложено искать помощи в терпении и молитве.~Believers are told to seek help through patience and prayer.','2:153','В аяте названы два средства, одно из них связано с поклонением.~The verse gives two means, one of them an act of worship.'),
    Q('relief-aduha','Какое переживание затрагивает начало «Ад-Духа»?~What concern does the opening of Ad-Duha address?','Страх, что Господь оставил тебя~Fear of being forsaken by the Lord|Страх потерять караван~Fear of losing a caravan|Страх лишиться трона~Fear of losing a throne|Тревога, что море не расступится~Fear that the sea may not part','В 93:3 Пророк ﷺ получает заверение о том, что Господь не оставил его.~In 93:3 the Prophet ﷺ is reassured that his Lord has not forsaken him.','93:1–5','Вспомни обращение к Пророку ﷺ после упоминания утра и ночи.~Recall the address to the Prophet ﷺ after morning and night.'),
    Q('relief-listen','Какую мысль ты слышишь в этом аяте?~What idea does this recitation express?','С трудностью приходит облегчение~With hardship comes ease|Всевышний научил посредством пера~The Lord taught by the pen|Аллах создал человека из сгустка~Allah created the human from a clinging clot|Приведи семью к молитве~Call your household to prayer','Это 94:5. Его смысл повторён в следующем аяте.~This is 94:5. Its meaning is repeated in the next verse.','94:5–6','Прислушайся к паре слов «‘уср» и «юср».~Listen for the pair of words ‘usr and yusr.',{audio:6095,format:'audio'})
  ]),
  hijra:T('Хиджра в Коране~The Hijra in the Quran',[
    'В аяте 9:40 внимание сосредоточено на двух людях в укрытии и словах, которыми Пророк ﷺ утешает спутника. Хадис помогает узнать, кто был рядом и кто помогал с дороги.~Verse 9:40 focuses on two people in hiding and on how the Prophet ﷺ reassures his companion. Hadith supplies names and details about the way they were helped.',
    'В 8:72 говорится о тех, кто переселился, и о тех, кто дал им приют и поддержку. Так хиджра связывает испытание в дороге с ответственностью тех, кто встречает переселенцев.~Verse 8:72 speaks of people who emigrated and those who sheltered and supported them. The journey is connected to the responsibilities of the people receiving the migrants.'
  ],['9:40','8:72','16:41'],[
    Q('qh-place','В каком месте происходят события 9:40?~Where does the episode in 9:40 take place?','В пещере~In a cave|В мечети~In a mosque|У колодца~By a well|У моря~At the sea','Аят упоминает двух спутников в пещере. Хадис рассказывает об Абу Бакре и укрытии в Сауре.~The verse mentions two companions in a cave. The hadith identifies Abu Bakr and the cave of Thawr.','9:40,h:3905','Люди были в укрытии и опасались преследователей.~They were hiding and feared being pursued.'),
    Q('qh-comfort','Чем Пророк ﷺ утешил спутника согласно 9:40?~How did the Prophet ﷺ comfort his companion in 9:40?','Напомнил, что Аллах с ними~He reminded him Allah was with them|Предложил вернуться в Мекку~He suggested returning to Mecca|Рассказал о постройке Каабы~He spoke about building the Kaaba|Позвал людей из Медины~He called people from Medina','Утешение связано с поддержкой Аллаха в тот момент, когда путникам угрожала опасность.~The reassurance is about Allah’s support when the travelers were in danger.','9:40','Вспомни, на чью помощь они надеялись.~Think of whose help they counted on.'),
    Q('qh-ansar','Какие две группы названы рядом в 8:72?~Which two groups are brought together in 8:72?','Переселившиеся и давшие им приют~The emigrants and those who gave them shelter|Лучники и всадники~Archers and riders|Торговцы и пастухи~Merchants and shepherds|Братья Юсуфа и советники~Yusuf’s brothers and advisers','Аят говорит как о переселившихся, так и о тех, кто укрыл и поддержал их.~The verse speaks both of those who migrated and of people who sheltered and supported them.','8:72','Одна группа уезжает, другая принимает её.~One group leaves and the other receives them.'),
    Q('qh-source','Где можно узнать имя спутника, который укрылся в Сауре?~Where can you find the name of the companion who hid at Thawr?','В рассказе Аиши у аль-Бухари~In Aisha’s account in Al-Bukhari|В суре «Аль-Филь»~In Surah Al-Fil|В начале суры «Аш-Шарх»~At the opening of Ash-Sharh|В рассказе о Юсуфе~In the account of Yusuf','В 9:40 спутник не назван по имени. В хадисе Аиша рассказывает об Абу Бакре, его семье и подготовке дороги.~The companion is unnamed in 9:40. In the hadith Aisha tells of Abu Bakr, his family and the preparations for the journey.','9:40,h:3905','Открой рассказ, в котором подробно описана дорога из Мекки.~Look for the narration that describes the journey from Mecca in detail.'),
    Q('qh-road','Какой довод в 16:41 связан с переселением?~What circumstance is connected to emigration in 16:41?','Люди ушли после того, как испытали несправедливость~People emigrated after suffering injustice|Люди вышли на морской промысел~People set out to fish at sea|Люди пошли покупать хлеб~People went to buy bread|Люди устроили торговую ярмарку~People held a trade fair','Аят обещает благо тем, кто переселился ради Аллаха после перенесённой несправедливости.~The verse promises good to those who migrated for Allah after suffering injustice.','16:41','Вспомни, почему людям может быть трудно остаться на родине.~Think why it may be difficult for people to remain in their homeland.')
  ]),
  mercy:T('Милость и надежда~Mercy and hope',[
    'В 39:53 к человеку обращаются после его собственных проступков. Аят о надежде соседствует с призывом вернуться к Господу, пока можно действовать.~Verse 39:53 addresses a person after their wrongdoing. Reassurance is followed by a call to return to the Lord while there is time to act.',
    'В 12:87 Якуб посылает сыновей за вестями о Юсуфе и его брате. В рассказе надежда сочетается с тем, что семья продолжает искать.~In 12:87 Yaqub sends his sons to seek news of Yusuf and his brother. Hope is paired with the family continuing to search.'
  ],['39:53–54','12:87','7:156'],[
    Q('qm-hope','К чему призывает 39:53 после упоминания проступков?~What does 39:53 urge after mentioning wrongdoing?','Не терять надежду на милость Аллаха~Do not despair of Allah’s mercy|Отложить исправление навсегда~Put off making amends forever|Обвинять других~Blame others|Покинуть семью~Leave one’s family','В 39:53 говорится о милости и прощении. Следующий аят призывает вернуться к Господу.~Verse 39:53 speaks of mercy and forgiveness. The next verse calls for turning back to the Lord.','39:53–54','Прочитай следующий аят: там есть призыв к возвращению.~Read the next verse. It calls for turning back.'),
    Q('qm-yaqub','Кто послал сыновей искать Юсуфа и его брата?~Who sent his sons to search for Yusuf and his brother?','Якуб~Yaqub|Ибрахим~Ibrahim|Муса~Musa|Нух~Nuh','Якуб просит сыновей искать вестей и сохранять надежду на помощь Аллаха.~Yaqub asks his sons to seek news and keep hope in Allah’s relief.','12:87','Он был их отцом и долго ждал вестей.~He was their father and had waited a long time for news.'),
    Q('qm-musa','В какой истории звучит, что милость Аллаха объемлет всё?~In whose account are we told that Allah’s mercy encompasses everything?','В обращении Аллаха к Мусе~In Allah’s reply to Musa|В дороге в Кубу~On the road to Quba|Во встрече царя с Юсуфом~When the king meets Yusuf|В письме царице Сабы~In the letter to the Queen of Sheba','Слова в 7:156 следуют в рассказе о Мусе и его народе.~The words in 7:156 occur in the story of Musa and his people.','7:155–156','Муса просил добра в этом мире и следующем.~Musa asked for good in this world and the next.'),
    Q('qm-move','Чем Якуб сопровождал слова о надежде?~What did Yaqub pair with his words about hope?','Послал сыновей искать пропавших~He sent his sons to search|Попросил их забыть прошлое~He asked them to forget the past|Попросил покинуть страну~He asked them to leave the country|Спрятал их в пещере~He hid them in a cave','В 12:87 отец даёт сыновьям конкретное поручение и просит сохранять надежду на Аллаха.~In 12:87 their father gives them a specific task and tells them to keep hope in Allah.','12:87','После разговора сыновьям нужно было отправиться в дорогу.~After the conversation the sons had to set out.'),
    Q('qm-name','Какие два имени открывают «Аль-Фатиху» в 1:3?~Which two names appear in 1:3 of Al-Fatihah?','Ар-Рахман и Ар-Рахим~Ar-Rahman and Ar-Rahim|Аль-Халик и Аль-Мусаввир~Al-Khaliq and Al-Musawwir|Аль-Азиз и Аль-Хаким~Al-Aziz and Al-Hakim|Ас-Сами и Аль-Басыр~As-Sami and Al-Basir','Оба имени связаны с милостью. Эта пара стоит в начале суры.~Both names speak of mercy. They appear together at the beginning of the surah.','1:3','Оба имени в этой паре связаны с одним арабским корнем.|Both names in this pair share one Arabic root.'.replace('|','~'))
  ]),
  family:T('Семья в историях пророков~Family in the stories of the prophets',[
    'В «Аль-Касас» мать Мусы действует в опасности, а сестра помогает ребёнку вернуться домой. В истории Марьям значение имеют мольба её матери и забота Закарии.~In Al-Qasas Musa’s mother acts in danger, and his sister helps bring him home. In Maryam’s account her mother’s prayer and Zakariyya’s care are important.',
    'Коранические рассказы показывают поступки людей рядом с пророками. Эти сцены помогают различать героев и связывать знакомые имена с аятами.~The stories show what people around the prophets did. These scenes help distinguish characters and connect familiar names to the verses.'
  ],['28:7–13','3:35–37','12:93–100'],[
    Q('qf-sister','Кто наблюдал за младенцем Мусой со стороны?~Who watched the infant Musa from a distance?','Его сестра~His sister|Асия~Asiya|Правительница Сабы~The Queen of Sheba|Марьям~Maryam','Мать попросила дочь проследить за ребёнком. Сестра затем помогла найти ему кормилицу.~His mother asked her daughter to follow the child. His sister later helped find him a nurse.','28:10–13','Её послала мать ребёнка.~She was sent by the child’s mother.'),
    Q('qf-asiyah','Что предложила жена Фараона, когда нашли Мусу?~What did Pharaoh’s wife suggest after Musa was found?','Сохранить ребёнку жизнь~Spare the child’s life|Вернуть его в реку~Put him back in the river|Сразу отправить его в Мадьян~Send him to Madyan at once|Позвать Закарию~Call Zakariyya','Она надеялась, что ребёнок станет им дорог или что они возьмут его сыном.~She hoped the child would become dear to them or that they could take him as a son.','28:8–9','В её словах есть надежда, что он станет им как сын.~She hoped he might become like a son to them.'),
    Q('qf-maryam','Кто заботился о Марьям в её юности согласно 3:37?~Who cared for Maryam when she was young in 3:37?','Закария~Zakariyya|Харун~Harun|Якуб~Yaqub|Сулейман~Sulayman','Закария навещал Марьям и находил у неё пропитание.~Zakariyya visited Maryam and found her provided for.','3:35–37','Этот пророк вскоре молится о ребёнке.~This prophet soon prays for a child.'),
    Q('qf-shirt','Что Юсуф передал отцу перед воссоединением семьи?~What did Yusuf send his father before the family reunited?','Рубаху~A shirt|Посох~A staff|Кувшин~A jug|Кольцо~A ring','Юсуф велел передать рубаху и положить её на лицо отца. В следующей сцене зрение Якуба возвращается.~Yusuf sends his shirt to be placed on his father’s face. In the next scene Yaqub’s sight returns.','12:93–96','Одежда появлялась в истории Юсуфа и раньше.~A piece of clothing appeared earlier in Yusuf’s story too.'),
    Q('qf-prayer','Что сделала мать Марьям до её рождения?~What did Maryam’s mother do before her birth?','Посвятила будущего ребёнка служению Аллаху~Dedicated her unborn child to serving Allah|Назначила ребёнка правителем~Appointed the child ruler|Оставила ребёнку трон~Left the child a throne|Попросила царя назвать ребёнка~Asked the king to name the child','Мать Марьям дала обещание о будущем ребёнке, а после родов просила защиты для дочери и её потомства.~Maryam’s mother made a vow about her unborn child and after the birth asked for protection for her daughter and her descendants.','3:35–37','Мольба была обращена к Аллаху ещё во время беременности.~The prayer was addressed to Allah during pregnancy.')
  ])
};

const dataCache=new Map();
export function loadSurah(number) {
  if(!surahInfo(number))return Promise.reject(new Error('Invalid surah'));
  if(!dataCache.has(number)){
    const task=fetch('./data/surah-'+number+'.json').then(res=>{
      if(!res.ok)throw new Error('Data unavailable');
      return res.json();
    }).catch(error=>{dataCache.delete(number);throw error;});
    dataCache.set(number,task);
  }
  return dataCache.get(number);
}

const distinctOptions = (items, select) => {
  const keys=new Set();
  return items.filter(item=>{
    const key=select(item);
    if(keys.has(key))return false;
    keys.add(key);
    return true;
  });
};
export function surahQuiz(number, verses) {
  const row=surahInfo(number);
  const stop=verses.length;
  const n=Math.min(stop,12);
  return Array.from({length:n},(_,i)=>{
    const at=Math.floor(i*stop/n);
    const target=verses[at];
    const neighbors=distinctOptions([target,...verses.slice(Math.max(0,at-2),at+4),...verses],v=>v[1]);
    const choices=neighbors.slice(0,4).map(v=>[v[1],v[1]]);
    const fallback=['Аудио из другой суры~Audio from another surah','В записи несколько аятов~The clip contains several verses','Слышна только басмала~Only the basmalah is audible'];
    while(choices.length<4)choices.push(pair(fallback[choices.length-1]));
    const ref=number+':'+(at+1);
    // This practice pairs audio with the Arabic text, and keeps translations in the reader.
    const quiz=q('listen-'+number+'-'+at,'Какому аяту соответствует запись?~Which verse matches the recitation?',choices.map(o=>o.join('~')),
      'Открой аят '+ref+' и послушай его рядом с соседними аятами.~Open '+ref+' and listen alongside the neighboring verses.',
      [ay(ref)],'Вслушайся в конец фразы и найди те же слова в тексте.~Listen for the end of the phrase and find those words in the text.',
      {audio:target[0],format:'audio',ayah:ref});
    // Long verses need to fit a touch screen and the room payload.
    if(quiz.options.some(o=>o[0].length>280))return q('locate-'+number+'-'+at,
      'Какой из соседних аятов ты услышала?~Which of these neighboring verses did you hear?',
      choices.map((_,j)=>j<neighbors.length ? (number+':'+(neighbors[j][0]-row[6]+1))+'~'+(number+':'+(neighbors[j][0]-row[6]+1)) : fallback[j-1]),
      quiz.review.join('~'),quiz.refs,quiz.tip.join('~'),{audio:target[0],format:'audio',ayah:ref});
    return quiz;
  });
}

const extraQuranQuestions = {
  relief:[
    Q('relief-first','О каком благе напоминают первые аяты «Аш-Шарх»?~What blessing do the opening verses of Ash-Sharh recall?','О снятой ноше~A burden lifted|О новой торговле~A new trade|О возвращении Юсуфа~The return of Yusuf|О присяге у Акабы~A pledge at Aqaba','Начало суры говорит о снятой тяжести ещё до аятов об облегчении.~The surah recalls the removal of a burden before speaking about ease.','94:1–4','В первых аятах ноша описана как то, что тяготило человека.~The early verses describe something that weighed heavily on a person.'),
    Q('relief-pair-duha','Как соотносятся утешение и наставление в «Ад-Духа»?~How are reassurance and guidance connected in Ad-Duha?','Память о полученной помощи ведёт к заботе о других~Remembering help received leads to care for others|Страх приводит к уходу из города~Fear leads to leaving the city|Сила ведёт к победе в бою~Strength leads to victory in battle|Трудность означает отказ от молитвы~Hardship means leaving prayer','В 93:6–8 вспоминаются блага, а 93:9–11 призывают достойно обращаться с сиротой и просителем.~Verses 93:6–8 recall favors, while 93:9–11 call for good treatment of the orphan and the person who asks.','93:6–11','Сопоставь упоминание сиротства и наставление о сироте.~Connect the memory of orphanhood with the instruction about the orphan.')
  ],
  hijra:[
    Q('qh-plot','О чём говорится в 8:30 до дороги в Медину?~What does 8:30 describe before the journey to Medina?','О замыслах задержать, убить или изгнать Пророка ﷺ~Plans to detain, kill or expel the Prophet ﷺ|О согласии курайшитов принять переселенцев~A Quraysh agreement to shelter the migrants|О торговле жителей Кубы~The trade of the people of Quba|О назначении Мусаба проводником~Mus‘ab being appointed as guide','Аят перечисляет замыслы противников. Рассказ о дороге даёт увидеть, как Пророк ﷺ и Абу Бакр вышли из города.~The verse lists the opponents’ plans. The travel account shows how the Prophet ﷺ and Abu Bakr left the city.','8:30,h:3905','Речь о людях, которые хотели помешать Пророку ﷺ остаться свободным.~It concerns people who intended to restrict the Prophet’s freedom.'),
    Q('qh-hope','К чему отсылает выражение «вдвоём в пещере»?~Which event is recalled by the two people in the cave?','К укрытию в Сауре на пути из Мекки~Taking shelter at Thawr on the way out of Mecca|К первому откровению в Хире~The first revelation in Hira|К присяге у Акабы~The pledge at Aqaba|К остановке в Кубе~The stop at Quba','В Хире произошло начало откровения. Укрытие вместе с Абу Бакром было в Сауре.~Hira belongs to the first revelation. The shelter with Abu Bakr was at Thawr.','9:40,h:3905','Здесь рядом с Пророком ﷺ был спутник переселения.~The Prophet ﷺ was with his companion on the migration.'),
    Q('qh-city','Что объединяет людей, о которых говорится в 8:72?~What connects the people described in 8:72?','Они помогали друг другу в переселении и после него~They supported one another during and after emigration|Они одинаково занимались торговлей~They shared the same trade|Они жили в одной пещере~They all lived in a cave|Они одинаково понимали договор с Сухайлем~They read Suhayl’s treaty the same way','Приют и помощь в аяте стоят рядом с переселением.~In the verse, providing shelter and support stand alongside emigration.','8:72','Вспомни тех, кто открыл переселенцам свои дома.~Think of those who welcomed the migrants into their homes.')
  ],
  mercy:[
    Q('qm-return','Что следует за утешением в 39:53?~What follows the reassurance in 39:53?','Призыв обратиться к Господу~A call to turn back to the Lord|Совет отказаться от исправления~Advice to abandon making amends|Описание переезда в Египет~An account of moving to Egypt|Распоряжение ждать вести от Юсуфа~An instruction to wait for news from Yusuf','В 39:54 надежда связана с действием: вернуться к Господу и покориться Ему.~In 39:54 hope is paired with an action: turning back and submitting to the Lord.','39:53–54','Обрати внимание на первые глаголы следующего аята.~Notice the first verbs in the next verse.'),
    Q('qm-yusuf-news','О ком Якуб поручил узнать сыновьям?~Whom did Yaqub ask his sons to look for?','О Юсуфе и его брате~Yusuf and his brother|О Мусе и Харуне~Musa and Harun|Об Исе и Марьям~Isa and Maryam|Об Ибрахиме и Исмаиле~Ibrahim and Ismail','В поручении названы двое. Якуб просит сыновей вернуться к поиску.~Two people are named in the task. Yaqub asks his sons to resume the search.','12:87','Их возвращение завершает историю семьи.~Their return brings the family’s story to a close.'),
    Q('qm-compare','Почему рядом уместно читать 12:87 и 39:53?~Why is it useful to read 12:87 and 39:53 together?','В разных ситуациях оба призывают сохранять надежду на Аллаха~In different situations both call for hope in Allah|Оба описывают присягу у Акабы~Both describe the pledge at Aqaba|Оба требуют покинуть Мекку~Both call for leaving Mecca|Оба перечисляют обязанности паломников~Both list pilgrims’ duties','В первом аяте семья продолжает искать близких. Во втором человеку после проступка напоминают о милости Аллаха.~In the first verse a family keeps looking for loved ones. In the second, someone who has done wrong is reminded of Allah’s mercy.','12:87,39:53','Ищи общую мысль, сохраняя различие между историями.~Find the shared idea while keeping the situations distinct.',{format:'source'})
  ],
  family:[
    Q('qf-nurse','Как Муса вернулся к матери согласно «Аль-Касас»?~How did Musa return to his mother according to Al-Qasas?','Он не принимал других кормилиц, и сестра предложила свою семью~He would not take other nurses, and his sister proposed her household|Правительница Сабы узнала его у трона~The Queen of Sheba recognized him at a throne|Аллах перенёс его через море~Allah carried him across the sea|Закария принёс его к матери~Zakariyya brought him to her','Сестра предложила людей, которые могут взять младенца на попечение. Так сбылось обещание о его возвращении.~His sister offered to find people who could care for him. That fulfilled the promise of his return.','28:11–13','Сестра не раскрыла сразу, что она его родственница.~His sister did not immediately reveal their relationship.'),
    Q('qf-food','Что Закария находил у Марьям?~What did Zakariyya find with Maryam?','Пропитание~Provision|Письмо от Юсуфа~A letter from Yusuf|Трон Сулеймана~Sulayman’s throne|Пояс Асмы~Asma’s belt','В 3:37 Закария спрашивает Марьям, откуда у неё это пропитание.~In 3:37 Zakariyya asks Maryam where her provision came from.','3:37','Их разговор объясняет, от кого приходит удел.~Their conversation points to the source of provision.'),
    Q('qf-order','Что в истории Мусы произошло первым?~What happened first in the story of Musa?','Мать положила его в реку~His mother placed him in the river|Сестра предложила свою семью~His sister suggested her household|Его вернули матери~He was returned to his mother|Он отправился в Мадьян~He traveled to Madyan','По просьбе матери сестра проследила за младенцем уже после того, как его опустили в реку.~At her mother’s request, his sister followed him after he had been placed in the river.','28:7–13','Отследи последовательность поступков матери и сестры.~Follow the order of the mother’s and sister’s actions.',{format:'chronology'})
  ]
};
for(const [key,items] of Object.entries(extraQuranQuestions))quranTopics[key].questions.push(...items);
