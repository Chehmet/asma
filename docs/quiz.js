import { questions } from './questions.js';
import { bookById, chapterById, page, heading, section, crumbs, links, empty, verseBlock, questionCount, pic } from './pages.js';
import { randomRounds, poolFor, drafts, shuffle } from './quiz-core.js';
import { esc, t, tr, route, anchor, button, read, save, icon } from './ui.js';
import { asmaGroups,asmaSetTitle,quranTopics,surahInfo,surahTitle,audioByVerse } from './study.js';
import { nameQuizPicker } from './name-quiz.js';
import { surahs } from './surahs.js';
import { byId } from './asma/names.js';
import { drawQR } from './qr.js';

export const themeName = id => id==='women'?t('Женщины Корана и сиры','Women in the Quran and Sira'):t('Пророки в Коране','Prophets in the Quran');
export function quizName(parts) {
  const [kind,x,y]=parts;
  if(kind==='chapter')return tr(chapterById[y]?.title)||t('Квиз по главе','Chapter quiz');
  if(kind==='theme')return themeName(x);
  if(kind==='names'){
    if(x==='set')return tr(asmaSetTitle(y));
    const name=byId.get(Number(y));
    if(x==='name'&&name)return t(name.ru,name.latin);
    return tr(Object.hasOwn(asmaGroups,x)?asmaGroups[x]:null)||t('Имена Аллаха','Names of Allah');
  }
  if(kind==='quran'&&Object.hasOwn(quranTopics,x))return tr(quranTopics[x].title);
  if(kind==='surah'&&surahInfo(x))return tr(surahTitle(surahInfo(x)));
  if(kind==='custom')return tr(drafts().find(q=>q.id===x)?.title)||t('Мой квиз','My quiz');
  return t('Квиз','Quiz');
}
const formats={audio:['На слух','Listening'],source:['Источники','Sources'],chronology:['Хронология','Chronology'],
  recognize:['Узнавание','Recognition'],meaning:['Значение','Meaning']};
export function quizStimulus(q) {
  const format=tr(Object.hasOwn(formats,q.format)?formats[q.format]:null);
  return (format?'<span class="quiz-type">'+esc(format)+'</span>':'')+
    (q.arabic?'<p class="arabic quiz-arabic" lang="ar" dir="rtl">'+esc(q.arabic)+'</p>':'')+
    (Number.isInteger(q.audio)&&q.audio>0&&q.audio<=6236?'<div class="recitation quiz-recitation">'+
      '<audio controls preload="none" src="'+audioByVerse(q.audio)+'"></audio><small>'+
      t('Мишари Рашид аль-Афаси · AlQuran Cloud','Mishary Rashid Alafasy · AlQuran Cloud')+'</small></div>':'');
}
let state;
export function startSolo(key, pool, title, limit=pool.length) {
  state={key,pool,title,index:0,rounds:randomRounds(pool).slice(0,limit),marked:null,hide:[],hint:false,reveal:false,results:[]};
  return state;
}
const letters=()=>t(['А','Б','В','Г'],['A','B','C','D']);
const flag=(c,yes)=>yes?' '+c:'';
export function option(label,i,stateClass='',extra='',abstractIndex=i) {
  return '<button type="button" class="option '+stateClass+'" data-action="choose" data-choice="'+i+'" '+extra+'>'+
    '<span class="option-letter">'+letters()[abstractIndex]+'</span><span dir="auto"'+
    (/^[\u0600-\u06ff]/u.test(label)?' class="arabic option-arabic" lang="ar"':'')+'>'+esc(label)+'</span></button>';
}
function storeSolo() {
  if(!state)return;
  const {key,index,marked,hide,hint,reveal}=state;
  const saved=read('solo-progress',[]);
  save('solo-progress',[{key,index,marked,hide,hint,reveal,
    rounds:state.rounds.map(({q,choices})=>[q.id,choices]),
    results:state.results.map(({q,correct})=>[q.id,correct])},...saved.filter(item=>item.key!==key)].slice(0,8));
}

