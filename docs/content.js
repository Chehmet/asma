import { ay, h } from './sources.js';
export { ay, h } from './sources.js';
export { women } from './women.js';
export const genealogical = {label:['Ибн Хишам · дети Абдуль-Мутталиба','Ibn Hisham · Children of Abd al-Muttalib'],url:'https://hadithunlocked.com/ibnhisham:134'};
export const shaybaSource = {label:['Ибн Хишам · рождение Шейбы','Ibn Hisham · The birth of Shayba'],url:'https://hadithunlocked.com/ibnhisham:161'};

export const books = [
  {id:'ismail', author:['Тахия аль-Исмаил','Tahia Al-Ismail'], title:['Жизнь Мухаммада','The Life of Muhammad'], edition:['Ансар Фаундейшн · 2009','Ansar Foundation · Russian edition, 2009'], range:[8,320], tag:'I', shade:'iris'},
];
const S = (id, title, detail, a, image, refs) => ({id,title,detail,pages:{ismail:a},image,refs});
export const chapters = [
  S('roots',['Род, детство и взросление','Family, childhood and early adulthood'],['Замзам, семья в Мекке, опека Абу Талиба и первые годы работы.','Zamzam, family in Mecca, Abu Talib’s care and the Prophet’s early work.'],[13,37],'road',[ay('105:1–5'),h('3364')]),
  S('revelation',['Начало откровения','The first revelation'],['Хира, поддержка Хадиджи и первые мусульмане.','Hira, Khadijah’s support and the first Muslims.'],[38,57],'hira',[ay('96:1–5'),h('3')]),
  S('mecca',['Испытания в Мекке','Trials in Mecca'],['Хиджра в Абиссинию, Таиф и год печали.','Migration to Abyssinia, Ta’if and the Year of Sorrow.'],[58,98],'road',[h('3231'),h('3872')]),
  S('journey',['Ночное путешествие','The Night Journey'],['Масджид аль-Акса, вознесение и пять молитв.','Al-Masjid al-Aqsa, the ascent and the five prayers.'],[99,103],'hira',[ay('17:1'),h('162a','muslim')]),
  S('hijra',['Хиджра','The Hijra'],['Обещания у Акабы, пещера Саур, дорога в Кубу и Медину.','The pledges at Aqaba, the cave of Thawr and the road to Quba and Medina.'],[104,126],'road',[ay('9:40'),h('3905')]),
  S('badr',['Бадр','Badr'],['Первое крупное сражение мединской общины.','The Medinan community’s first major battle.'],[134,151],'road',[ay('3:123–125'),ay('8:9'),h('3952')]),
  S('uhud',['Ухуд','Uhud'],['Лучники на склоне, Хамза и последствия битвы.','The archers on the hill, Hamza and the aftermath of the battle.'],[173,187],'road',[ay('3:152'),h('3039'),h('4072')]),
  S('trench',['Ров и союзники','The Trench and the Confederates'],['Мусульмане защищают Медину от коалиции.','The Muslims defend Medina from the coalition.'],[195,207],'road',[ay('33:9–11'),ay('33:25'),h('4101')]),
  S('treaty',['Худайбия','Hudaybiyya'],['Переговоры, договор и совет Умм Салямы.','Negotiations, the treaty and Umm Salama’s advice.'],[223,232],'road',[ay('48:1'),ay('48:18'),h('2731')]),
  S('opening',['Возвращение в Мекку','The return to Mecca'],['Вступление в Мекку и испытание при Хунайне.','The entry into Mecca and the test at Hunayn.'],[249,262],'road',[ay('17:81'),ay('9:25–26'),h('4287')]),
  S('last',['Последние годы','The final years'],['Прощальный хадж, дети Пророка ﷺ и его последние дни.','The Farewell Hajj, the Prophet’s children and his final days.'],[284,320],'road',[ay('5:3'),h('1218a','muslim'),h('4449')])
];
export const glossary = {
  aqaba:{title:['Акаба','Aqaba'], text:['Акаба — место возле Мины, близ Мекки. Во время паломничества здесь жители Ясриба (будущей Медины) встречались с Пророком ﷺ и давали ему присягу. При второй присяге они обязались защищать его, когда он переселится к ним.','Aqaba is a place near Mina, outside Mecca. During pilgrimage, people from Yathrib (later Medina) met the Prophet ﷺ there and pledged allegiance to him. At the second pledge they committed to protecting him when he moved to their city.'],refs:[h('3892'),h('4418')]},
  hijra:{title:['Хиджра','Hijra'], text:['Переселение Пророка ﷺ и мусульман из Мекки в Медину. Медина раньше называлась Ясрибом.','The migration of the Prophet ﷺ and the Muslims from Mecca to Medina. Medina was formerly known as Yathrib.'],refs:[ay('9:40'),h('3905')]}
};
export const episodes = [
  {id:'aqaba', chapter:'hijra', title:['Присяги у Акабы','The pledges at Aqaba'], refs:glossary.aqaba.refs, entries:{
    ismail:{pages:[106,109], body:[
      ['Жители Ясриба встречаются с Мухаммадом ﷺ во время паломничества. После первой присяги он отправляет с ними Мусаба ибн Умайра. Тот учит людей Корану и знакомит их с исламом.','People from Yathrib meet Muhammad ﷺ during pilgrimage. After the first pledge he sends Mus‘ab ibn Umayr with them. Mus‘ab teaches the Quran and introduces people to Islam.'],
      ['Во время следующей встречи у Акабы мусульмане из Ясриба обещают защищать Пророка ﷺ. Его дядя аль-Аббас присутствует при разговоре.','At the next meeting at Aqaba, the Muslims from Yathrib pledge to protect the Prophet ﷺ. His uncle al-Abbas is present during the conversation.']]}
  }},
  {id:'cave', chapter:'hijra', title:['Пещера Саур','The cave of Thawr'], refs:[ay('9:40'),h('3905')], entries:{
    ismail:{pages:[114,115], body:[
      ['Мухаммад ﷺ и Абу Бакр уходят в сторону, противоположную Ясрибу, и прячутся в пещере Саур. Асма, дочь Абу Бакра, приносит им еду. Её брат Абдуллах передаёт вести из Мекки.','Muhammad ﷺ and Abu Bakr leave in the opposite direction from Yathrib and take shelter in the cave of Thawr. Abu Bakr’s daughter Asma brings them food, and her brother Abdullah passes on news from Mecca.'],
      ['Группа курайшитов подходит к пещере и уходит, не обнаружив путников. Асма готовит провизию для дороги в Ясриб.','A group of Quraysh comes to the cave and leaves without finding the travelers. Asma prepares provisions for the journey to Yathrib.']]}
  }},
  {id:'arrival', chapter:'hijra', title:['Прибытие в Кубу','Arrival in Quba'], refs:[h('3906'),ay('9:108')], entries:{
    ismail:{pages:[116,118], body:[['По дороге в Ясриб путников догоняет Сурака ибн Малик. Мухаммад ﷺ продолжает путь и останавливается в Кубе, прежде чем войти в Ясриб.','On the way to Yathrib, Suraqa ibn Malik catches up with the travelers. Muhammad ﷺ continues the journey and stops at Quba before entering Yathrib.']]}
  }},
  {id:'archers', chapter:'uhud', title:['Лучники при Ухуде','The archers at Uhud'], refs:[ay('3:152'),h('3039')], entries:{
    ismail:{pages:[176,177], body:[['Пророк ﷺ оставляет лучников прикрывать тыл. Он велит держать позицию, даже если ход битвы меняется. Когда противник отступает, часть лучников спускается со склона ради добычи.','The Prophet ﷺ leaves archers to protect the rear. He tells them to hold position even if the battle changes course. When the other side retreats, some archers descend the hill seeking spoils.']]}
  }}
];

