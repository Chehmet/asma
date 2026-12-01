import { books,chapters,episodes,glossary,verseList,women,h } from './content.js';
import { chapterReadings } from './chapter-readings.js';
import { lessonDetails } from './lesson-details.js';
import { prophets,byProphet,prophetTraditions } from './prophets.js';
import { personById,familyEdges } from './family.js';
import { poolFor } from './quiz-core.js';
import { esc,t,tr,route,anchor,icon,refs,record } from './ui.js';

export const bookById = record(books.map(book=>[book.id,book]));
export const chapterById = record(chapters.map(chapter=>[chapter.id,chapter]));
export const womenById = record(women.map(p=>[p.id,p]));
export const asset = name => './assets/'+name+'.webp';
export const pic = (name, alt, lazy=false) => '<img src="'+asset(name)+'" alt="'+esc(alt)+'" '+(lazy?'loading="lazy"':'')+'>';
export const page = (inner, cls='') => '<section class="container page '+cls+'">'+inner+'</section>';
export const heading = (title,subtitle = '') => '<div class="page-heading"><h1>'+esc(title)+'</h1>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</div>';
export const crumbs = (...items) => '<nav aria-label="'+t('Путь к странице','Breadcrumb')+'" class="breadcrumbs">'+items.map(([label,url])=>url?'<a href="'+esc(url)+'">'+esc(label)+'</a>':'<span aria-current="page">'+esc(label)+'</span>').join('<span aria-hidden="true">/</span>')+'</nav>';
export const section = (title, aside='') => '<div class="section-title"><h2>'+esc(title)+'</h2>'+aside+'</div>';
export const links = value => '<div class="cite-row">'+refs(value)+'</div>';
export const numberRange = ([start,end])=>start===end?String(start):start+'–'+end;
export const pagesLabel = range => t('Печ. с. ','Print pp. ')+numberRange(range);
export const empty = text => '<div class="empty"><p>'+esc(text)+'</p></div>';
export const questionCount = n => n+' '+t(n%100>=11&&n%100<=14?'вопросов':n%10===1?'вопрос':n%10>=2&&n%10<=4?'вопроса':'вопросов',n===1?'question':'questions');
export function verseBlock(code) {
  const v=verseList[code];
  if(!v)return '';
  return '<article class="verse"><p class="label">'+esc(tr(v.ref.label))+' · '+t('фрагмент','excerpt')+'</p>'+
    '<p class="arabic" lang="ar" dir="rtl">'+esc(v.ar)+'</p><p class="translation">'+esc(tr(v.text))+'</p>'+links([v.ref])+'</article>';
}
const cover = book => '<span class="book-cover '+book.shade+'" aria-hidden="true">'+icon('book',26)+'</span>';
const chaptersView = (book, all, questions) => '<div class="chapters">'+chapters.slice(0,all?chapters.length:6).map(ch=>{
  const size=poolFor(['chapter',book.id,ch.id],[],questions).length;
  return '<a class="chapter-card" href="'+route('chapter',book.id,ch.id)+'"><h3>'+esc(tr(ch.title))+'</h3><p>'+esc(tr(ch.detail))+'</p>'+
    '<small>'+esc(pagesLabel(ch.pages[book.id]))+' · '+questionCount(size)+'</small></a>';
}).join('')+'</div>';
const bookPicker = active => '<div class="book-grid">'+books.map(book=>'<a class="book-card" href="'+route('books',book.id)+'" '+(book.id===active?'aria-current="true"':'')+'>'+
  cover(book)+'<div><h3>'+esc(tr(book.author))+'</h3><p>'+esc(tr(book.title))+'</p><small class="muted">'+esc(tr(book.edition))+'</small></div>'+
  '<span class="tag">'+t('К главам','Chapters')+'</span></a>').join('')+'</div>';