function resumeSolo(key,pool,title) {
  const saved=read('solo-progress',[]).find(item=>item.key===key);
  if(!saved)return startSolo(key,pool,title);
  const byId=new Map(pool.map(q=>[q.id,q]));
  if(!saved.rounds?.length||saved.rounds.some(([id,choices])=>!byId.has(id)||choices.length!==byId.get(id).options.length)||
     saved.results?.some(([id])=>!byId.has(id)))return startSolo(key,pool,title);
  state={key,pool,title,index:saved.index,marked:saved.marked,hide:saved.hide,hint:saved.hint,reveal:saved.reveal,
    rounds:saved.rounds.map(([id,choices])=>({q:byId.get(id),choices})),
    results:saved.results.map(([id,correct])=>({q:byId.get(id),correct}))};
}
const subjects = [
  ['sira','Сира','Sira','book'],
  ['names','Имена Аллаха','Names of Allah','spark'],
  ['quran','Коран','Quran','book']
];
function siraQuizOptions(bank) {
  return section(t('Сира по главам','Sira by chapter'))+
    '<div class="chapters">'+Object.values(chapterById).map(ch=>
      '<a class="chapter-card" href="'+route('play','chapter','ismail',ch.id)+'"><h3>'+esc(tr(ch.title))+
      '</h3><p>'+esc(tr(ch.detail))+'</p><small>'+questionCount(poolFor(['chapter','ismail',ch.id],[],bank).length)+
      '</small></a>').join('')+'</div><div class="actions section-panel">'+
    anchor(themeName('women'),route('play','theme','women'))+'</div>';
}
function quranQuizOptions() {
  return '<form class="panel quiz-surah-picker" data-form="surah-quiz">'+
    '<label class="field">'+t('Квиз по суре','Quiz by surah')+'<select class="select" name="surah" required>'+
    '<option value="" selected disabled>'+t('Выбери суру','Choose a surah')+'</option>'+
    surahs.map(row=>'<option value="'+row[0]+'">'+row[0]+' · '+esc(tr(surahTitle(row)))+'</option>').join('')+
    '</select></label><button class="button primary" type="submit">'+t('Начать квиз','Start quiz')+'</button></form>'+
    section(t('Квизы по темам Корана','Quizzes by Quran topic'))+'<div class="chapters">'+
    Object.entries(quranTopics).map(([id,topic])=>
      '<a class="chapter-card" href="'+route('play','quran',id)+'"><h3>'+esc(tr(topic.title))+'</h3><small>'+
      questionCount(topic.questions.length)+'</small></a>').join('')+'</div>'+
    '<div class="actions section-panel">'+anchor(themeName('prophets'),route('play','theme','prophets'))+'</div>';
}
export function quizCatalog(subject, mode, bank=questions) {
  const active = subjects.some(([id])=>id===subject) ? subject : 'sira';
  const recent = read('solo-progress',[]).find(item=>item.index<item.rounds.length);
  const resume = recent ? '<div class="callout room-resume"><strong>'+t('Незавершённый квиз','Quiz in progress')+'</strong>'+
    anchor(t('Продолжить квиз','Resume quiz'),route(...(recent.key.startsWith('shared/')?[]:['play']),...recent.key.split('/')),'primary')+'</div>' : '';
  return page('<div class="sira-cover quiz-cover">'+pic('night',t('Горный горизонт ночью','Mountain horizon at night'))+
    '<div>'+heading(t('Квизы','Quizzes'))+'<div class="actions">'+
    anchor(t('Комната с друзьями','Room with friends'),route('room'),'hero-outline')+'</div></div></div>'+resume+
    section(t('По чему сыграем?','What would you like to practice?'))+
    '<nav class="quiz-subjects" aria-label="'+t('Темы квизов','Quiz subjects')+'">'+
    subjects.map(([id,ru,en,symbol])=>'<a class="quiz-subject card" href="'+route('quizzes',id)+'"'+
      (active===id?' aria-current="page"':'')+'><span class="portal-icon">'+icon(symbol,21)+'</span>'+
      '<strong>'+esc(t(ru,en))+'</strong></a>').join('')+'</nav>'+
    (active==='quran' ? quranQuizOptions() :
      active==='names' ? nameQuizPicker(mode)+'<div class="actions section-panel">'+
        anchor(t('Быстрый квиз по всем группам','Quick quiz across all groups'),route('play','names','all'),'compact')+'</div>' :
        siraQuizOptions(bank))+
    '<div class="actions section-panel">'+anchor(t('Мои квизы','My quizzes'),route('editor'))+'</div>');
}
export function soloPage(parts, share,bank=questions) {
  const key=parts.join('/');
  const title=share?tr(share.title):quizName(parts);
  const pool=share?share.questions:poolFor(parts,drafts(),bank);
  if(!pool.length)return page(heading(title)+empty(t('В этом наборе пока нет вопросов.','There are no questions in this set yet.'))+
    '<div class="actions section-panel">'+anchor(t('Все квизы','All quizzes'),route('quizzes'),'primary')+'</div>');
  if(state?.key!==key){resumeSolo(key,pool,title);storeSolo();}
  if(state.index>=state.rounds.length)return summary(parts,share,title);
  const {q,choices}=state.rounds[state.index];
  const total=state.rounds.length, num=state.index+1;
  const isCorrect=state.marked===q.correct;
  const book=parts[0]==='chapter'?bookById[parts[1]]:null;
  const pageNums=book?q.pages[book.id]:[];
  const verseKey=q.ayah||q.verse;
  const readerLink=/^\d+:\d+$/.test(verseKey||'')?anchor(t('Открыть аят','Open verse'),route('quran',...verseKey.split(':')),'compact'):'';
  const related = state.reveal
    ? (q.verse?verseBlock(q.verse):'')+'<div class="panel"><h3>'+t('Источники','Sources')+'</h3>'+links(q.refs)+readerLink+
      (pageNums.length?'<p class="muted">'+esc(tr(book.author))+' · '+t('печ. с. ','print pp. ')+pageNums.join(', ')+'</p>':'')+'</div>'
    : (state.hint?'<div class="panel tinted"><h3>'+t('Подсказка','Hint')+'</h3><p class="section-panel">'+esc(tr(q.tip))+'</p></div>':'')+
      (book?'<div class="panel"><h3>'+esc(tr(book.author))+'</h3><p>'+esc(tr(chapterById[q.chapter]?.title))+'</p>'+
        (pageNums.length?'<p class="muted">'+t('Печ. с. ','Print pp. ')+pageNums.join(', ')+'</p>':'')+'</div>':'');
  return page('<div class="quiz-grid"><article class="panel quiz-main"><div class="quiz-head"><h2>'+esc(title)+'</h2><span>'+t('Вопрос '+num+' из '+total,'Question '+num+' of '+total)+'</span></div>'+
    '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+num+'"><span style="width:'+(num/total*100)+'%"></span></div>'+
    '<h1 class="quiz-question">'+esc(tr(q.prompt))+'</h1>'+quizStimulus(q)+
    '<div class="options" role="group" aria-label="'+t('Варианты ответа','Answer options')+'">'+choices.map((i,j)=>{
      const removed=state.hide.includes(i);
      const css=state.reveal?(i===q.correct?'right':state.marked===i?'wrong':''):(state.marked===i?'selected':'');
      return option(tr(q.options[i]),i,css+flag('removed',removed),
        (removed||state.reveal?'disabled ':'')+'aria-pressed="'+String(state.marked===i)+'"',j);
    }).join('')+'</div>'+
    (state.reveal?'<div class="quiz-review" aria-live="polite"><span class="tag '+(isCorrect?'good':'bad')+'">'+
      (isCorrect?t('Верно','Correct'):t('Правильный ответ · ','Correct answer · ')+esc(tr(q.options[q.correct])))+'</span>'+
      '<p>'+esc(tr(q.review))+'</p></div>':'')+
    '<div class="quiz-actions"><div class="actions">'+(state.reveal?'':(q.tip?button(t('Подсказка','Hint'),'hint','soft','aria-pressed="'+state.hint+'"'):'')+
      button(t('50/50','50/50'),'half','',state.hide.length?'disabled':''))+'</div>'+
    (state.reveal?button(num===total?t('Результаты','Results'):t('Следующий вопрос','Next question'),'next-question','primary'):
        button(t('Проверить ответ','Check answer'),'check-answer','primary',state.marked===null?'disabled':''))+'</div>'+
    '</article><aside class="stack">'+related+'</aside></div>');
}
function summary(parts, share,title) {
  const missed=state.results.filter(r=>!r.correct);
  const score=state.results.length-missed.length;
  return page(crumbs([t('Квизы','Quizzes'),route('quizzes')],[title,''])+heading(t('Результат','Result'))+
    '<div class="columns"><div class="panel tinted"><div class="score">'+score+' / '+state.results.length+'</div>'+
    '<p>'+t('Правильных ответов','Correct answers')+'</p><div class="actions section-panel">'+button(t('Сыграть ещё','Play again'),'repeat','primary')+
    (missed.length?button(t('Повторить ошибки','Retry missed questions'),'retry',''):'')+'</div></div>'+
    '<div class="panel body-copy"><h2>'+t('Разбор','Review')+'</h2>'+
    (missed.length?missed.map(r=>'<details class="reveal item-row"><summary>'+esc(tr(r.q.prompt))+'</summary><p>'+esc(tr(r.q.review))+'</p>'+links(r.q.refs)+'</details>').join(''):
      '<p class="section-panel">'+t('Все ответы верны.','All answers were correct.')+'</p>')+'</div></div>');
}
export function soloEvent(action,el) {
  if(!state)return false;
  if(action==='repeat') { startSolo(state.key,state.pool,state.title);storeSolo();return true; }
  if(action==='retry') { const misses=state.results.filter(r=>!r.correct).map(r=>r.q);if(misses.length){const all=state.pool;startSolo(state.key,misses,state.title);state.pool=all;storeSolo();}return true; }
  const round=state.rounds[state.index];
  if(!round)return false;
  if(action==='choose'&&!state.reveal) {
    const value=Number(el.dataset.choice);
    if(round.choices.includes(value)&&!state.hide.includes(value))state.marked=value;
  } else if(action==='hint'&&!state.reveal&&round.q.tip)state.hint=!state.hint;
  else if(action==='half'&&!state.reveal&&!state.hide.length) {
    state.hide=shuffle(round.choices.filter(i=>i!==round.q.correct)).slice(0,2);
    if(state.hide.includes(state.marked))state.marked=null;
  } else if(action==='check-answer'&&!state.reveal&&state.marked!==null) {
    state.results.push({q:round.q,correct:state.marked===round.q.correct});
    state.reveal=true;
  } else if(action==='next-question'&&state.reveal) {
    state.index++;state.reveal=false;state.marked=null;state.hint=false;state.hide=[];
  } else return false;
  storeSolo();
  return true;
}
export function decorateQR(root) {
  for(const canvas of root.querySelectorAll('canvas[data-qr]')) {
    try {drawQR(canvas,canvas.dataset.qr);}
    catch {canvas.hidden=true;}
  }
}