export const verseList = {
  '9:40': {ar:'لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا', text:['Не печалься, ведь Аллах с нами.','Do not grieve. Allah is with us.'],ref:ay('9:40')},
  '96:1': {ar:'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',text:['Читай во имя твоего Господа, Который сотворил.','Read in the name of your Lord who created.'],ref:ay('96:1')},
  '26:62': {ar:'كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ',text:['Нет! Со мной мой Господь, и Он укажет мне путь.','No! My Lord is with me. He will guide me.'],ref:ay('26:62')},
  '66:11': {ar:'رَبِّ ابْنِ لِي عِنْدَكَ بَيْتًا فِي الْجَنَّةِ',text:['Господи, возведи мне у Тебя дом в Раю.','My Lord, build for me a house near You in Paradise.'],ref:ay('66:11')},
  '2:127': {ar:'رَبَّنَا تَقَبَّلْ مِنَّا',text:['Господь наш, прими от нас.','Our Lord, accept this from us.'],ref:ay('2:127')},
  '3:123': {ar:'وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ',text:['Аллах помог вам при Бадре.','Allah gave you victory at Badr.'],ref:ay('3:123')},
  '48:1': {ar:'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا',text:['Мы даровали тебе явную победу.','We have granted you a clear victory.'],ref:ay('48:1')},
  '72:1': {ar:'إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا',text:['Мы услышали удивительное чтение.','We have heard a wondrous recitation.'],ref:ay('72:1')}
};
