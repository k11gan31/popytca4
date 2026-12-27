const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),tabs={map:'Карта',profile:'Досье',story:'Хроника',cam:'Камера',med:'Медкарта',radio:'Эфир',vault:'Допуск'},num=n=>String(n).padStart(2,'0'),s=source
const spots=[
['Грифон-5',[-1,1,2.6],'Мидтаун','Маркус Вэнс • ОГ «Грифон»','profile','Открыть досье'],
['SOS',[-2,7,1.7],'Станция метро','Перехвачен сигнал гражданских.','radio/3','Принять сигнал'],
['Зевс',[2,-6,2],'Верхний Ист-Сайд','Возможная цель. Контакт не подтверждён.','vault','Сводка разведки'],
['КПП 04',[-.4,12,1.8],'Нижний Манхэттен','Проход с острова закрыт.','cam/0','Запись камеры'],
['Медпункт',[-3,-10,1.3],'Западный сектор','Обследование личного состава.','med','Осмотр бойца'],
['Эвакуация',[4,3,1.8],'Крыша госпиталя','Уходит последний видимый борт.','cam/2','Запись камеры']]
const chapters=[
['Портовый город','1980-е',1584,'b0','Вечером Маркус узнавал отца по шагам на железной лестнице. Однажды шаги стихли этажом ниже. Отец до ночи чинил соседке насос. Наутро, когда сын спросил зачем, он пожал плечами. Обещал ведь.'],
['Одна сумка','После школы',1587,'b1','Мать положила сверху чистую рубашку. На автовокзале он дважды открывал сумку, будто что-то забыл. Второй раз — чтобы дать ей поправить воротник.'],
['Двенадцать лет','Специальные подразделения',1597,'unit','На групповой фотографии у всех разная форма и одинаковый прищур. На обороте он карандашом подписал имена. Сначала хотел только фамилии, как в списке части. Потом передумал.'],
['Правый сектор','75-й полк рейнджеров',1601,'b2','В госпитале напарник спросил, сколько прошло времени. Вэнс посмотрел на часы. Стекло было целым, а секундная стрелка всё ещё дёргалась на одном месте.'],
['После хлопка','1-й SFOD-D',1604,'b3','Звук вернулся в машине. Сначала запищало в ушах, потом стало слышно, как на поворотах по полу катается чья-то фляга. Маркус поймал её ботинком.'],
['Закрытый остров','2008 / Дни 01–09',1615,'d3','На въезде стоял жёлтый автобус с открытыми дверями. Водитель всё ещё ждал разрешения проехать. Когда Вэнс вернулся через смену, автобус стоял там же, уже пустой.'],
['Три удара','Подземка',0,'c1','Он уже прошёл турникеты, когда снизу донёсся стук. Три удара. Пауза. Ещё три. Вэнс снял с пояса фонарь и стукнул об ограждение два раза. Снизу тут же ответили двумя.'],
['Чёрный Дозор','Отбор',1625,'d2','Куратор положил перед ним два листа. На первом требовалась подпись, на втором — размеры снаряжения. Вэнс перевернул второй лист в поисках списка тех, кто вышел вместе с ним. Оборот был чист.'],
['Грифон-5','День 10 / 68%',1628,'c0','Первый вызов он чуть не пропустил. Всё ещё ждал, что в наушнике произнесут фамилию. На второй откликнулся сразу.'],
['Двое','Лестница',0,'c3','На площадке сидела женщина. Второй человек стоял у стены и держал дверь плечом. Когда Маркус протянул ему руку, тот покачал головой. Стоило отпустить дверь, и обратная дорога захлопнулась бы. Вэнс подставил под неё свой рюкзак.'],
['Откройте дверь','Обрыв связи',0,'d1','Они шли медленно. Перед последней дверью Маркус поднял ладонь и прислушался. За сталью работал генератор. Значит, там ещё оставались люди. Он нажал на передачу. Через несколько секунд диспетчер снова вызвал пятого. Ответа на сохранившейся дорожке нет.']]
const wounds=[['Голова',[0,-6.7,1],'Следы контузии и лёгкой баротравмы.'],['Плечо',[2,-4,.6],'Мелкие осколочные рубцы.'],['Нога',[-1,4,.6],'Зажившие переломы и ушибы. Подвижность сохранена.']]
const channels=[['Центр',11],['КПП',12],['Авиация',13],['Гражданские',16,17,18],['Грифон',8,9,10],['Разведка',14],['Последний вызов',15]]
const camNames=['Периметр','Подземка','Санитарный борт','Лестничная клетка']
let seen=[],sector=0,mode=0,look=3,view=0,wound=0,bg=new Audio('../radio.mp3'),clip=new Audio(),on=false,ac
try{seen=JSON.parse(localStorage.hound||'[]')}catch{}
bg.loop=true;bg.volume=.09
function beep(){if(!on)return;ac??=new AudioContext();let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=890;g.gain.setValueAtTime(.025,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.09);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.1)}
function audioSwitch(){on=!on;$('#audio').textContent=on?'◖ Фон вкл':'◌ Фон выкл';if(on){beep();bg.play().catch(()=>{})}else{bg.pause();clip.pause()}}
on=true;audioSwitch();$('#audio').onclick=audioSwitch
function play(i){clip.pause();clip.onpause=null;document.querySelectorAll('.live').forEach(e=>e.classList.remove('live'));clip=new Audio('v'+i+'.mp3');clip.ontimeupdate=()=>{if($('#time'))$('#time').value=clip.currentTime};clip.onplay=()=>{bg.volume=.018;document.querySelectorAll('[data-v]').forEach(e=>e.classList.toggle('live',+e.dataset.v===i));main.classList.add('playing')};clip.onpause=()=>{bg.volume=.09;main.classList.remove('playing');document.querySelectorAll('.live').forEach(e=>e.classList.remove('live'))};clip.play().catch(()=>{})}
function startSound(){skip();if(!on)audioSwitch();play(11)}
function skip(){$('#boot')?.remove()}
setTimeout(skip,2100)
const btn=(label,action,active=false)=>`<button class="${active?'active':''}" onclick="${action}">${label}</button>`,link=(href,label,cls='')=>`<a class="${cls}" href="#${href}">${label}</a>`,
voice=i=>`<button class="voice" data-v="${i}" onclick="this.classList.contains('live')?clip.pause():play(${i})"><small>▶ &nbsp; ${i<11?'Грифон-5':i<16?'Диспетчер':i===16?'Мужчина':'Выжившая'} &nbsp; / &nbsp; 00:06</small>«${lines[i]}»</button>`,
img=(id,alt='')=>`<img src="${id}.webp?v=5" alt="${alt}">`,
title=(sub,t)=>`<small>${sub}</small><h1>${t}</h1>`,
list=(a,l)=>Array.from({length:l},(_,j)=>`<section><small>${s[a+4*j]}</small>${s[a+4*j+1]}</section>`).join(''),
menu=(items,selected,href)=>`<aside>${items.map((t,i)=>link(href+'/'+i,`<em>${num(i+1)}</em> ${t}`,selected===i?'active':'')).join('')}</aside>`
function stage(med=false){return `<div class="scene ${med?'scan':'mode'+mode}"><canvas></canvas>${med?'':'<span class="mobile"><svg width="35" height="27" viewBox="0 0 35 27" fill="#e1ebef"><path d="M1 12l7-3h10l6 3 9-6-1 6 2 3H23l-4 3H7zM2 6h24v1H2zM13 6h2v5h-2zM5 20h17v1H5z"/></svg></span><span class="mobile">◆</span>'}${(med?wounds:spots).map(([name],i)=>`<button class="pin ${i===(med?wound:sector)?'sel':''}" onclick="${med?'wound':'sector'}=${i};${med?'medical()':'selectSector()'}">${name}</button>`).join('')}<div class="zoom">${(med?[[-2,'↶'],[2,'↷']]:[[1,'+'],[-1,'−']]).concat([[0,'◎']]).map(([n,l])=>`<button aria-label="${n?l:'Сброс'}" data-z="${n}">${l}</button>`).join('')}</div></div>`}
function selectSector(){let [tag,,place,note,url,cta]=spots[sector];document.querySelectorAll('.pin').forEach((p,i)=>p.classList.toggle('sel',i===sector));$('#intel').innerHTML=`<small>${tag} &nbsp; / &nbsp; ${num(sector+1)}</small><h2>${place}</h2><p>${note}</p>${link(url,cta+' &nbsp; ↗','cta')}`}
function atlas(){main.innerHTML=stage()+`<div class="location">${title('Карантинная зона &nbsp; / &nbsp; Нью-Йорк','Манхэттен')}<div class="stats"><div><small>День</small>10</div><div><small>Заражено</small><b>68%</b></div></div><div class="gauge"></div></div>
<div id="modes">${['Обзор','Тактика','Тепловизор'].map((x,i)=>btn(x,'mode='+i+';atlas()',i===mode)).join('')}</div>
<div id="intel"></div><a class="id" href="#profile">${img('d0','Маркус Вэнс')}<div><small>ОГ Грифон &nbsp; / &nbsp; 05</small>Маркус Вэнс</div>↗</a><small class="hint">↔ Вращайте карту &nbsp; / &nbsp; выберите метку</small>`;selectSector();scene()}
function profile(){
 let nodes=Object.values(GEAR_NODES),node=nodes[view-4],weapon=view===10
 main.innerHTML=`<div class="wrap">${title('Личное дело &nbsp; / &nbsp; Грифон-5','Маркус Вэнс')}<div class="row">${['Рейнджеры','Дельта','Чёрный Дозор','В противогазе'].map((t,i)=>btn(t,'look='+i+';view=0;profile()',look===i&&view===0)).join('')}${btn('Шлем крупно','look=3;view=4;profile()',view===4)}</div>
 <div class="split ${view===4?'helmetView':''} ${weapon?'armory':''}">${weapon?model():`<div class="portrait"><div class="frame">${img(view>0&&view<4?'d'+(view-1):'p'+look,'Материалы досье')}${look===3&&(node||!view)?nodes.map((n,i)=>`<button class="${view===i+4?'active':''}" aria-label="${n.title}" style="left:${[76,28,68,34,63,37][i]}%;top:${[11,15,24,35,50,72][i]}%" onclick="view=${i+4};profile()">${num(i+1)}</button>`).join(''):''}</div></div>`}
 <article><div class="row">${['Обзор','Лицо','Жетоны','Нашивка','Оснащение','M4A1 · 3D'].map((n,i)=>btn(n,'view='+(i===5?10:i)+';if(view===4)look=3;profile();if(view===10)document.querySelector(\' .viewer\').scrollIntoView({block:\'center\'})',view===(i===5?10:i))).join('')}</div>
 ${node?`${view===4?`<button class="helmetZoom" aria-label="Увеличить фото шлема FAST" onclick="document.getElementById('helmetZoom-detail').showModal()">${img('helmet','Маркус в шлеме и противогазе')}<span>⛶ &nbsp; Шлем FAST</span></button><dialog id="helmetZoom-detail" onclick="this.close()">${img('helmet','Шлем FAST и противогаз Маркуса')}<button autofocus>Закрыть ×</button></dialog>`:''}<small>${node.code} / ${node.status}</small><h2>${node.title}</h2><p>${node.desc}</p>${node.specs.map(t=>`<section>${t}</section>`).join('')}<div class="row">${nodes.map((n,i)=>btn(num(i+1),'view='+(i+4)+';profile()',view===i+4)).join('')}</div>`:weapon?`<h2>${WEAPON_DATA.title}</h2>${WEAPON_DATA.caliber}<details><summary>Исходное фото</summary><img src="../weapon.jpg" alt="M4A1 с M203"></details>${Object.values(WEAPON_DATA.parts).map(x=>'<p>'+x+'</p>').join('')}`:view?['',s[1677]+' '+s[1689],'Вэнс, Маркус • Грифон-5 • O(I) Rh+','Оперативная группа «Грифон». Позывной в эфире — Грифон-5.'][view]:`<p>${s[1365]}</p>${list(1370,6)}<p>${s[1396]}</p>`}
 ${weapon?'':btn('Оружейная · 3D','view=10;profile();scrollTo(0,0)')} ${link('story','К хронике →','cta')}</article></div></div>`;if(weapon)inspect3D($('.viewer'),false)}