export function library(id, questions) {
  const book=bookById[id]||books[0];
  return page('<div class="sira-cover">'+pic('hira',t('Горный пейзаж','Mountain landscape'))+
      '<div>'+heading(t('Сира','Sira'),t('Жизнь Пророка ﷺ по главам и событиям','The life of the Prophet ﷺ by chapter and episode'))+
      '<div class="actions">'+anchor(t('Семейное древо','Family tree'),route('tree','muttalib','muhammad'),'paper')+
      anchor(t('Женщины ислама','Women in Islam'),route('women'),'hero-outline')+'</div></div></div>'+
      bookPicker(book.id)+section(t('Главы','Chapters'))+chaptersView(book,true,questions));
}
const readingSources = sources => '<div class="cite-row">'+refs(sources.filter(r=>r.url))+
  sources.filter(r=>!r.url).map(r=>'<span class="cite">'+esc(tr(r.label))+'</span>').join('')+'</div>';
const readingSection = ({title,text,paragraphs,refs}) => '<section class="section-panel reading-section"><h3>'+
  esc(tr(title))+'</h3>'+(paragraphs||[text]).map(part=>'<p>'+esc(tr(part))+'</p>').join('')+readingSources(refs)+'</section>';
const sourceSelections={roots:[0],revelation:[0,2],mecca:[0,2],journey:[0,2],hijra:[0],badr:[1],
  uhud:[0,1],trench:[0,1],treaty:[0,1],opening:[2],last:[1]};
const lessonSections=id=>[(chapterReadings[id]||[]).filter((_,i)=>sourceSelections[id]?.includes(i)),lessonDetails[id]||[]].flat();
const journeyStops=()=>'<div class="journey-stops"><div><strong>'+t('Акаба','Aqaba')+'</strong><span>'+
  t('Встречи жителей Ясриба','Meetings with people from Yathrib')+'</span></div><div><strong>'+t('Саур','Thawr')+
  '</strong><span>'+t('Три ночи в укрытии','Three nights in hiding')+'</span></div><div><strong>'+t('Куба','Quba')+
  '</strong><span>'+t('Остановка перед Мединой','The stop before Medina')+'</span></div></div>';
const lessonVideo=()=>'<div class="panel stack"><h2>'+t('Маршрут хиджры','The Hijra route')+'</h2>'+
  '<video class="lesson-video" controls playsinline preload="none" poster="./assets/hijra-cover.webp">'+
  '<source src="./assets/hijra-route.mp4" type="video/mp4"></video>'+
  '<p class="muted">'+t('Короткий обзор маршрута с подписями на русском и английском.','A short route overview with Russian and English captions.')+'</p>'+
  links([h('3905'),h('3906')])+'</div>';
