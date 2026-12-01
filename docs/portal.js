import { page,heading,pic,links,empty,questionCount } from './pages.js';
import { t,tr,esc,route,anchor,button,read,save,language,icon,setNotice } from './ui.js';
import { byId,related } from './asma/names.js';
import { quizName } from './quiz.js';
import { verseExcerpt } from './asma/verses.js';
import {
  asmaGroups,asmaNames,asmaRefs,asmaQuiz,quranTopics,provider,
  surahInfo,surahTitle,loadSurah,surahQuiz,audioBySurah,audioByVerse,taF
} from './study.js';
import { surahs } from './surahs.js';

const external=(label,url)=>'<a class="cite" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const special=[
  ['quran','Коран','Quran','114 сур, чтение и тафсир ас-Саади.','114 surahs, recitation and As-Sa‘di’s commentary.','book'],
  ['books','Сира','Sira','Жизнь Пророка ﷺ, от детства до прощального хаджа.','The life of the Prophet ﷺ, from childhood to the Farewell Hajj.','book'],
  ['names','Имена Аллаха','Names of Allah','Значения, аяты и ассоциации для памяти.','Meanings, verses and ways to remember them.','spark'],
  ['women','Женщины ислама','Women in Islam','Их знания, поступки и вклад в общину.','Their knowledge, decisions and contributions.','tree']
];
const hrefFor = key => key==='books'?route('books','ismail'):route(key);
const railLink = (label,url) => anchor(label,url,'compact');
const practice=(description,parts)=>'<div class="panel practice-panel stack"><h2>'+t('Квиз по теме','Topic quiz')+'</h2><p>'+
  esc(description)+'</p><div class="actions">'+anchor(t('Начать квиз','Begin quiz'),route('play',...parts),'primary')+
  anchor(t('С друзьями','With friends'),route('room',...parts),'')+'</div></div>';

export function portalHome() {
  return page('<section class="portal-hero">'+pic('road',t('Горная дорога на закате','A mountain road at sunset'))+
    '<div class="portal-hero-copy"><h1>'+t('Книга и путь','The Book and the Path')+'</h1><p>'+
    t('Читайте Коран, изучайте сиру и имена Аллаха. Закрепляйте изученное в квизах самостоятельно или с друзьями.',
      'Read the Quran, explore the Sira and study the names of Allah. Practice on your own or play a quiz with friends.')+
    '</p><div class="actions">'+anchor(t('Квиз по хиджре','Take the Hijra quiz'),route('play','chapter','ismail','hijra'),'paper')+
    anchor(t('Открыть Коран','Read the Quran'),route('quran','94'),'hero-outline')+'</div></div></section>'+
    '<section class="portal-sections"><h2>'+t('Разделы','Library')+'</h2><div class="portal-cards">'+
    special.map(([key,ru,en,copy,english,symbol])=>'<a class="card portal-card '+key+'" href="'+hrefFor(key)+'"><span class="portal-icon">'+icon(symbol,21)+
      '</span><h3>'+t(ru,en)+'</h3><p>'+t(copy,english)+'</p></a>').join('')+'</div></section>'+
    '<section class="portal-path"><div><h2>'+t('Семейное древо','Family tree')+'</h2><p>'+
    t('Все 25 пророков Корана и их родные. Выбери имя, чтобы открыть его историю.',
      'Explore all 25 Quranic prophets and their relatives. Choose a name to open the story.')+'</p></div>'+
    anchor(t('Открыть древо','Open the tree'),route('tree','yaqub','prophets'),'primary')+'</section>','portal-home');
}

