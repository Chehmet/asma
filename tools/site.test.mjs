import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { books, chapters, women } from '../docs/content.js';
import { prophets } from '../docs/prophets.js';
import { familyEdges, personById, muttalibChildren } from '../docs/family.js';
import { questions } from '../docs/questions.js';
import { coverageFor,decodeShare,encodeShare,poolFor,randomRounds,roomRoundsFor,validateQuiz } from '../docs/quiz-core.js';
import { chapterPage, prophetPage, relativePage, womanPage } from '../docs/pages.js';
import { quizCatalog } from '../docs/quiz.js';
import { portalHome, QuranIndex, asmaPage } from '../docs/portal.js';
import { asmaGroups, asmaNames, asmaQuiz, quranTopics, surahQuiz } from '../docs/study.js';
import { surahs } from '../docs/surahs.js';
import { treePage } from '../docs/tree.js';
import { matrix } from '../docs/qr.js';

const bank=items=>({id:'bank-test',title:['Тест','Test'],questions:items});
function checkBank(set) {
  assert.ok(set.length > 0);
  assert.equal(new Set(set.map(q=>q.id)).size,set.length);
  for(let i=0;i<set.length;i+=40)
    assert.ok(validateQuiz(bank(set.slice(i,i+40))),set.slice(i,i+40).filter(q=>!validateQuiz(bank([q]))).map(q=>q.id).join(','));
}

test('retained Sira edition, detailed chapters and original bilingual questions',async()=>{
  assert.equal(books.length,1);
  assert.equal(chapters.length,11);
  checkBank(questions);
  assert.ok(questions.every(q=>q.tip?.every(Boolean)&&q.refs.length));
  for (const chapter of chapters) {
    const set=poolFor(['chapter','ismail',chapter.id],[]);
    assert.ok(set.length>=5,chapter.id);
    assert.ok(chapterPage('ismail',chapter.id,questions).includes('reading-section'));
    for(const round of randomRounds(set)) assert.deepEqual([...round.choices].sort(),[0,1,2,3]);
  }
  assert.ok(poolFor(['chapter','ismail','hijra'],[]).some(q=>q.format==='chronology'));
  assert.deepEqual(coverageFor('ismail',[114,115],[{pages:{ismail:[114,114,115]}},{pages:{ismail:[115]}}]),
    [{page:114,count:1},{page:115,count:2}]);
  const sample=bank(questions.slice(0,8));
  assert.deepEqual(await decodeShare(await encodeShare(sample)),sample);
});

test('one reader covers every Quran chapter, with review audio and themes',async()=>{
  let total=0;
  assert.equal(surahs.length,114);
  for(const [number,,,,,length,start] of surahs) {
    const data=JSON.parse(await readFile(new URL('../docs/data/surah-'+number+'.json',import.meta.url),'utf8'));
    assert.equal(data.length,length);
    assert.equal(data[0][0],start);
    assert.ok(data.every((verse,i)=>verse[0]===total+i+1&&verse[1]&&verse[2]&&verse[4]));
    total+=data.length;
    const set=surahQuiz(number,data);
    checkBank(set);
    assert.equal(set.length,Math.min(length,12));
    assert.ok(set.every(q=>q.audio===start+Number(q.ayah.split(':')[1])-1));
  }
  assert.equal(total,6236);
  assert.equal(quranTopics.relief.questions.find(q=>q.format==='audio').audio,6095);
  for(const topic of Object.values(quranTopics)) checkBank(topic.questions);
});

test('all 99 names have cards and bilingual quiz coverage',()=>{
  assert.equal(asmaNames.length,99);
  for(const key of Object.keys(asmaGroups)) checkBank(asmaQuiz(key));
  for(const name of asmaNames) checkBank(asmaQuiz('name',name.id));
  checkBank(asmaQuiz('all'));
  assert.match(asmaPage('name',13),/Ассоциация/);
});

test('a selected names quiz keeps every chosen name in solo and hosted play',()=>{
  const keys=Object.keys(asmaGroups).slice(0,2);
  const selected=asmaNames.filter(name=>keys.includes(name.group)).map(name=>name.id);
  const parts=['names','set',selected.join(',')];
  const set=poolFor(parts,[]);
  checkBank(set);
  assert.deepEqual(set.map(question=>Number(question.id.split('-').at(-1))), selected.flatMap(id=>[id,id,id]));
  const two=poolFor(['names','set','99,1,1'],[]);
  assert.deepEqual(two.map(question=>Number(question.id.split('-').at(-1))),[1,1,1,99,99,99]);
  assert.deepEqual(poolFor(['names','set','1,unknown'],[]),[]);
  const fifty=asmaNames.slice(0,50).map(name=>name.id);
  for (const limit of [39,40,41]) {
    const ids=fifty.slice(0,limit);
    const selection=['names','set',ids.join(',')];
    const rounds=roomRoundsFor(selection,poolFor(selection,[]));
    if(limit===41)assert.equal(rounds.length,0);
    else {
      assert.equal(rounds.length,40);
      assert.deepEqual([...new Set(rounds.map(({q})=>Number(q.id.split('-').at(-1))))].sort((a,b)=>a-b),ids);
    }
  }
  assert.match(quizCatalog('names','groups'),/data-mode="groups"/);
  assert.match(quizCatalog('names','individual'),/data-picker-search/);
  assert.match(quizCatalog('quran'),/data-form="surah-quiz"/);
  assert.doesNotMatch(quizCatalog('quran'),/#\/play\/chapter/);
  assert.match(quizCatalog('sira'),/#\/play\/chapter\/ismail\/hijra/);
});

test('tree, relatives, separate women section and unified homepage are linked',()=>{
  assert.equal(prophets.length,25);
  assert.ok(women.length>=21);
  assert.ok(familyEdges.every(edge=>personById[edge.from]&&personById[edge.to]));
  assert.equal(muttalibChildren.filter(n=>n.gender==='son').length,10);
  assert.equal(muttalibChildren.filter(n=>n.gender==='daughter').length,6);
  assert.match(treePage('asma','women'),/data-graph="left"/);
  const tree=treePage('asma','women');
  assert.match(tree,/data-scope="women"/);
  assert.match(tree,/<nav class="atlas-tabs"[^>]*>.*Пророки<\/a>.*Мухаммад ﷺ<\/a>.*Женщины<\/a><\/nav>/);
  const yahya=prophetPage('yahya');
  assert.match(yahya,/sunnah\.com\/muslim:162a/);
  assert.match(yahya,/Позднее предание.*almerja\.com/);
  assert.doesNotMatch(JSON.stringify(questions),/almerja\.com/);
  assert.match(relativePage('abu-bakr'),/Абу Бакр/);
  assert.match(womanPage('nusayba'),/Ухуде/);
  assert.match(portalHome(),/Женщины ислама/);
  assert.match(QuranIndex(),/#\/quran\/114/);
  const qr=matrix('https://chehmet.github.io/AllahNames/#/room/join/482615');
  assert.ok(qr.length>=21 && qr.flat().some(Boolean));
});