const paragraphs = copy => copy.map(p=>'<p>'+esc(tr(p))+'</p>').join('');
export function chapterPage(bookId, chapterId, questions) {
  const book=bookById[bookId], ch=chapterById[chapterId];
  if(!book||!ch)return library(bookId,questions);
  const available=poolFor(['chapter',book.id,ch.id],[],questions);
  const relevant=episodes.filter(e=>e.chapter===ch.id);
  return page(crumbs([t('Сира','Sira'),route('books',book.id)],[tr(book.author),route('books',book.id)],[tr(ch.title),''])+
    heading(tr(ch.title),tr(ch.detail))+'<div class="columns"><div class="stack"><div class="panel body-copy">'+
    '<div class="eyebrow">'+esc(tr(book.author))+' · '+esc(pagesLabel(ch.pages[book.id]))+'</div>'+
    (ch.id==='hijra'?journeyStops():'')+
    lessonSections(ch.id).map(readingSection).join('')+'</div>'+
    (relevant.length?'<details class="panel body-copy"><summary>'+t('Заметки к страницам издания','Notes on the print edition')+'</summary>'+relevant.map(e=>'<article class="section-panel"><h3>'+esc(tr(e.title))+'</h3>'+
      (glossary[e.id]?'<div class="callout section-panel"><details><summary>'+t('Что такое Акаба?','What is Aqaba?')+'</summary><p>'+esc(tr(glossary[e.id].text))+'</p>'+links(glossary[e.id].refs)+'</details></div>':'')+
      paragraphs(e.entries[book.id].body)+'<small class="muted">'+esc(pagesLabel(e.entries[book.id].pages))+'</small>'+links(e.refs)+
      '</article>').join('')+'</details>':'')+
    (ch.id==='roots'?'<div class="callout body-copy"><h3>'+t('Са‘й в ханафитском мазхабе','Sa‘i in the Hanafi school')+'</h3>'+
      '<p>'+t('Са‘й — семь переходов между Сафой и Марвой, начиная с Сафы. Ханафитские правоведы относят его к ваджибам хаджа. Путь между холмами напоминает историю Хаджар.','Sa‘i consists of seven crossings between Safa and Marwa, beginning at Safa. Hanafi jurists classify it as a wajib of Hajj. The route between the hills recalls Hajar’s story.')+'</p>'+
      '<a class="cite" target="_blank" rel="noopener" href="https://islamweb.net/ar/library/content/23/1194/">'+t('Ибн аль-Хумам · «Фатх аль-Кадир», книга хаджа','Ibn al-Humam · Fath al-Qadir, Book of Hajj')+'</a></div>':'')+'</div>'+
    '<aside class="stack"><div class="panel tinted"><h2>'+t('Квиз по главе','Chapter quiz')+'</h2>'+
    '<p>'+questionCount(available.length)+'</p><div class="actions section-panel">'+
    anchor(t('Начать квиз','Start quiz'),route('play','chapter',book.id,ch.id),'primary')+
    anchor(t('Играть вместе','Play together'),route('room','chapter',book.id,ch.id),'')+'</div></div>'+
    (ch.id==='hijra'?lessonVideo()+verseBlock('9:40')+'<div class="panel stack"><h2>'+t('Люди на этой дороге','People on this journey')+'</h2>'+
      anchor(t('Асма бинт Абу Бакр','Asma bint Abu Bakr'),route('person','asma'),'compact')+
      anchor(t('Абу Бакр','Abu Bakr'),route('relative','abu-bakr'),'compact')+
      anchor(t('Хиджра в Коране','The Hijra in the Quran'),route('quran','topic','hijra'),'compact')+'</div>':ch.id==='revelation'?verseBlock('96:1'):ch.id==='badr'?verseBlock('3:123'):'')+
    '</aside></div>');
}
const prophetTitle = () => t('Пророки в Коране','Prophets in the Quran');
export function prophetIndex() {
  return page(heading(prophetTitle())+'<div class="actions section-panel">'+anchor(t('Семейное древо','Family tree'),route('tree','yaqub','prophets'),'primary')+
    anchor(t('Квиз о пророках','Prophets quiz'),route('play','theme','prophets'))+'</div>'+
    '<div class="profile-grid section-panel">'+prophets.map(p=>'<a class="card" href="'+route('prophet',p.id)+'"><span class="ar-name" lang="ar">'+esc(p.ar)+'</span><h3>'+esc(tr(p.name))+'</h3></a>').join('')+'</div>');
}
function peopleLink(p) {
  if(byProphet[p.id])return '<a href="'+route('prophet',p.id)+'">'+esc(tr(p.name))+'</a>';
  if(womenById[p.id])return '<a href="'+route('person',p.id)+'">'+esc(tr(p.name))+'</a>';
  return '<a href="'+route('relative',p.id)+'">'+esc(tr(p.name))+'</a>';
}
const distinctRefs = items => [...new Map(items.map(x=>[x.url,x])).values()];
function musaMemory() {
  const steps=[
    [t('Река','River'),t('Младенец возвращается к матери.','The infant is returned to his mother.'),'28:7–13'],
    [t('Колодец','Well'),t('В Мадьяне Муса помогает двум женщинам.','In Madyan Musa helps two women.'),'28:23–28'],
    [t('Море','Sea'),t('Муса и его народ спасаются от Фараона.','Musa and his people escape Pharaoh.'),'26:60–68']
  ];
  return '<div class="panel tinted body-copy"><h3>'+t('Три места с водой','Three stories by water')+'</h3>'+
    '<div class="memory-map">'+steps.map(([title,desc,ref])=>'<div class="memory-step"><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p><small class="muted">'+ref+'</small></div>').join('')+'</div>'+
    '<p class="section-panel">'+t('В начале вода спасает самого Мусу. В конце — его народ. Колодец между ними напоминает о времени, когда Муса сам помогает другим.','At the beginning, water saves Musa himself. Later it offers his people a passage to safety. The well in between recalls a moment when Musa helps others.')+'</p></div>'+
    '<div class="comparison section-panel">'+verseBlock('26:62')+verseBlock('9:40')+'</div>'+
    '<p class="section-panel muted">'+t('Оба аята легко перепутать по смыслу. «Укажет мне путь» звучит у моря, а «Аллах с нами» — в пещере Саур.','The two verses are easy to mix up. “He will guide me” belongs to the scene at the sea. “Allah is with us” belongs to the cave of Thawr.')+'</p>';
}
export function prophetPage(id) {
  const p=byProphet[id]; if(!p)return prophetIndex();
  const tradition=prophetTraditions[id];
  const people=[...new Set([...p.people,...(id==='musa'?['musa-wife','madyan-father']:[])])].map(id=>personById[id]).filter(Boolean);
  return page(crumbs([prophetTitle(),route('prophets')],[tr(p.name),''])+
    '<div class="profile-hero"><div><div class="eyebrow">'+t('ПРОРОК В КОРАНЕ','PROPHET IN THE QURAN')+'</div>'+
    '<h1>'+esc(tr(p.name))+'</h1><div class="ar-name" lang="ar">'+esc(p.ar)+'</div><p>'+esc(tr(p.cue))+'</p>'+
    anchor(t('Открыть древо','Open family tree'),route('tree',p.id,'prophets'),'primary')+'</div>'+
    pic(p.image,t('Пейзаж как ассоциация с историей','Landscape associated with the story'))+'</div>'+
    (id==='musa'?section(t('Как запомнить историю Мусы','How to remember Musa’s story'))+musaMemory():'')+
    '<div class="columns profile-content"><div>'+section(t('История','Life and events'))+
    '<div class="timeline">'+p.events.map((e,i)=>'<article id="prophet-event-'+i+'"><h3>'+esc(tr(e.title))+'</h3><p>'+esc(tr(e.body))+'</p>'+links(e.refs)+'</article>').join('')+'</div>'+
    (tradition?'<aside class="panel section-panel body-copy"><p class="muted">'+t('Позднее предание','Later tradition')+'</p>'+
      '<h3>'+esc(tr(tradition.title))+'</h3><p>'+esc(tr(tradition.body))+'</p>'+links(tradition.refs)+'</aside>':'')+'</div>'+
    '<aside>'+section(t('Люди этой истории','People in this story'))+
    (people.length?'<div class="panel people-list">'+people.map(person=>'<div>'+peopleLink(person)+
      ((person.detail||person.role)?'<p>'+esc(tr(person.detail||person.role))+'</p>':'')+'</div>').join('')+'</div>':
      empty(t('В этих источниках рядом с ним по имени никого не названо.','These sources do not name anyone alongside him.')))+
    '<div class="panel section-panel"><h3>'+t('Эпизоды','Episodes')+'</h3><ol>'+p.events.map((e,i)=>'<li><button class="plain-link" type="button" data-action="jump" data-key="prophet-event-'+i+'">'+esc(tr(e.title))+'</button></li>').join('')+'</ol></div></aside></div>'+
    '<div class="panel section-panel"><h3>'+t('Источники','Sources')+'</h3>'+links(distinctRefs(p.events.flatMap(e=>e.refs)))+'</div>');
}
export function womenPage(filter) {
  const active=['sira','quran','prophetic','history'].includes(filter)?filter:'all';
  const featured=women[0];
  const showFeature=active==='all'||active==='sira';
  return page(heading(t('Женщины ислама','Women in Islam'),t('Истории веры, знания и поступков, которые изменили жизнь людей.','Stories of faith, knowledge and actions that changed people’s lives.'))+
    '<div class="actions">'+anchor(t('Найти в древе','Find in the tree'),route('tree','khadija','women'),'compact')+'</div>'+
    '<div class="filters segmented" aria-label="'+t('Показать','Show')+'">'+[
      ['all',t('Все','All')],['sira',t('Сподвижницы','Companions')],['quran',t('В Коране','In the Quran')],['prophetic',t('Истории пророков','Prophets’ stories')],
      ['history',t('Позднее в истории','Later history')]
    ].map(([id,label])=>'<a class="button '+(active===id?'soft':'')+'" href="'+route('women',id)+'" '+(active===id?'aria-current="page"':'')+'>'+esc(label)+'</a>').join('')+'</div>'+
    (showFeature?'<div class="featured"><div><h2>'+esc(tr(featured.name))+'</h2><p>'+esc(tr(featured.headline))+'</p>'+
      anchor(t('Читать историю','Read story'),route('person',featured.id),'primary')+'</div>'+pic('hira',t('Вид на горы из тени скал','Mountains seen from the shade of rocks'))+'</div>':'')+
    '<div class="chapters section-panel">'+women.filter(p=>(active==='all'||active===p.group)&&!(p.id==='khadija'&&showFeature)).map(p=>'<a class="chapter-card" href="'+route('person',p.id)+'"><h3>'+esc(tr(p.name))+'</h3><p>'+esc(tr(p.role))+'</p><small>'+esc(tr(p.headline))+'</small></a>').join('')+'</div>'+
    '<div class="panel tinted section-panel toolbar"><div><h2>'+t('Квиз о женщинах Корана и сиры','Quiz on women in the Quran and Sira')+'</h2></div>'+
    anchor(t('Начать тематический квиз','Start themed quiz'),route('play','theme','women'),'primary')+'</div>');
}
export function womanPage(id) {
  const p=womenById[id];
  if(!p)return womenPage();
  return page(crumbs([t('Женщины Корана и сиры','Women in the Quran and Sira'),route('women')],[tr(p.name),''])+
    '<div class="profile-hero"><div><div class="eyebrow">'+esc(tr(p.role))+'</div><h1>'+esc(tr(p.name))+'</h1><p>'+esc(tr(p.headline))+'</p></div>'+
    pic(p.image||'hira',t('Горный пейзаж','A mountain landscape'))+'</div>'+
    '<div class="columns profile-content"><article class="panel body-copy">'+p.sections.map(readingSection).join('')+
      '<div class="section-panel"><h3>'+t('Источники','Sources')+'</h3>'+readingSources(p.refs)+'</div></article><aside class="stack">'+
      (id==='asiya'?verseBlock('66:11'):'')+
      (id==='fatima'||id==='fatima-fihri'?'<div class="panel"><h3>'+t('Две Фатимы','Two women named Fatima')+'</h3>'+
        anchor(tr(womenById[id==='fatima'?'fatima-fihri':'fatima'].name),route('person',id==='fatima'?'fatima-fihri':'fatima'),'compact')+'</div>':'')+
      anchor(t('Посмотреть в древе','View in the tree'),route('tree',id,'women'),'compact')+
        anchor(t('Тематический квиз','Themed quiz'),route('play','theme','women'),'primary')+'</aside></div>');
}


export function relativePage(id) {
  const person=personById[id];
  if(!person)return prophetIndex();
  if(byProphet[id])return prophetPage(id);
  if(womenById[id])return womanPage(id);
  const connections=familyEdges.filter(e=>e.from===id||e.to===id);
  const articles=[...new Set(connections.map(e=>e.from===id?e.to:e.from))].map(next=>personById[next]).filter(Boolean);
  return page(crumbs([t('Семейное древо','Family tree'),route('tree',id)],[tr(person.name),''])+
    heading(tr(person.name),tr(person.detail||person.role))+
    '<div class="columns"><article class="panel body-copy"><h2>'+t('Связи в древе','Connections in the tree')+'</h2>'+
      '<div class="actions section-panel">'+articles.map(peopleLink).join('')+'</div>'+
      '<div class="section-panel"><h3>'+t('Источники','Sources')+'</h3>'+
      readingSources(distinctRefs([...(person.refs||[]),...connections.map(e=>e.ref)].filter(Boolean)))+'</div>'+
    '</article><aside class="stack">'+anchor(t('Открыть в древе','Open in the family tree'),route('tree',id),'primary')+'</aside></div>');
}