export function asmaPage(key,id) {
  const name=key==='name'?byId.get(Number(id)):null;
  if(name)return nameProfile(name);
  if(key==='group'&&Object.hasOwn(asmaGroups,id)){
    const set=asmaNames.filter(n=>n.group===id);
    return page('<div class="actions">'+railLink(t('Все имена','All names'),route('names'))+'</div>'+
      heading(tr(asmaGroups[id]))+'<div class="columns"><div class="name-grid">'+set.map(nameCard).join('')+
      '</div>'+practice(t('Сравни значения и узнай имена по арабскому написанию.',
        'Compare meanings and recognize names in Arabic.'),['names',id])+'</div>');
  }
  const favorite=key==='saved', liked=read('name-favorites',[]);
  return page(heading(t('Имена Аллаха','Names of Allah'),t('Читай значение, сравнивай близкие имена и повторяй их в квизах.',
    'Read the meanings, compare related names and practice them in quizzes.'))+
    '<div class="actions">'+railLink(t('По темам','Browse themes'),route('names'))+
    railLink(t('Избранное','Favorites'),route('names','saved'))+
    anchor(t('Смешанный квиз','Mixed quiz'),route('play','names','all'),'primary')+'</div>'+
    (favorite?'': '<div class="name-topics">'+Object.entries(asmaGroups).map(([id,title])=>
      railLink(tr(title),route('names','group',id))).join('')+'</div>')+
    '<label class="field finder">'+t('Найти имя или значение','Search by name or meaning')+
      '<input class="input" type="search" data-portal-filter="name" autocomplete="off"></label>'+
    '<div class="name-grid">'+(favorite?asmaNames.filter(n=>liked.includes(n.id)):asmaNames).map(nameCard).join('')+
    '</div>'+(favorite&&!liked.length?empty(t('Сохраняй имена с их страниц.','Save names from their individual pages.')):''));
}
function nameCard(n) {
  return '<a class="card name-card" data-portal-item="name" data-filter="'+esc([n.ru,n.latin,n.ar,...n.meaning].join(' ').toLowerCase())+
    '" href="'+route('names','name',n.id)+'"><span class="arabic" dir="rtl" lang="ar">'+esc(n.ar)+'</span><h3>'+
    esc(t(n.ru,n.latin))+'</h3><p>'+esc(tr(n.meaning))+'</p></a>';
}
function nameProfile(n) {
  const saved=read('name-favorites',[]).includes(n.id);
  const verse=asmaRefs(n).find(ref=>ref.url.startsWith('https://quran.com/'));
  const [chapter,ayah]=verse?new URL(verse.url).pathname.split('/').filter(Boolean):[];
  const citation=verse?verse.label[0].split(' ').at(-1):'';
  const lines=citation?verseExcerpt(n,citation):null;
  return page('<div class="actions">'+railLink(t('Имена Аллаха','Names of Allah'),route('names'))+
    railLink(tr(asmaGroups[n.group]),route('names','group',n.group))+'</div>'+
    '<div class="name-hero"><div><h1>'+esc(t(n.ru,n.latin))+'</h1><p>'+esc(tr(n.meaning))+'</p>'+
    button(saved?t('В избранном','Saved'):t('Сохранить','Save'),'portal-name-save','plain',
      'data-key="'+n.id+'" aria-pressed="'+saved+'"')+'</div><span class="arabic" dir="rtl" lang="ar">'+esc(n.ar)+'</span></div>'+
    '<div class="columns"><div class="stack"><article class="panel body-copy"><h2>'+t('Что помогает различать','How to tell it apart')+'</h2>'+
      '<p>'+esc(tr(n.note))+'</p><h3>'+t('Ассоциация для памяти','Memory cue')+'</h3><p>'+esc(tr(n.cue))+
      '</p>'+links(asmaRefs(n))+'</article>'+
      (chapter&&ayah?'<article class="panel body-copy"><h2>'+t('Имя в Коране','The name in the Quran')+'</h2>'+
        (lines?.ar?'<p class="arabic" dir="rtl" lang="ar">'+esc(lines.ar)+'</p>':'')+
        railLink(t('Открыть аят и послушать','Open and listen to the verse'),route('quran',chapter,ayah))+'</article>':'')+
      '<div class="panel"><h2>'+t('Близкие имена','Related names')+'</h2><div class="actions section-panel">'+
      related(n).map(p=>railLink(t(p.ru,p.latin),route('names','name',p.id))).join('')+'</div></div></div><aside class="stack">'+
      practice(t('Повтори значение и сравни с близкими именами.','Recall the meaning and compare it with related names.'),['names','name',n.id])+
      anchor(t('Квиз по всей теме','Quiz on the full theme'),route('play','names',n.group),'compact')+'</aside></div>');
}

