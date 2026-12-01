import { asmaGroups, asmaNames, nameRoomLimit } from './study.js';
import { questionCount } from './pages.js';
import { esc, t, tr, route, read, save } from './ui.js';

const selectionKey = form => 'name-quiz-' + form.dataset.mode;
const selectedValues = form => new FormData(form).getAll('selection');
const filterText = text => text.trim().toLowerCase().replace(/ё/g, 'е');

export function nameQuizParts(form) {
  const values = new Set(selectedValues(form));
  const names = asmaNames.filter(name =>
    values.has(form.dataset.mode === 'individual' ? String(name.id) : name.group));
  return names.length ? ['names', 'set', names.map(name => name.id).join(',')] : null;
}

function choice(value, title, detail, selected, filter, arabic) {
  return '<label class="picker-choice"'+(filter ? ' data-name-filter="'+esc(filterText(filter))+'"' : '')+'>'+
    '<input type="checkbox" name="selection" value="'+esc(value)+'" '+(selected.has(String(value))?'checked':'')+'>'+
    '<span><strong>'+esc(title)+'</strong><small>'+esc(detail)+'</small></span>'+
    (arabic ? '<span class="arabic" lang="ar" dir="rtl">'+esc(arabic)+'</span>' : '')+'</label>';
}

export function nameQuizPicker(mode) {
  const individual = mode === 'individual';
  const key = individual ? 'individual' : 'groups';
  const saved = read('name-quiz-' + key, []);
  const selected = new Set(Array.isArray(saved) ? saved : []);
  return '<section class="panel name-quiz-picker stack"><h2>'+t('Собери квиз по именам','Build a names quiz')+'</h2>'+
    '<nav class="actions" aria-label="'+t('Как выбрать имена','How to select names')+'">'+
    [['groups',t('По группам','By group')],['individual',t('По отдельным именам','By individual name')]].map(([id,label])=>
      '<a class="button '+(key===id?'soft':'')+'" href="'+route('quizzes','names',id)+'"'+
      (key===id?' aria-current="page"':'')+'>'+esc(label)+'</a>').join('')+'</nav>'+
    '<form class="stack" data-form="name-quiz" data-mode="'+key+'">'+
    '<fieldset class="stack"><legend>'+t(individual?'Выбери имена':'Выбери одну или несколько групп',
      individual?'Choose names':'Choose one or more groups')+'</legend>'+
    (individual?'<label class="field">'+t('Поиск по имени или значению','Search by name or meaning')+
      '<input class="input" type="search" data-picker-search autocomplete="off"></label>':'')+
    '<div class="picker-grid'+(individual?' picker-scroll':'')+'">'+
    (individual?asmaNames.map(name=>choice(name.id,t(name.ru,name.latin),tr(name.meaning),selected,
      [name.ru,name.latin,name.ar,...name.meaning].join(' '),name.ar)).join(''):
      Object.entries(asmaGroups).map(([group,title])=>choice(group,tr(title),
        String(asmaNames.filter(name=>name.group===group).length)+' '+t('имён','names'),selected)).join(''))+'</div>'+
    (individual?'<p class="muted" data-picker-empty hidden>'+t('Совпадений нет.','No matches.')+'</p>':'')+
    '</fieldset><div class="picker-actions"><div><p data-picker-count role="status"></p>'+
    '<p class="muted" data-picker-limit hidden></p></div><div class="actions">'+
    '<button class="button compact" type="button" data-picker-clear disabled>'+t('Очистить','Clear')+'</button>'+
    '<button class="button" type="submit" value="room" disabled>'+t('С друзьями','With friends')+'</button>'+
    '<button class="button primary" type="submit" value="play" disabled>'+t('Начать квиз','Start quiz')+'</button>'+
    '</div></div></form></section>';
}

export function mountNameQuizPicker(form) {
  const clear = form.querySelector('[data-picker-clear]');
  const start = form.querySelector('[value="play"]');
  const room = form.querySelector('[value="room"]');
  const count = form.querySelector('[data-picker-count]');
  const limit = form.querySelector('[data-picker-limit]');
  const checkboxes = [...form.querySelectorAll('input[name="selection"]')];
  const refresh = () => {
    const total = nameQuizParts(form)?.[2].split(',').length || 0;
    count.textContent = t('Выбрано имён · ','Names selected · ')+total+
      (total ? ' / '+questionCount(total*3) : '');
    room.disabled = !total || total > nameRoomLimit;
    limit.hidden = total*3 <= nameRoomLimit;
    limit.textContent = total > nameRoomLimit
      ? t('Для комнаты выбери до '+nameRoomLimit+' имён.','Choose up to '+nameRoomLimit+' names for a room.')
      : t('В комнате будет '+nameRoomLimit+' вопросов. В них встретятся все выбранные имена.',
        'A room will have '+nameRoomLimit+' questions covering every selected name.');
    start.disabled = clear.disabled = !total;
  };
  const remember = () => {
    save(selectionKey(form), selectedValues(form));
    refresh();
  };
  form.addEventListener('change', event => {
    if (event.target.name === 'selection') remember();
  });
  clear.addEventListener('click', () => {
    for (const input of checkboxes) input.checked = false;
    remember();
    const visible = checkboxes.find(input => !input.closest('[hidden]'));
    (visible || form.querySelector('[data-picker-search]'))?.focus();
  });
  form.querySelector('[data-picker-search]')?.addEventListener('input', ({target}) => {
    const filter = filterText(target.value);
    const rows = [...form.querySelectorAll('[data-name-filter]')];
    for (const row of rows) row.hidden = !row.dataset.nameFilter.includes(filter);
    form.querySelector('[data-picker-empty]').hidden = rows.some(row => !row.hidden);
  });
  refresh();
}
