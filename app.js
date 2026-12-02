(()=>{
'use strict';
const D=window.COMMERCE,E=window.CommerceEngine,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const paths={
 search:'m21 21-5.1-5.1M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
 chevron:'m6 9 6 6 6-6',left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',up:'m6 14 6-6 6 6',close:'m6 6 12 12M6 18 18 6',
 home:'m3 10 9-7 9 7v10H3V10m6 10v-7h6v7',building:'M3 21V7h8v14m0-17h10v17M6 10h2m-2 4h2m-2 4h2m6-11h3m-3 4h3m-3 4h3m-3 4h3',
 applications:'M5 4h14v17H5V4m4-2h6v4H9V2m0 9h6m-6 4h6',wallet:'M4 6h15v14H4V6m0 0 13-3v3m-2 5h6v5h-6v-5',
 percent:'m6 18 12-12M8 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',grid:'M3 3h7v7H3V3m11 0h7v7h-7V3M3 14h7v7H3v-7m11 0h7v7h-7v-7',
 news:'M4 4h16v17H4V4m4 4h8m-8 4h8m-8 4h5',pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0m-4 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 headset:'M3 13v-2a9 9 0 0 1 18 0v5h-4v-6h4M3 10h4v7H3v-7m18 7v2l-6 2',chat:'M4 4h16v12H9l-5 4V4m4 5h8m-8 3h5',help:'M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 bell:'M6 16V9a6 6 0 0 1 12 0v7l2 2H4l2-2m4 5h4',filter:'M4 6h16M4 12h16M4 18h16m-10-9V3m7 12V9M8 21v-6',
 reset:'m4 13 9-10 8 7-9 11H8l-4-4v-4m2 6h13m-9-12 8 7',list:'M5 3h14v18H5V3m4 5h6m-6 4h6m-6 4h6',sort:'m4 6 3-3 3 3M7 3v18m7-3 3 3 3-3m-3 3V3',
 metro:'M6 4h12v13H6V4m0 8h12m-9 2h.01M15 14h.01m-7 3-3 4m11-4 3 4M9 7h6',car:'m4 9 2-5h12l2 5v9H4V9m0 0h16m-12 9v3m8-3v3M7 13h1m8 0h1',
 check:'m5 12 4 4L19 6',parking:'M5 3h14v18H5V3m5 14V7h3a3 3 0 0 1 0 6h-3',box:'m3 7 9-4 9 4v11l-9 4-9-4V7m0 0 9 4 9-4m-9 4v11m-4-17 9 4',
 expand:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',document:'M5 3h9l5 5v13H5V3m9 0v6h5M9 13h6m-6 4h6',info:'M12 11v6m0-10h.01m10 5a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 clock:'M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0',ruler:'m3 16 13-13 5 5L8 21l-5-5m5-5 3 3m1-7 3 3m1-7 3 3',menu:'M4 6h16M4 12h16M4 18h16',leaf:'M4 20 17 7M5 17C-1 8 12 3 21 3c0 10-6 21-16 14',spark:'m12 3 2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7'
};
const icon=(n,c='')=>`<svg class="icon ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]||paths.building}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=(n,d=1)=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:d}).format(n);
const area=o=>o.min===o.max?number(o.min):`${number(o.min)}–${number(o.max)}`;
const asset=n=>`assets/${n}`;
const detailUrl=(p,purpose='')=>`bc.html?id=${p.id}${purpose?'&purpose='+encodeURIComponent(purpose):''}`;
const priceText=o=>o.priceMin==null?'Цена по запросу':`от ${number(o.priceMin)} млн ₽`;
const priceRange=o=>o.priceMin==null?'По запросу':o.priceMin===o.priceMax?`${number(o.priceMin)} млн ₽`:`${number(o.priceMin)}–${number(o.priceMax)} млн ₽`;
function finishText(offers){
 const values=[...new Set(offers.map(o=>o.finish).filter(Boolean))];
 const rank=value=>{const i=D.finishes.indexOf(value);return i<0?D.finishes.length:i;};
 return values.sort((a,b)=>rank(a)-rank(b)).join(', ');
}
let toastTimer,activeProject=null,applied={},view='list',sort='default',currentResults=[];
function toast(text){$('#toast').textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',4200);}
function shell(content){
 const nav=[['home','Главная'],['applications','Заявки'],['wallet','Мои финансы'],['percent','Ипотечные продукты'],['building','Каталог недвижимости'],['grid','Дополнительные сервисы'],['news','Новости'],['pin','Контакты']];
 $('#app').innerHTML=`
 <aside class="sidebar" aria-label="Основная навигация"><a class="brand" href="index.html" aria-label="БазисДом — каталог"><img src="assets/logo.svg" alt="БазисДом" onerror="this.onerror=null;this.src='assets/logo.png'"></a>
 <nav>${nav.map(([i,n])=>`<a class="nav-item ${i==='building'?'active':''}" href="${i==='building'?'index.html':'#'}" ${i!=='building'?'data-outside':''}>${icon(i)}<span>${n}</span></a>`).join('')}</nav>
 <div class="sidebar-bottom"><div class="curator"><div class="curator-head">${icon('headset')}<div><span>Ваш куратор</span><p>Поддержка партнёров</p></div></div><button data-outside>${icon('chat')} Чат</button></div><p class="copyright">© Базис девелопмент, 2026<br>Все права защищены</p></div></aside>
 <main class="workspace" id="top"><header class="topbar"><div class="topbar-title"><button class="mobile-menu" aria-label="Открыть меню" aria-expanded="false">${icon('menu')}</button><h1>Каталог недвижимости</h1></div><div class="top-actions"><button class="top-action" data-outside><span>Чат с клиентом</span>${icon('chat')}</button><button class="top-action" data-outside><span>Поддержка</span>${icon('headset')}</button><button class="top-action" data-outside aria-label="Уведомления">${icon('bell')}</button><div class="user-badge"><span class="avatar">В</span><span>Виталий</span></div></div></header>
 <div class="prototype-line"><span class="prototype-label"><span class="prototype-tag">Прототип</span><span>Коммерческая недвижимость</span></span></div>
 ${content}<footer class="footer">БазисДом · Коммерция<a href="#top" class="to-top">Наверх ${icon('up')}</a></footer></main>
 <dialog id="request-dialog" aria-labelledby="request-title"><div class="modal"><button class="modal-close" data-close aria-label="Закрыть">${icon('close')}</button><div id="request-content"></div></div></dialog>
 <dialog id="info-dialog" aria-labelledby="info-title"><div class="modal"><button class="modal-close" data-close aria-label="Закрыть">${icon('close')}</button><div id="info-content"></div></div></dialog>
 <dialog id="gallery-dialog" class="gallery-dialog" aria-label="Фотографии бизнес-центра"><button class="modal-close" data-close aria-label="Закрыть галерею">${icon('close')}</button><img class="full-image" id="full-image" alt=""><div class="full-gallery-controls"><button data-full-prev aria-label="Предыдущее фото">${icon('left')}</button><span id="full-count"></span><button data-full-next aria-label="Следующее фото">${icon('right')}</button></div></dialog>
 <div id="toast" class="toast" role="status" aria-live="polite"></div>`;
 document.addEventListener('click',e=>{
   const request=e.target.closest('[data-request]');if(request){e.preventDefault();openRequest(request.dataset.request,request.dataset.subject);}
   const close=e.target.closest('[data-close]');if(close)close.closest('dialog').close();
   const notes=e.target.closest('[data-notes]');if(notes)showNotes();
   const outside=e.target.closest('[data-outside]');if(outside){e.preventDefault();toast('В прототипе доступен раздел «Коммерция».');}
   const coop=e.target.closest('[data-cooperation]');if(coop)showCooperation(coop.dataset.cooperation);
 });
 $$('.modal-close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
 $$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
 $('.mobile-menu').addEventListener('click',e=>{const open=$('.sidebar').classList.toggle('menu-open');e.currentTarget.setAttribute('aria-expanded',String(open));});
 document.addEventListener('click',e=>{if(!e.target.closest('.sidebar,.mobile-menu')){$('.sidebar').classList.remove('menu-open');$('.mobile-menu').setAttribute('aria-expanded','false');}});
}
function showNotes(){
 $('#info-content').innerHTML=`<h2 id="info-title">О данных в макете</h2><p>Прототип показывает устройство раздела и работу фильтров.</p><ul class="notes-list"><li><strong>Из сохранённых страниц:</strong> названия и фотографии БЦ, адреса, девелоперы, комиссии, сроки ввода; для НУН — офисы 73–163 м², цены 25,7–52,6 млн ₽, класс В+ и предчистовая отделка.</li><li><strong>Для примера:</strong> торговые помещения в НУН и общепит в Технопарке. Эти строки отмечены в карточках. Класс А у Технопарка также демонстрационный.</li><li><strong>Цена по запросу:</strong> у Технопарка включена для демонстрации. В исходной странице указаны 454–482,1 млн ₽.</li><li><strong>Дополнительные характеристики</strong> без подтверждения оставлены «По запросу». Карта — интерактивная схема, расположение меток условное.</li><li><strong>Заявки</strong> показывают сценарий заполнения и подтверждения. Данные никуда не отправляются.</li></ul>`;
 $('#info-dialog').showModal();
}
function showCooperation(id){const p=D.projects.find(p=>p.id===id);$('#info-content').innerHTML=`<h2 id="info-title">Условия сотрудничества</h2><p>${esc(p.fullName)}</p><div class="condition-item"><h3>Комиссия партнёра</h3><p style="font-size:26px;color:var(--red);font-weight:650">${esc(p.commission)}</p></div><p style="margin-top:20px">Детальные условия фиксации клиента и выплаты комиссии запрашиваются у менеджера.</p><button class="btn btn-primary" data-request="${p.id}" data-subject="Условия сотрудничества">Запросить условия</button>`;$('#info-dialog').showModal();}
function openRequest(id,subject=''){
 const p=D.projects.find(p=>p.id===id)||D.projects[0];
 $('#info-dialog').close();
 $('#request-content').innerHTML=`<h2 id="request-title">Оставить заявку</h2><p class="muted small" style="margin:0 0 22px">${esc(p.fullName)}${subject?' · '+esc(subject):''}</p>
 <form class="modal-form" id="request-form"><label>Ваше имя *<input name="name" autocomplete="name" placeholder="Как к вам обращаться" required maxlength="120"></label><label>Телефон *<input name="phone" type="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required minlength="10" maxlength="24" pattern="[+0-9()\\s\\-]{10,24}"></label><label>Пожелания по покупке<textarea name="comment" placeholder="Площадь, бюджет и другие пожелания" maxlength="1500">${subject?esc(subject):''}</textarea></label><p class="small muted">Демонстрационная форма. Заявка не будет отправлена.</p><button class="btn btn-primary" type="submit">Отправить заявку</button></form>`;
 $('#request-form').addEventListener('submit',e=>{e.preventDefault();const phone=new FormData(e.currentTarget).get('phone').replace(/\D/g,'');if(phone.length<10||phone.length>15){const input=$('[name=phone]',e.currentTarget);input.setCustomValidity('Введите корректный номер телефона');input.reportValidity();input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});return;}$('#request-content').innerHTML=`<div class="success-view"><span class="success-icon">${icon('check')}</span><h2 id="request-title">Заявка заполнена</h2><p>Сценарий завершён. Это прототип, поэтому данные никуда не отправлены.</p><button class="btn btn-primary" data-close>Понятно</button></div>`;});
 $('#request-dialog').showModal();
}
const optionLabel=(key,value)=>key==='years'&&value==='Введён в эксплуатацию'?'Сдан':value;
function dropdown(key,label,options,placeholder='Все'){
 return `<div class="field"><label id="label-${key}">${label}</label><details class="dropdown" data-dropdown="${key}"><summary aria-labelledby="label-${key} summary-${key}"><span class="selected-label" id="summary-${key}">${placeholder}</span>${icon('chevron')}</summary><div class="dropdown-menu">${options.map(v=>`<label class="check-option"><input type="checkbox" name="${key}" value="${esc(v)}"><span>${esc(optionLabel(key,v))}</span></label>`).join('')}<button class="dropdown-reset" type="button" data-reset-group="${key}">Сбросить выбор</button></div></details></div>`;
}
function rangeFields(key,label){return `<div class="field"><label for="${key}-min">${label}</label><div class="range"><input id="${key}-min" name="${key}Min" aria-label="${label}: от" type="number" min="0" step="any" placeholder="от" inputmode="decimal"><input name="${key}Max" aria-label="${label}: до" type="number" min="0" step="any" placeholder="до" inputmode="decimal"></div></div>`;}
function getFilters(){
 const f=$('#filters'),data=new FormData(f),obj={query:data.get('query').trim(),special:data.has('special')};
 for(const k of ['regions','purposes','years','developers','finishes','classes'])obj[k]=data.getAll(k);
 for(const k of ['priceMin','priceMax','areaMin','areaMax']){const s=data.get(k);obj[k]=s!==''?Number(s):null;}
 return obj;
}
function restoreFilters(){
 const url=new URL(location.href);let state=null;
 try{state=JSON.parse(sessionStorage.getItem('commerce-filters')||'null');}catch{}
 if(url.search){state={query:url.searchParams.get('q')||'',special:url.searchParams.get('special')==='1'};for(const k of ['regions','purposes','years','developers','finishes','classes'])state[k]=url.searchParams.getAll(k);for(const k of ['priceMin','priceMax','areaMin','areaMax'])state[k]=url.searchParams.has(k)?Number(url.searchParams.get(k)):null;}
 if(state){for(const input of $$('input',$('#filters'))){if(input.type==='checkbox')input.checked=input.name==='special'?!!state.special:(state[input.name]||[]).includes(input.value);else if(input.name==='query')input.value=state.query||'';else input.value=state[input.name]??'';}}
 for(const k of ['regions','purposes','years','developers','finishes','classes'])updateSummary(k);
 applied=getFilters();
 try{view=sessionStorage.getItem('commerce-view')||'list';sort=sessionStorage.getItem('commerce-sort')||'default';}catch{}
 $('#sort').value=sort;
}
function persistFilters(){
 try{sessionStorage.setItem('commerce-filters',JSON.stringify(applied));sessionStorage.setItem('commerce-view',view);sessionStorage.setItem('commerce-sort',sort);}catch{}
 const q=new URLSearchParams();if(applied.query)q.set('q',applied.query);if(applied.special)q.set('special','1');for(const k of ['regions','purposes','years','developers','finishes','classes'])(applied[k]||[]).forEach(v=>q.append(k,v));for(const k of ['priceMin','priceMax','areaMin','areaMax'])if(applied[k]!=null)q.set(k,applied[k]);history.replaceState(null,'',location.pathname+(q.size?'?'+q:''));
}
function updateSummary(key){const values=$$(`input[name="${key}"]:checked`).map(i=>optionLabel(key,i.value));$(`#summary-${key}`).textContent=values.length>1?`Выбрано: ${values.length}`:values.length===1?values[0]:(key==='finishes'?'Любая':'Все');}
function catalog(){
 shell(`<nav class="tabs" aria-label="Раздел каталога"><a class="tab" href="#" data-outside>ИЖС</a><a class="tab" href="#" data-outside>Новостройки</a><a class="tab active" href="index.html" aria-current="page">Коммерция</a></nav>
 <form class="filter-panel" id="filters"><div class="searchbox">${icon('search')}<input name="query" aria-label="Поиск бизнес-центра" placeholder="Название БЦ, город, район, адрес или группа компаний" autocomplete="off"><button type="button" class="search-clear" aria-label="Очистить поиск" hidden>${icon('close')}</button><div id="suggestions" class="suggestions" hidden></div></div>
 <div class="filters-grid">${dropdown('regions','Регионы',['Москва','Московская область','Санкт-Петербург','Ленинградская область'])}${dropdown('purposes','Назначение',D.purposes)}${rangeFields('price','Стоимость, млн ₽')}${rangeFields('area','Площадь, м²')}</div>
 <div class="extra-filters" id="extra-filters"><div class="filters-grid">${dropdown('years','Срок сдачи',['Введён в эксплуатацию','2026','2027','2028','2029'])}${dropdown('developers','Группа компаний',['Dominanta','РГ-Девелопмент'])}${dropdown('finishes','Отделка',D.finishes,'Любая')}${dropdown('classes','Класс недвижимости',D.propertyClasses)}</div></div>
 <div class="filter-actions"><label class="switch-label"><input type="checkbox" name="special"><span class="switch" aria-hidden="true"></span>Спецпредложения</label><button type="button" class="reset-btn" id="reset-filters">${icon('reset')}Сбросить фильтры</button><span class="action-spacer"></span><button type="button" class="btn btn-secondary" id="toggle-filters" aria-expanded="true" aria-controls="extra-filters">${icon('filter')}Все фильтры ${icon('chevron','chev')}</button><button class="btn btn-primary" type="submit">Найти</button></div><p class="form-error" id="filter-error" role="alert" hidden></p></form>
 <div class="results-bar"><div class="view-toggle" aria-label="Вид каталога"><button class="active" type="button" data-view="list" aria-pressed="true">${icon('list')}Списком</button><button type="button" data-view="map" aria-pressed="false">${icon('pin')}На карте</button></div><p class="result-count" aria-live="polite">Бизнес-центров: <b id="count">2</b></p><label class="sort">${icon('sort')}<select id="sort" aria-label="Сортировка"><option value="default">По умолчанию</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="date">По сроку ввода</option><option value="commission">По размеру КВ</option></select></label></div>
 <div id="active-chips" class="active-chips"></div><section id="results" aria-label="Результаты поиска" class="results"></section><p class="catalog-footnote">В каталоге представлены бизнес-центры и диапазоны предложений. Наличие подходящего помещения уточняется при обращении. Предложения с ценой по запросу сохраняются при поиске по бюджету и показываются после предложений с указанной ценой.</p>`);
 restoreFilters();renderResults();
 $('#filters').addEventListener('submit',e=>{e.preventDefault();applyFilters();});
 $('#filters').addEventListener('change',e=>{if(e.target.type==='checkbox'&&e.target.name!=='special')updateSummary(e.target.name);});
 $('#reset-filters').addEventListener('click',()=>resetFilters());
 $$('[data-reset-group]').forEach(b=>b.addEventListener('click',()=>{$$(`input[name="${b.dataset.resetGroup}"]`).forEach(i=>i.checked=false);updateSummary(b.dataset.resetGroup);}));
 $('#toggle-filters').addEventListener('click',e=>{const expanded=e.currentTarget.getAttribute('aria-expanded')==='true';e.currentTarget.setAttribute('aria-expanded',String(!expanded));$('#extra-filters').hidden=expanded;});
 $$('.dropdown').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.dropdown').filter(x=>x!==d).forEach(x=>x.open=false);}));
 document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))$$('.dropdown').forEach(d=>d.open=false);if(!e.target.closest('.searchbox'))$('#suggestions').hidden=true;});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.dropdown').forEach(d=>d.open=false);$('#suggestions').hidden=true;}});
 $$('[data-view]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;persistFilters();renderResults();}));
 $('#sort').addEventListener('change',e=>{sort=e.target.value;persistFilters();renderResults();});
 const q=$('input[name=query]');q.addEventListener('input',()=>{showSuggestions();$('.search-clear').hidden=!q.value;});
 q.addEventListener('focus',()=>{if(q.value)showSuggestions();});$('.search-clear').hidden=!q.value;
 $('.search-clear').addEventListener('click',()=>{q.value='';$('.search-clear').hidden=true;$('#suggestions').hidden=true;q.focus();});
 $('#suggestions').addEventListener('click',e=>{const s=e.target.closest('[data-suggestion]');if(s){q.value=D.projects.find(p=>p.id===s.dataset.suggestion).name;$('#suggestions').hidden=true;applyFilters();}});
 $('#active-chips').addEventListener('click',e=>{const b=e.target.closest('[data-remove-filter]');if(!b)return;const key=b.dataset.removeFilter,value=b.dataset.value;if(key==='query')q.value='';else if(key==='special')$('input[name=special]').checked=false;else if(key==='price'||key==='area'){$(`[name=${key}Min]`).value='';$(`[name=${key}Max]`).value='';}else{$$(`input[name=${key}]`).filter(i=>i.value===value).forEach(i=>i.checked=false);updateSummary(key);}applyFilters();});
}
function showSuggestions(){const q=$('[name=query]').value.trim(),out=$('#suggestions');if(!q){out.hidden=true;return;}const matches=D.projects.filter(p=>E.normalize([p.name,p.developer,p.address,p.district,...metroStops(p).map(m=>m.name)].join(' ')).includes(E.normalize(q)));out.innerHTML=matches.length?matches.map(p=>`<button type="button" class="suggestion" data-suggestion="${p.id}"><span>${esc(p.name)}</span><small>${E.minPrice(p)==null?'Цена по запросу':'от '+number(E.minPrice(p))+' млн ₽'}</small></button>`).join(''):'<p class="small muted" style="padding:10px">Совпадений нет. Попробуйте другой запрос.</p>';out.hidden=false;}
function resetFilters(){$('#filters').reset();for(const k of ['regions','purposes','years','developers','finishes','classes'])updateSummary(k);$('.search-clear').hidden=true;applyFilters();}
function applyFilters(){const f=getFilters(),errors=[];if(f.priceMin!=null&&f.priceMax!=null&&f.priceMin>f.priceMax)errors.push('Стоимость «от» должна быть меньше или равна стоимости «до».');if(f.areaMin!=null&&f.areaMax!=null&&f.areaMin>f.areaMax)errors.push('Площадь «от» должна быть меньше или равна площади «до».');const error=$('#filter-error');error.hidden=!errors.length;error.textContent=errors.join(' ');if(errors.length)return;applied=f;persistFilters();$$('.dropdown').forEach(d=>d.open=false);$('#suggestions').hidden=true;$('.search-clear').hidden=!$('[name=query]').value;renderResults();}
function renderChips(){const chips=[];if(applied.query)chips.push(['query',applied.query,applied.query]);if(applied.special)chips.push(['special','Спецпредложения','']);for(const k of ['regions','purposes','years','developers','finishes','classes'])(applied[k]||[]).forEach(v=>chips.push([k,k==='classes'?'Класс '+v:optionLabel(k,v),v]));for(const [k,label,unit]of[['price','Цена','млн ₽'],['area','Площадь','м²']])if(applied[k+'Min']!=null||applied[k+'Max']!=null)chips.push([k,`${label}: ${applied[k+'Min']!=null?'от '+number(applied[k+'Min']):''} ${applied[k+'Max']!=null?'до '+number(applied[k+'Max']):''} ${unit}`, '']);$('#active-chips').innerHTML=chips.map(([k,label,v])=>`<button class="filter-chip" data-remove-filter="${k}" data-value="${esc(v)}" aria-label="Убрать фильтр: ${esc(label)}">${esc(label)}${icon('close')}</button>`).join('');}
function metroStops(p){return (p.metros||[{name:p.metro,minutes:p.metroMinutes}]).filter(m=>m.name&&m.minutes!=null).slice(0,2);}
function metroStation(m){const valid=/^#[0-9a-f]{6}$/i.test(m.lineColor||'');return `<span class="metro-station">${valid?`<span class="metro-line-dot" role="img" aria-label="${esc(m.lineName||'Линия метро')}" title="${esc(m.lineName||'Линия метро')}" style="--metro-color:${m.lineColor}"></span>`:''}<span>м. ${esc(m.name)}</span></span>`;}
function metroAdvantages(p){return metroStops(p).map(m=>`<li class="zk-card__adv"><span class="zk-card__adv-icon">${icon('metro')}</span><span class="zk-card__adv-text"><b class="zk-card__adv-time">${m.minutes} мин</b><span class="zk-card__adv-place">${metroStation(m)}</span></span></li>`).join('');}
function catalogTransit(p){return `<div class="card-transit card-access">${metroStops(p).map(m=>`<div class="catalog-access-item"><span class="catalog-access-icon">${icon('metro')}</span><div><b>${m.minutes} мин</b><span class="catalog-access-place">${metroStation(m)}</span></div></div>`).join('')}<div class="catalog-access-item"><span class="catalog-access-icon">${icon('car')}</span><div><b>${p.carMinutes} мин</b><span class="catalog-access-place">${esc(p.car)}</span></div></div></div>`;}
function projectCard(p){const offers=p.selectedOffers||p.offers;return `<article class="project-card"><div class="card-aside"><a class="card-image" href="${detailUrl(p,applied.purposes?.[0])}" aria-label="Открыть ${esc(p.name)}"><img src="${asset(p.images[0])}" alt="${esc(p.fullName)} — фасад" loading="lazy"><span class="image-counter">1 / ${p.images.length}</span></a><button class="btn btn-primary" data-request="${p.id}">Оставить заявку</button><div class="company-row"><span class="company-name">${esc(p.developer)}</span><span class="commission">КВ ${esc(p.commission)}</span></div><p class="legal">${esc(p.legal)}</p><button class="cooperation" data-cooperation="${p.id}">${icon('document')}Условия сотрудничества</button></div>
 <div class="card-main">
 <h2><a class="card-title" href="${detailUrl(p,applied.purposes?.[0])}">${esc(p.name)}</a></h2>
 <div class="card-params"><div><span class="param-label">Срок сдачи:</span><span class="param-value">${esc(p.date)}</span></div><div><span class="param-label">Отделка:</span><span class="param-value">${esc(finishText(offers))}</span></div></div>
 <div class="card-location">${icon('pin')}<div><p class="catalog-address">${esc(p.address)}</p><p class="catalog-district">${esc(p.area)} &nbsp; ${esc(p.district)}</p></div></div>
 ${catalogTransit(p)}
 <div class="card-offers">${offers.map(o=>`<div class="compact-offer"><span class="offer-label">${esc(o.purpose)} · ${area(o)} м²</span><b>${o.priceMin==null?'Цена по запросу':priceRange(o)}</b><span class="offer-finish">${esc(o.finish)}</span></div>`).join('')}</div></div></article>`;}

function renderResults(){currentResults=E.sortProjects(E.findProjects(D.projects,applied),sort);$('#count').textContent=currentResults.length;renderChips();$$('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.setAttribute('aria-pressed',String(b.dataset.view===view));});const out=$('#results');if(!currentResults.length){out.innerHTML=`<div class="empty">${icon('search')}<h3>Подходящих БЦ пока нет</h3><p>Попробуйте изменить назначение, расширить диапазон площади или убрать часть фильтров.</p><button class="btn btn-secondary" id="empty-reset">Сбросить фильтры</button></div>`;$('#empty-reset').addEventListener('click',()=>resetFilters());return;}if(view==='map'){renderMap(out);return;}out.innerHTML=currentResults.map(projectCard).join('');}
function mapArt(){return `<svg class="map-art" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="600" fill="#edf0ed"/><g fill="#dfe8db"><path d="M0 0h260l-35 120-130 85L0 170z"/><path d="m550 0 100 100 150-10V0z"/><path d="m560 440 240-60v220H590z"/><path d="m20 460 110-40 40 180H0z"/></g><g fill="#e3e5e2" stroke="#edf0ed" stroke-width="4"><path d="m120 160 85-25 30 60-65 40z"/><path d="m260 115 90-20 30 55-100 50z"/><path d="m460 95 70-20 55 75-65 50z"/><path d="m140 300 110-40 40 60-110 70z"/><path d="m500 245 100 20-25 80-110-20z"/><path d="m300 410 90-20 40 70-110 40z"/><path d="m620 365 130-20-15 70-90 30z"/></g><path d="M-30 290C100 200 110 420 250 390S300 235 420 275s50 160 230 130S720 520 840 495" stroke="#bfd7e5" stroke-width="29" fill="none"/><g stroke="#d6d8d5" fill="none"><ellipse cx="410" cy="295" rx="300" ry="230" stroke-width="17"/><ellipse cx="410" cy="295" rx="180" ry="140" stroke-width="14"/><path d="M-10 200 810 385M280-20l250 650M-10 530 810 25M60-20l710 650" stroke-width="13"/></g><g stroke="#fff" fill="none"><ellipse cx="410" cy="295" rx="300" ry="230" stroke-width="10"/><ellipse cx="410" cy="295" rx="180" ry="140" stroke-width="8"/><path d="M-10 200 810 385M280-20l250 650M-10 530 810 25M60-20l710 650" stroke-width="7"/><path d="M20 120 700 550M180 0 210 600M590 0 450 600M0 420 800 160M0 85 800 490" stroke-width="4"/></g><g fill="#d45151"><circle cx="570" cy="405" r="5"/><circle cx="215" cy="154" r="5"/><circle cx="375" cy="275" r="5"/></g></svg>`;}
function renderMap(out){
 let selected=currentResults[0];
 out.innerHTML=`<div class="map-view"><div class="map-list">${currentResults.map(p=>`<button class="map-mini ${p.id===selected.id?'active':''}" data-select-map="${p.id}"><h3>${esc(p.name)}</h3><p>${esc(p.district)}</p><div class="map-metro">${metroStops(p).map(m=>metroStation(m)).join('')}</div><strong>${E.minPrice(p)==null?'Цена по запросу':'от '+number(E.minPrice(p))+' млн ₽'}</strong></button>`).join('')}</div><div class="map-canvas"><div class="map-inner">${mapArt()}<span class="map-label center" style="left:51%;top:48%">МОСКВА</span><span class="map-label" style="left:23%;top:17%">Щукино</span><span class="map-label" style="left:78%;top:80%">Рязанский</span>${currentResults.map(p=>`<button class="map-marker ${p.id===selected.id?'active':''}" style="left:${p.x}%;top:${p.y}%" data-select-map="${p.id}">${E.minPrice(p)==null?'Цена по запросу':'от '+number(E.minPrice(p))+' млн ₽'}</button>`).join('')}</div><div class="map-tools"><button data-zoom="in" aria-label="Приблизить">+</button><button data-zoom="out" aria-label="Отдалить">−</button></div><div class="map-popup" id="map-popup"></div><span class="map-disclaimer">Схема расположения · метки условные</span></div></div>`;
 const select=id=>{selected=currentResults.find(p=>p.id===id);$$('[data-select-map]').forEach(b=>b.classList.toggle('active',b.dataset.selectMap===id));const popup=$('#map-popup');popup.hidden=false;popup.innerHTML=`<button class="map-popup-close" aria-label="Закрыть карточку на карте">${icon('close')}</button><h3>${esc(selected.name)}</h3><p class="small muted">${esc(selected.address)}</p><a class="btn btn-primary btn-small" href="${detailUrl(selected,applied.purposes?.[0])}">Подробнее о БЦ</a>`;$('.map-popup-close').addEventListener('click',()=>popup.hidden=true);};
 $$('[data-select-map]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.selectMap)));let zoom=1;$$('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{zoom=Math.min(1.6,Math.max(.8,zoom+(b.dataset.zoom==='in'?.2:-.2)));$('.map-inner').style.transform=`scale(${zoom})`;}));select(selected.id);
}
function originalDetail(){
 const id=new URL(location.href).searchParams.get('id')||'noon',p=D.projects.find(p=>p.id===id);
 if(!p){shell(`<div class="empty"><h2>Бизнес-центр не найден</h2><a class="btn btn-primary" href="index.html">Вернуться в каталог</a></div>`);return;}
 activeProject=p;document.title=`${p.name} · БазисДом`;
 const finishes=finishText(p.offers),purposes=[...new Set(p.offers.map(o=>o.purpose))].join(', ');
 shell(`<div class="detail-top original-detail-top"><a class="zk-back" href="index.html">${icon('left')}Назад</a></div>
 <article class="zk-card block__big zk-card--full">
  <div class="zk-card__aside">
   <div class="zk-card__photo gallery" tabindex="0" role="button" aria-label="Открыть фотографии БЦ">
    <img id="hero-photo" src="${asset(p.images[0])}" alt="${esc(p.fullName)} — фото 1">
    <div class="gallery-controls"><button class="gallery-control" data-prev aria-label="Предыдущее фото">${icon('left')}</button><button class="gallery-control" data-next aria-label="Следующее фото">${icon('right')}</button><span class="gallery-count"><span id="photo-index">1</span> / ${p.images.length}</span><button class="gallery-control" data-expand aria-label="Увеличить фотографию">${icon('expand')}</button></div>
   </div>
   <div class="zk-card__actions">
    <button class="btn btn-primary" data-request="${p.id}">Оставить заявку</button>
    <div class="zk-card__company"><div class="zk-card__company-head"><span class="zk-card__gk">${esc(p.developer)}</span><span class="zk-kv">КВ ${esc(p.commission)}</span></div><span class="zk-card__developer">${esc(p.legal)}</span></div>
    <button class="btn__clean-medium" data-cooperation="${p.id}">${icon('document')}<span>Условия сотрудничества</span></button>
   </div>
  </div>
  <div class="zk-card__content">
   <div class="zk-card__head"><h2 class="zk-card__title">${esc(p.fullName.toUpperCase())}</h2></div>
   <dl class="zk-card__params zk-card__params--full">
    <div><dt>Срок сдачи</dt><dd>${esc(p.date)}</dd></div>
    <div><dt>Назначение</dt><dd>${esc(purposes)}</dd></div>
    <div><dt>Отделка</dt><dd>${esc(finishes)}</dd></div>
    <div><dt>Класс недвижимости</dt><dd>${esc(p.propertyClass)}</dd></div>
   </dl>
   <div class="zk-card__place"><span class="zk-card__place-icon">${icon('pin')}</span><div class="zk-card__place-text"><p class="zk-card__address">${esc(p.address)}</p><p class="zk-card__location"><span>${esc(p.area)}</span><span>${esc(p.district)}</span></p></div></div>
   <ul class="zk-card__advantages">${metroAdvantages(p)}<li class="zk-card__adv"><span class="zk-card__adv-icon">${icon('car')}</span><span class="zk-card__adv-text"><b class="zk-card__adv-time">${p.carMinutes} мин</b><span class="zk-card__adv-place">${esc(p.car)}</span></span></li></ul>
   <div class="zk-card__layouts">${p.offers.map(o=>`<div class="zk-card__layout"><span class="zk-card__layout-label">${esc(o.purpose)} · ${area(o)} м²</span><span class="zk-card__layout-price ${o.priceMin==null?'request-price':''}">${o.priceMin==null?'Цена по запросу':priceRange(o)}</span><span class="zk-card__layout-finish">${esc(o.finish)}</span></div>`).join('')}</div>
  </div>
   <div class="zk-card__desc"><h4>Описание объекта</h4><p>${esc(p.description)}</p></div>
 </article>
 <section class="zk-original-map"><h3>Расположение на карте</h3><div class="map-canvas">${mapArt()}<span class="map-marker active" style="left:52%;top:53%">${esc(p.name)}</span><span class="map-disclaimer">Схема расположения · метка условная</span></div></section>`);
 setupGallery(p);
}
function setupGallery(p){let index=0;const set=i=>{index=(i+p.images.length)%p.images.length;$('#hero-photo').src=asset(p.images[index]);$('#hero-photo').alt=`${p.fullName} — фото ${index+1}`;$('#photo-index').textContent=index+1;$('#full-image').src=asset(p.images[index]);$('#full-image').alt=`${p.fullName} — фото ${index+1}`;$('#full-count').textContent=`${index+1} / ${p.images.length}`;};
 const expand=()=>{set(index);$('#gallery-dialog').showModal();};
 $('[data-prev]').addEventListener('click',e=>{e.stopPropagation();set(index-1);});$('[data-next]').addEventListener('click',e=>{e.stopPropagation();set(index+1);});$('[data-expand]').addEventListener('click',e=>{e.stopPropagation();expand();});$('.gallery').addEventListener('click',expand);$('.gallery').addEventListener('keydown',e=>{if(e.target!==e.currentTarget)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();expand();}if(e.key==='ArrowRight')set(index+1);if(e.key==='ArrowLeft')set(index-1);});$('[data-full-prev]').addEventListener('click',()=>set(index-1));$('[data-full-next]').addEventListener('click',()=>set(index+1));$('#gallery-dialog').addEventListener('keydown',e=>{if(e.key==='ArrowRight')set(index+1);if(e.key==='ArrowLeft')set(index-1);});}
if(document.body.dataset.page==='detail')originalDetail();else catalog();
})();