export function QuranIndex(filter) {
  const favourites=read('quran-favorites',[]);
  const intro=heading(t('Коран','Quran'),t('Читай арабский текст, слушай аяты и открывай тафсир ас-Саади.',
    'Read the Arabic text, listen to recitations and open As-Sa‘di’s tafsir.'));
  const actions='<div class="actions">'+anchor(t('Все суры','All surahs'),route('quran'),'compact')+
    anchor(t('Темы','Topics'),route('quran','topics'),'compact')+
    anchor(t('Избранное','Favorites'),route('quran','saved'),'compact')+
    button(t('Случайный аят','Random verse'),'portal-random','primary')+'</div>';
  if(filter==='topics')return page(intro+actions+'<div class="portal-cards topic-cards">'+Object.entries(quranTopics).map(([id,topic])=>
    '<article class="card portal-card"><h2>'+esc(tr(topic.title))+'</h2><div class="actions">'+
    railLink(t('Читать тему','Read topic'),route('quran','topic',id))+
    railLink(t('Квиз','Quiz'),route('play','quran',id))+'</div></article>').join('')+'</div>');
  if(filter==='saved')return page(intro+actions+'<div class="chapters section-panel">'+
    (favourites.length?favourites.map(key=>{
      const [chapter,verse]=key.split(':'); const matched=surahInfo(chapter);
      return matched?'<a class="chapter-card" href="'+route('quran',chapter,verse)+'"><h3>'+
        esc(tr(surahTitle(matched)))+'</h3><p>'+esc(key)+'</p></a>':'';
    }).join(''):empty(t('Сохранённые аяты появятся здесь.','Saved verses will appear here.')))+'</div>');
  return page(intro+actions+'<label class="field finder">'+t('Найти суру или ввести номер аята','Find a surah or enter a verse number')+
    '<input class="input" id="surah-search" type="search" placeholder="'+t('Например: Аш-Шарх или 94:5','For example: Ash-Sharh or 94:5')+
    '" data-portal-filter="surah" autocomplete="off"></label><div class="actions" data-verse-search hidden></div>'+
    '<div class="surah-grid">'+surahs.map(row=>'<a class="card surah-entry" data-portal-item="surah" data-filter="'+
    esc(row.slice(0,5).join(' ').toLowerCase())+'" href="'+route('quran',row[0])+'"><span class="surah-num">'+row[0]+
    '</span><div><h3>'+esc(tr(surahTitle(row)))+'</h3><small>'+row[5]+' '+t('аятов','verses')+'</small></div><span class="arabic" dir="rtl" lang="ar">'+
    esc(row[3])+'</span></a>').join('')+'</div>');
}
export function quranTopic(id) {
  const topic=Object.hasOwn(quranTopics,id)?quranTopics[id]:null;
  if(!topic)return QuranIndex('topics');
  return page('<div class="actions">'+railLink(t('Темы Корана','Quran topics'),route('quran','topics'))+'</div>'+
    heading(tr(topic.title))+'<div class="columns"><article class="panel body-copy"><h2>'+t('Аяты в контексте','Verses in context')+'</h2>'+
    topic.desc.map(p=>'<p>'+esc(tr(p))+'</p>').join('')+'<ul class="clean-links">'+topic.refs.map(ref=>{
      const [number,range]=new URL(ref.url).pathname.split('/').filter(Boolean);
      return '<li>'+railLink(tr(ref.label),route('quran',number,range?.split('-')[0]))+'</li>';
    }).join('')+'</ul></article>'+
    practice(questionCount(topic.questions.length),['quran',id])+'</div>');
}

export function progressPage() {
  const saved=read('solo-progress',[]);
  return page(heading(t('Мой прогресс','My progress'),t('Квизы и сохранённые материалы в этом браузере.',
    'Your quizzes and saved materials in this browser.'))+
    '<div class="portal-cards topic-cards"><a class="card portal-card" href="'+route('quran','saved')+'"><h2>'+
    t('Аяты','Verses')+'</h2><p>'+read('quran-favorites',[]).length+' '+t('в избранном','saved')+'</p></a>'+
    '<a class="card portal-card" href="'+route('names','saved')+'"><h2>'+t('Имена','Names')+'</h2><p>'+
    read('name-favorites',[]).length+' '+t('в избранном','saved')+'</p></a>'+
    '<a class="card portal-card" href="'+route('editor')+'"><h2>'+t('Мои квизы','My quizzes')+'</h2><p>'+
    t('Создать или открыть черновик','Create or open a draft')+'</p></a></div>'+
    '<div class="chapters section-panel">'+(saved.length?saved.map(item=>{
      const parts=item.key.split('/');
      const shared=parts[0]==='shared';
      const link=shared?route(...parts):route('play',...parts);
      const finished=item.index>=item.rounds.length;
      const title=shared?t('Квиз по ссылке','Shared quiz'):quizName(parts);
      return '<a class="chapter-card" href="'+link+'"><h3>'+esc(title)+'</h3><p>'+
        (finished?t('Верно ','Correct ')+item.results.filter(([,ok])=>ok).length:
          t('Пройдено ','Completed ')+item.index)+' / '+item.rounds.length+'</p></a>';
    }).join(''):empty(t('Здесь появятся пройденные квизы.','Your quiz history will appear here.')))+'</div>');
}