function story(i){
 if(!seen.includes(i)){seen.push(i);try{localStorage.hound=JSON.stringify(seen)}catch{}}
 let [t,d,k,p,n]=chapters[i];main.innerHTML=`<div class="wrap archive">${menu(chapters.map(a=>a[0]),i,'story')}<article>${title(num(i+1)+' / 11 &nbsp; · &nbsp; '+d,t)}${img(p,t)}${k?'<p>'+s[k]+'</p>':''}<small>Художественная реконструкция</small><p>${n}</p>${voice(i)}<div class="row">${i?link('story/'+(i-1),'← Назад'):''}${link(i===10?'vault':'story/'+(i+1),i===10?'К материалам →':'Следующая глава →','cta')}</div></article></div>`}
function cam(i){let v=[12,17,13,9][i];main.innerHTML=`<div class="wrap">${title('Грифон-5 / реконструкция по кадрам','Нагрудная камера')}${menu(camNames,i,'cam')}<div class="footage">${img('c'+i,camNames[i])}<small>● CAM 05 &nbsp; / &nbsp; ГРИФОН-5</small><progress id="time" max="6" value="0"></progress></div>${voice(v)}</div>`}
function medical(){main.innerHTML=`<div class="wrap">${title('День 10 / Грифон-5 / O(I) Rh+','Медкарта')}<div class="split">${model(true)}<article><small>Схема травм · расположение условное</small><div class="row">${wounds.map(([t],i)=>btn(t,'injury('+i+')')).join('')}</div><svg class="ecg" viewBox="0 0 400 55"><path d="M0 30h50l6-6 6 6h14l6 11 6-37 8 46 5-20h10q10-20 20 0h114l6-6 6 6h14l6 11 6-37 8 46 5-20h10q10-20 20 0h110" stroke="currentColor" fill="none"/></svg>${list(1672,8)}<h2>${s[1650]}</h2><p>${s[1652]}</p><p>${s[1655]}</p><small>${s[1658]}</small><p>${[1660,1661,1662].map(k=>s[k]).join(' ')}</p></article></div></div>`;inspect3D($('.viewer'),true);injury(wound)}
function radio(i){let [t,...ids]=channels[i];main.innerHTML=`<div class="wrap archive">${menu(channels.map(x=>x[0]),i,'radio')}<article>${title('Канал '+num(i+1)+' / перехват • реконструкция',t)}<div class="wave">${Array.from({length:100},(_,j)=>`<i style="height:${10+Math.random()*80}%;animation-delay:-${j*.12}s"></i>`).join('')}</div>${ids.map(voice).join('')}</article></div>`}
function vault(){main.innerHTML=`<div class="wrap">${title('Архив HOUND / Грифон-5','Особый допуск')}<p>Открыто глав · ${seen.length} / 11</p>${[[1,'Куратор',s[1396]],[5,'Цель «Зевс»',s[1625]+voice(14)],[11,'Последняя передача','Реконструкция • Статус Маркуса неизвестен. Сведений о судьбе двоих гражданских нет.'+voice(10)+voice(15)]].map(([n,t,info])=>`<section><h2>${t}</h2>${seen.length>=n?info:'Закрыто · откройте ещё глав — '+(n-seen.length)}</section>`).join('')}${link('story/'+Math.max(0,chapters.findIndex((_,i)=>!seen.includes(i))),'К хронике →','cta')}</div>`}
function route(){
 clip.pause();beep();let [key,id]=location.hash.slice(1).split('/');if(!Object.hasOwn(tabs,key))key='map'
 nav.innerHTML=Object.entries(tabs).map(([k,t])=>link(k,t,k===key?'active':'')).join('')
 nav.querySelector('.active').scrollIntoView({inline:'nearest',block:'nearest'})
 if(key==='profile'){view=id==='weapon'?10:['helmet','nvg'].includes(id)?4:0;if(view===4)look=3}main.className=key;let i=Number(id)||0;if(!Number.isInteger(i)||i<0||i>=({cam:4,story:11,radio:7}[key]||1))i=0
 ;({map:atlas,profile,story,cam,radio,med:medical,vault})[key](i)
 $('#feed').textContent=seen.length===11?'Грифон-5  /  Связь потеряна':'Директива  /  Перехват цели «Зевс»';$('#count').textContent='Хроника  '+num(seen.length)+' / 11';scrollTo(0,0)
}
onhashchange=route;route()
