import { ay,h,ismailPrint } from './sources.js';

const P = value => value.split('~');
const S = (title, paragraphs, ...refs) => ({title:P(title),paragraphs:paragraphs.map(P),refs});
const M = id => h(id,'muslim');

export const lessonDetails = {
 roots:[
   S('От Халимы до дома Абу Талиба~From Halima to Abu Talib’s home',[
     'В жизнеописании аль-Исмаил маленький Мухаммад ﷺ некоторое время живёт у Халимы из Бану Саад. У него две семьи, которые о нём заботятся: Халима кормит его в первые годы, а Амина остаётся его матерью. Эти две женщины заботились о ребёнке на разных этапах его детства.',
     'Смерть Амины оставила ребёнка на попечении деда. После смерти Абдуль-Мутталиба заботу взял на себя Абу Талиб, отец Али. Сура «Ад-Духа» напоминает о приюте, данном сироте. Имена опекунов и семейные связи можно проследить в жизнеописании и в древе.'
   ].map((ru,i)=>ru+'~'+[
     'In Al-Ismail’s biography, the young Muhammad ﷺ spends part of his early life with Halima of Banu Sa‘d. Halima nurses him, while Aminah is his mother. Their names belong to different parts of the story of his childhood.',
     'After Aminah died, her son was cared for by his grandfather. After Abd al-Muttalib’s death, Abu Talib, Ali’s father, took over his care. Ad-Duha recalls the shelter given to an orphan. The biography and family tree show who cared for him and how they were related.'
   ][i]),ismailPrint('26–32'),ay('93:6')),
   S('Как пастух оказался в караване~From shepherding to caravan trade',[
     'Аллахов Посланник ﷺ вспоминал, что пас овец мекканцев за плату. Ал-Бухари передаёт этот рассказ в разделе о найме, где речь идёт об обычной работе и оплате труда.~The Messenger of Allah ﷺ recalled that he tended sheep for the people of Mecca for pay. Al-Bukhari places this report in a chapter on hiring and compensation.',
     'Хадиджа распоряжалась собственным товаром и доверяла сделки людям, которых нанимала. В ранней сире знакомство Мухаммада ﷺ с Хадиджей начинается с делового поручения: он отправляется с её товаром в аш-Шам. Аль-Исмаил рассказывает также об участии Абу Талиба в переговорах.~Khadijah managed her own merchandise and entrusted transactions to people she hired. In the early biography, their acquaintance begins with a business assignment: Muhammad ﷺ takes her goods to al-Sham. Al-Ismail also describes Abu Talib’s part in arranging the work.'
   ],h('2262'),ismailPrint('34–37'))
 ],
 revelation:[
   S('Что Варака понял из рассказа~What Waraqa understood',[
     'Варака выслушал Мухаммада ﷺ и узнал в рассказе весть о том, кто прежде приходил к Мусе. Он хотел бы дожить до трудного времени, когда люди изгонят Пророка ﷺ. Тому было неожиданно услышать, что соплеменники могут так обойтись с ним.~Waraqa listened to Muhammad ﷺ and recognized the messenger who had come to Musa. He wished he could live until the difficult time when the Prophet ﷺ would be driven out. Muhammad ﷺ was surprised that his own people might treat him that way.',
     'Запомни роли: Хадиджа лучше всех знала его повседневные поступки и поддержала его дома. Варака знал прежние Писания и смог дать происходящему исторический контекст.~Recall their roles: Khadijah knew his daily conduct and helped him at home. Waraqa knew the earlier scriptures and could place what happened in a wider context.'
   ],h('3'),ay('96:1–5'))
 ],
 mecca:[
   S('Дорога к правителю Абиссинии~The road to the ruler of Abyssinia',[
     'Переселенцы из Мекки жили за пределами Аравии. Один из их рассказов сохранился со слов Асмы бинт Умайс: вернувшись, она напомнила, как трудно было находиться далеко от мусульман, живших рядом с Пророком ﷺ. Свидетельство Асмы даёт услышать взгляд самих переселенцев.~The Meccan emigrants lived outside Arabia. Asma bint Umais recalled how difficult it had been to live far from the Muslims who stayed close to the Prophet ﷺ. Her account preserves the migrants’ own perspective.',
     'Аль-Бухари рассказывает и о дне, когда Пророк ﷺ сообщил о смерти ан-Наджаши и совершил погребальную молитву за него. Эта сцена произошла позже переселения и показывает, что связь с правителем Абиссинии сохранялась в памяти общины.~Al-Bukhari also recounts the day on which the Prophet ﷺ announced the Negus’s death and prayed for him. The episode comes later in the story and shows the place the ruler of Abyssinia held in the community’s memory.'
   ],h('4230'),h('1333'))
 ],
 journey:[
   S('Кого встречает Джибриль у небесных врат~Whom Jibril meets at the gates',[
     'Хадис Муслима описывает, как Джибриль просит открыть врата. На первом небе Мухаммад ﷺ встречает Адама. Дальше он встречает, среди других, Ису и Яхью, а под конец повествования — Мусу и Ибрахима.~Muslim’s report describes Jibril asking for the gates to be opened. In the first heaven Muhammad ﷺ meets Adam. Later he meets Isa and Yahya, among others, and toward the end Musa and Ibrahim.',
     'Муса советует просить облегчения по своему опыту общения с народом. Ибрахим находится у аль-Байт аль-Мамур. Эти два эпизода позволяют вспомнить, какую роль занимает каждый из них в рассказе.~Musa advises asking for ease based on experience with his people. Ibrahim is by al-Bayt al-Ma‘mur. These two scenes help recall the part each prophet plays in the narrative.'
   ],M('162a'))
 ],
 hijra:[
   S('Планы курайшитов и выход из города~The Quraysh plan and the departure',[
     'Коран рассказывает, что противники обдумывали, как задержать, убить или изгнать Пророка ﷺ. В рассказе Аиши решение о переселении приходит к Мухаммаду ﷺ во время визита к Абу Бакру в необычный час. Абу Бакр хочет быть спутником, а Пророк ﷺ соглашается. К тому времени у Абу Бакра уже были приготовлены верховые животные.~The Quran says that opponents considered detaining, killing or driving out the Prophet ﷺ. In Aisha’s account he tells Abu Bakr about permission to migrate when visiting at an unusual hour. Abu Bakr asks to accompany him and the Prophet ﷺ agrees. Abu Bakr already has mounts ready.',
     'Вместо того чтобы сразу отправиться в сторону Ясриба, путники уходят к Сауру, южнее Мекки. Дорога в Медину начнётся позже. В аяте 9:40 двое остаются в пещере, где Пророк ﷺ говорит спутнику о поддержке Аллаха.~Instead of heading straight for Yathrib, the travelers go south of Mecca toward Thawr. The onward journey to Medina begins later. In 9:40 the two are in the cave, where the Prophet ﷺ reassures his companion about Allah’s support.'
   ],ay('8:30'),h('3905'),ay('9:40')),
   S('Как устроены три ночи в Сауре~How the three nights at Thawr worked',[
     'Абдуллах ибн Абу Бакр оставался среди мекканцев в дневное время и запоминал услышанное. Ночью он навещал путников, а до рассвета возвращался. Амир ибн Фухайра подводил стадо, и в укрытии было молоко. Это две разные задачи: один человек приносит новости, другой помогает с припасами.~Abdullah ibn Abi Bakr spent the day among the Meccans and remembered what he heard. He visited the travelers at night and went back before dawn. Amir ibn Fuhayra brought the flock so the travelers had milk. One person brought news and the other helped with provisions.',
     'Асма собрала еду для дороги. Когда не нашлось завязки, она разделила пояс. С этим связано её прозвище «обладательница двух поясов». У всех троих были свои задачи, хотя в аяте внимание сосредоточено на двух спутниках в пещере.~Asma gathered food for the road. When there was nothing to tie it with, she split her belt. This is the origin of her nickname, “the woman with two belts.” Each of the three had a distinct task, although the Quranic verse focuses on the two people in the cave.'
   ],h('3905'),h('3907')),
   S('Кто вывел их на дорогу~Who guided them onto the road',[
     'Верблюдов доверили человеку, знавшему дорогу, и условились встретиться у пещеры через три ночи. Его звали Абдуллах ибн Урайкит. Аль-Бухари сообщает, что он тогда придерживался веры курайшитов. Путники доверили ему своё имущество и дорогу благодаря его знанию местности.~They entrusted their camels to a man familiar with the roads and agreed to meet at the cave after three nights. His name was Abdullah ibn Urayqit. Al-Bukhari reports that he then followed the religion of Quraysh. The travelers trusted him with their mounts and their route because of his local knowledge.',
     'Проводник повёл их путём к побережью. Сурака ибн Малик пустился в погоню и настиг их. Позднее он сам рассказал о встрече и о том, как вернулся к людям, не выдав путников. В этом эпизоде важно различать проводника и человека, который их преследовал.~The guide led them by the coastal route. Suraqa ibn Malik pursued and caught up with them. He later told the story of the encounter and of returning without giving them away. Here the guide and the pursuer are two different people.'
   ],h('2263'),h('3906')),
   S('Куба и первые дни в Медине~Quba and the first days in Medina',[
     'В Медине ждали путников. В хадисе рассказывается, как люди выходили встречать их, пока не становилось слишком жарко. Когда путники появились, весть быстро разошлась. Пророк ﷺ сначала остановился в Кубе у Бану Амр ибн Ауф.~People in Medina were waiting for the travelers. The hadith tells how they would go out to look for them until the heat drove them back. When the travelers appeared, word spread quickly. The Prophet ﷺ first stayed at Quba with Banu Amr ibn Awf.',
     'Часть более ранних переселенцев уже жила в городе, и жители слышали Коран до приезда Мухаммада ﷺ. Аль-Бара вспоминал среди первых учителей Мусаба ибн Умайра и Ибн Умм Мактума. Позже место для мечети выкупили у двух сирот.~Some earlier migrants had already settled in the city, and its people had heard the Quran before Muhammad ﷺ arrived. Al-Bara recalled Mus‘ab ibn Umayr and Ibn Umm Maktum among the first teachers. The site of the mosque was later bought from two orphans.'
   ],h('3906'),h('3925'))
 ],
 badr:[
   S('Решения до и после встречи~Decisions before and after the encounter',[
     'В «Аль-Анфаль» выбор между двумя группами помогает понять, почему часть людей рассчитывала на менее опасную встречу. Кааб ибн Малик впоследствии объяснял, почему тех, кто не был при Бадре, не порицали: первоначально выезд не предполагал встречи с войском.~In Al-Anfal, the choice between two groups helps explain why some expected a less dangerous encounter. Ka‘b ibn Malik later explained why those absent from Badr were not blamed: the party had not expected to meet an army.',
     'В хадисе Муслима рядом стоят мольба Пророка ﷺ и последующий разговор о пленных. Абу Бакр предлагает выкуп, а Умар даёт другой совет. Эпизод даёт проследить, как задачи общины изменились по ходу одного дня.~Muslim’s report records the Prophet’s prayer and the later discussion about captives. Abu Bakr proposes ransom and Umar gives different advice. The narrative shows the community faced different decisions over the course of one day.'
   ],ay('8:5–10'),h('4418'),M('1763'))
 ],
 uhud:[
   S('Как день Ухуда запомнила община~How the community remembered Uhud',[
     'Сура «Аль Имран» говорит о споре, о том, как люди побежали, и о посланном после тревоги успокоении. Её аяты помогают связать действия лучников с тем, что пережили те, кто оставался внизу.~Al Imran speaks of disagreement, the people fleeing and the calm sent after distress. These verses connect the archers’ actions with what the people on the ground experienced.',
     'Анас вспоминает Аишу и Умм Суляйм, которые носили воду. Сахль ибн Саад описывает, как Фатима ухаживала за раненым отцом и как ей помогал Али. Так в источниках есть несколько точек зрения на этот день.~Anas remembers Aisha and Umm Sulaym carrying water. Sahl ibn Sa‘d describes how Fatimah cared for her wounded father and how Ali helped her. These accounts preserve different perspectives on the day.'
   ],ay('3:152–155'),h('2880'),h('4075'))
 ],
 trench:[
   S('Ночь, о которой вспоминал Хузайфа~The night Hudhayfa remembered',[
     'Хузайфа описывал холодную ночь, когда община ожидала развязки осады. Он пошёл узнать, что происходит у союзников, а затем вернулся к Пророку ﷺ. Этот рассказ передаёт напряжение дня глазами одного участника.~Hudhayfa described a cold night when the community awaited the outcome of the siege. He went to see what the Confederates were doing and then returned to the Prophet ﷺ. The account preserves one participant’s perspective on the tension of the night.',
     'В суре «Аль-Ахзаб» ветер и уход союзников отмечают завершение осады. Коран вспоминает и настроение внутри Медины: испытание показало, кто сохранил доверие обещанию Аллаха.~In Al-Ahzab, the wind and the Confederates’ departure mark the end of the siege. The surah also recalls what people inside Medina felt. The trial showed who held to Allah’s promise.'
   ],M('1788'),ay('33:9–11'),ay('33:22–25'))
 ],
 treaty:[
   S('Что услышал Умар после переговоров~What Umar heard after the negotiations',[
     'В рассказе аль-Бухари Умар задаёт Пророку ﷺ трудные вопросы о договоре и затем разговаривает с Абу Бакром. Ему было сложно принять возвращение в Медину, когда они отправились на умру.~In Al-Bukhari’s account, Umar asks the Prophet ﷺ difficult questions about the treaty and then speaks to Abu Bakr. It was hard for him to accept returning to Medina after setting out for umrah.',
     'После этого совета Умм Салямы община завершает обряды. Коран позже говорит о явной победе. При чтении этой главы полезно держать в памяти три сцены: переговоры с Сухайлем, замешательство людей и поступок Пророка ﷺ по совету Умм Салямы.~Following Umm Salama’s advice, the community completes the rites. The Quran speaks of a clear victory. Three scenes anchor this chapter: the negotiations with Suhayl, the people’s hesitation and the Prophet’s response after Umm Salama’s advice.'
   ],h('2731'),ay('48:1'),ay('48:18'))
 ],
 opening:[
   S('Что произошло у Каабы и после возвращения~What happened at the Kaaba and afterward',[
     'Ибн Масуд передал, что возле Каабы стояли идолы. Когда Мухаммад ﷺ вошёл в Мекку, он убрал их, произнося слова о приходе истины и исчезновении лжи. Аят 17:81 даёт связать произнесённые слова с этим эпизодом.~Ibn Mas‘ud reports that idols stood around the Kaaba. On entering Mecca Muhammad ﷺ removed them while speaking about the arrival of truth and the disappearance of falsehood. Verse 17:81 connects the words to the episode.',
     'В тот же день Умм Хани пришла за подтверждением защиты для человека, которому она дала убежище. В её собственном рассказе речь идёт о конкретном обещании и о том, как Пророк ﷺ подтвердил его.~On the same day Umm Hani came to confirm the protection she had granted someone. Her account records a specific promise and the Prophet’s confirmation of it.'
   ],h('4287'),ay('17:81'),h('3171'))
 ],
 last:[
   S('Арафат и последние слова к общине~Arafat and parting words to the community',[
     'Джабир подробно описывал прощальный хадж: паломники оставили Мекку и остановились у Арафата. В проповеди Пророк ﷺ напомнил, что жизнь и имущество людей неприкосновенны, и отменил старые требования кровной мести и ростовщичества. Он также говорил об ответственности в семье.~Jabir recounts the Farewell Hajj in detail: the pilgrims leave Mecca and stop at Arafat. In the address the Prophet ﷺ reminds them that lives and property are inviolable and ends old blood feuds and usurious claims. He also speaks about family responsibilities.',
     'Во время болезни он поручил Абу Бакру вести молитву. Когда Пророк ﷺ умер, Абу Бакр обратился к общине и прочитал аят 3:144 о посланниках. Аиша сохраняет подробности последних дней в нескольких рассказах, а Коран даёт слова, которыми Абу Бакр обратился к людям.~During his illness he asks Abu Bakr to lead prayer. After the Prophet’s death, Abu Bakr addresses the community and reads 3:144 about the messengers. Aisha preserves details of the last days in several accounts, and the Quran gives the words Abu Bakr recited.'
   ],M('1218a'),h('4449'),h('4454'),ay('3:144'))
 ]
};