const versesInMemory=new Map();
export function withSurah(number,rerender,render) {
  const info=surahInfo(number);
  if(!info)return QuranIndex();
  const state=versesInMemory.get(info[0]);
  if(state?.data)return render(info,state.data);
  if(state?.error)return page(heading(tr(surahTitle(info)))+
    empty(t('Сура не загрузилась.','The surah did not load.'))+
    button(t('Попробовать снова','Try again'),'portal-retry','primary','data-key="'+info[0]+'"'));
  if(!state){
    versesInMemory.set(info[0],{});
    loadSurah(info[0]).then(data=>versesInMemory.set(info[0],{data}))
      .catch(()=>versesInMemory.set(info[0],{error:true})).finally(rerender);
  }
  return page(heading(tr(surahTitle(info)),t('Загружаем аяты','Loading verses')));
}

function readerButton(n,v){
  const key=n+':'+v;
  const on=read('quran-favorites',[]).includes(key);
  return button(on?t('Сохранено','Saved'):t('Сохранить','Save'),'portal-verse-save','compact','data-key="'+key+'" aria-pressed="'+on+'"');
}
function sources(n,aya){
  const ru=language()==='ru';
  return '<div class="cite-row">'+external(t('Тафсир ас-Саади · русский текст','As-Sa‘di’s tafsir · Russian'),taF(n))+
    external(t('Ас-Саади к этому аяту','As-Sa‘di for this verse'),'https://quran.com/ru/'+n+':'+aya+'/tafsirs/ru-tafseer-al-saddi')+
    (ru?'':external('As-Sa‘di · Arabic',taF(n,'en')))+'</div>';
}
export function recitation(audio,label=t('Мишари Рашид аль-Афаси','Mishary Rashid Alafasy')) {
  return '<div class="recitation"><audio controls preload="none" src="'+esc(audio)+'"></audio><small>'+
    esc(label)+' · '+external('AlQuran Cloud',provider.audio)+'</small></div>';
}
export function quranReader(number,current,rerender) {
  return withSurah(number,rerender,(row,verses)=>{
    const n=row[0];
    const selected=Math.min(verses.length,Math.max(1,Number(current)||1));
    const showAll=current==='all';
    const start=showAll?0:Math.floor((selected-1)/24)*24;
    const end=showAll?verses.length:Math.min(start+24,verses.length);
    const ru=language()==='ru', locale=ru?'ru':'en';
    const linked=Object.entries(quranTopics).filter(([,topic])=>topic.refs.some(ref=>new URL(ref.url).pathname.split('/')[1]===String(n)));
    return page('<div class="actions">'+railLink(t('Все суры','All surahs'),route('quran'))+
      railLink(t('Темы','Topics'),route('quran','topics'))+railLink(t('Избранное','Favorites'),route('quran','saved'))+
      button(t('Случайный аят','Random verse'),'portal-random','compact')+'</div>'+
      '<div class="reader-head"><div>'+heading(tr(surahTitle(row)),t('Сура ','Surah ')+n+' · '+verses.length+' '+t('аятов','verses'))+
      '</div><div class="arabic" lang="ar" dir="rtl">'+esc(row[3])+'</div></div><div class="reader-layout">'+
      '<article class="stack"><div class="panel reader-audio"><h2>'+t('Слушать суру','Listen to the surah')+'</h2>'+recitation(audioBySurah(n))+'</div>'+
      verses.slice(start,end).map((v,i)=>{
        const local=start+i+1,key=n+':'+local;
        const text=ru?v[2]:v[4],foot=ru?v[3]:v[5];
        return '<article id="verse-'+local+'" class="panel verse-panel '+(local===selected&&current?'selected-verse':'')+
          '"><div class="verse-tools"><a href="'+route('quran',n,local)+'" class="verse-key">'+key+'</a>'+
          '<div class="actions">'+button(t('Слушать','Listen'),'portal-listen','compact','data-key="'+v[0]+'"')+
          readerButton(n,local)+'</div></div><p class="arabic" dir="rtl" lang="ar">'+esc(v[1])+'</p>'+
          '<p class="translation">'+esc(text)+'</p>'+
          (foot?'<details class="section-panel"><summary>'+t('Примечание переводчика','Translator’s note')+'</summary><p class="translation">'+esc(foot)+'</p></details>':'')+
          '<div data-audio-slot></div><details class="verse-tafsir"><summary>'+t('Тафсир ас-Саади','As-Sa‘di’s tafsir')+'</summary>'+
          sources(n,local)+'</details></article>';
      }).join('')+
      '<div class="actions">'+(start>0?railLink(t('Предыдущие аяты','Previous verses'),route('quran',n,start)):'')+
      (end<verses.length?railLink(t('Следующие аяты','Next verses'),route('quran',n,end+1)):'')+
      (!showAll&&verses.length>24?railLink(t('Показать всю суру','Show the full surah'),route('quran',n,'all')):'')+'</div></article>'+
      '<aside class="stack"><div class="panel tinted"><h2>'+t('Тафсир ас-Саади','As-Sa‘di’s tafsir')+'</h2>'+
      '<p>'+t('Толкование Абд ар-Рахмана ас-Саади. Русская версия опубликована отдельно от перевода аятов.',
        'Abd al-Rahman As-Sa‘di’s commentary. The Russian edition is linked separately from the verse translation.')+'</p>'+
      (n===94?'<p class="section-panel">'+t('В разборе последних аятов ас-Саади обращает внимание на два действия: после окончания дела направить усилия к поклонению, а надежду обращать к Аллаху.',
        'In the final verses As-Sa‘di draws attention to two things: turn effort toward worship after finishing a task, and direct hope toward Allah.')+'</p>':'')+
      sources(n,selected)+'</div>'+
      (linked.length?'<div class="panel"><h2>'+t('Темы суры','Themes in this surah')+'</h2><div class="clean-links">'+
        linked.map(([id,topic])=>railLink(tr(topic.title),route('quran','topic',id))).join('')+'</div></div>':'')+
      practice(t('Слушай аят и найди его в тексте.','Listen to a verse and match it to the Arabic text.'),['surah',n])+
      '<div class="panel"><h2>'+t('Издания','Sources and editions')+'</h2><ul class="clean-links"><li>'+
      external(t('Арабский текст · AlQuran Cloud','Arabic text · AlQuran Cloud'),provider.ar)+'</li><li>'+
      external(t('Перевод смысла · «Руввод», версия 1.0.1','Translation · Rowwad, version 1.0.21'),provider[locale])+
      '</li><li>'+external(t('Условия QuranEnc','QuranEnc terms'),provider.licence)+'</li></ul></div></aside></div>');
  });
}
export function quranPractice(number,rerender,render) {
  return withSurah(number,rerender,(row,verses)=>render(surahQuiz(row[0],verses),surahTitle(row)));
}
const toggle=(key,value)=>{
  const old=read(key,[]);
  const found=old.includes(value);
  save(key,found?old.filter(item=>item!==value):[value,...old]);
  return !found;
};
export function portalClick(action,el,navigate,render) {
  if(action==='portal-random'){
    const number=Math.floor(Math.random()*6236)+1;
    const row=surahs.findLast(r=>r[6]<=number);
    navigate(route('quran',row[0],number-row[6]+1));
  }else if(action==='portal-name-save'){
    const on=toggle('name-favorites',Number(el.dataset.key));
    el.setAttribute('aria-pressed',String(on));
    el.textContent=on?t('В избранном','Saved'):t('Сохранить','Save');
  }else if(action==='portal-verse-save'){
    const on=toggle('quran-favorites',el.dataset.key);
    el.setAttribute('aria-pressed',String(on));
    el.textContent=on?t('Сохранено','Saved'):t('Сохранить','Save');
  }else if(action==='portal-listen'){
    const slot=el.closest('.verse-panel')?.querySelector('[data-audio-slot]');
    if(!slot)return;
    const index=Number(el.dataset.key);
    if(slot.firstElementChild){slot.replaceChildren();return;}
    document.querySelectorAll('audio').forEach(audio=>audio.pause());
    slot.innerHTML=recitation(audioByVerse(index));
    slot.querySelector('audio').play().catch(()=>{});
  }else if(action==='portal-retry'){
    versesInMemory.delete(Number(el.dataset.key));
    render();
  }else return false;
  return true;
}
export function portalFilter(input,root) {
  const key=input.dataset.portalFilter;
  const query=input.value.toLowerCase().trim();
  const numeric=/^(\d+)(?::(\d+))?$/.exec(query);
  for(const item of root.querySelectorAll('[data-portal-item="'+key+'"]')){
    item.hidden=query&&!item.dataset.filter.includes(numeric?.[1]??query);
  }
  if(key==='surah'){
    const output=root.querySelector('[data-verse-search]');
    const row=numeric?surahInfo(numeric[1]):null;
    output.hidden=!row;
    output.innerHTML=row?railLink(tr(surahTitle(row))+(numeric[2]?' · '+numeric[1]+':'+numeric[2]:''),route('quran',row[0],numeric[2])):'';
  }
}
