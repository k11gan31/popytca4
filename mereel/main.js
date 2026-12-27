const $=q=>document.querySelector(q),main=$('main'),num=n=>String(n).padStart(2,'0'),pages={home:'Начало',bio:'Хроника',map:'Карта',profile:'Досье',gear:'Арсенал',forge:'Кузница',log:'Журнал'}
let state={read:[],last:0,stage:0},sound=false,ac,visor=false
try{Object.assign(state,JSON.parse(localStorage.fettV1||'{}'))}catch{}
function save(){try{localStorage.fettV1=JSON.stringify(state)}catch{}$('#progress').textContent='Прочитано · '+num(state.read.length)+' / 08'}
function beep(){if(!sound||!window.AudioContext)return;ac??=new AudioContext();let osc=ac.createOscillator(),g=ac.createGain();osc.frequency.value=680;osc.frequency.exponentialRampToValueAtTime(280,ac.currentTime+.16);g.gain.setValueAtTime(.045,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.19);osc.connect(g).connect(ac.destination);osc.start();osc.stop(ac.currentTime+.2)}
$('#sound').onclick=()=>{sound=!sound;$('#sound').classList.toggle('on',sound);$('#sound').textContent=sound?'◖ Вкл':'◖ Звук';beep()}
const go=(route,t,cl='cta')=>`<a class="${cl}" href="#${route}">${t}</a>`,image=(p,a)=>`<img class="illustration" src="${p}.webp" alt="${a}">`,label=t=>`<div class="eyebrow">${t}</div>`,wrap=t=>`<div class="wrap">${t}</div>`,esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;')
const gear=['WESTAR-35 · пара','Наручи','WESTAR-11','Виброкатана','Вибронож','NT-242c','Контрснайпинг','Реакция','Работа в команде','Физическая подготовка','Лидерские качества','Маскировка','Пилотирование и инженерия','Фехтование','Следопыт']
const worlds=[
['Конкордия','Родина','Варден привёз сюда пятилетнего найдёныша. Здесь Мерил получил имя, первый клык и право носить броню клана.',1,'#97c8de'],
['Нар Шаддаа','Нижние уровни','Первое задание на слежку за курьером. Позже именно здесь Гарн научил Фетта читать людей.',2,'#c08264'],
['Перекрёсток','Станция · Арена','Капитан Вейл собирался устроить публичную казнь. Мерил пришёл на арену за Кадом.',3,'#d48d54'],
['Карлос','Ледяные вершины','Целый сезон рядом с Браланом Скалолазом. В горах самым трудным оказалось научиться ждать.',5,'#c6def4'],
['Альдераан','Королевский дворец','В архиве Фетта этот контракт проходит под названием «Исчезновение сенатора».',5,'#699cb8'],
['Джоллис','Мандалорское поселение','После рейда Вейла на беззащитное поселение Мерил решил, что время мести пришло.',6,'#b39b75'],
['X-77','Астероид · Склеп дроидов','Слух о древнем шагоходе привёл сюда корвет «Молот».',6,'#918c88'],
['Гармония-7','Станция · Сканеры','Запись о выходе «Молота» осталась в памяти станции. Обратного рейса в журнале нет.',7,'#a2cdcb']]
const links=[['Варден Фетт','Приёмный отец и наставник','Под завалами он услышал стук. Спустя годы тому самому мальчику он доверил оружие и честь клана.',0],['Кад','Брат по клану · инженер','После арены Кад потерял глаз и оставил передовую. Теперь он бережёт брата из мастерской.',4],['Бралан Скалолаз','Наставник','В горах Карлоса учил терпению, которое измеряется сутками на льду.',5],['Гарн «Стальной Шёпот»','Информатор','Бывший разведчик. На Нар Шаддаа научил Мерила ценить сведения дороже бескара.',5],['Торн Вейл','Капитан «Молота»','Человек, назначивший казнь Када. Фетт запомнил его имя задолго до последнего рейса корвета.',6]]
function list(names,key,i){return `<aside>${names.map((t,j)=>go(key+'/'+j,`<em>${key==='bio'&&state.read.includes(j)?'✓':num(j+1)}</em>${t}`,i===j?'on':'')).join('')}</aside>`}
function home(){main.innerHTML=`<section class="hero"><div>${label(visor?'Визор · сканирование':'Конкордский Призрак')}<h1>МЕРИЛ<br>ФЕТТ</h1><p>${visor?'Личность подтверждена. Клан Фетт. В архиве восемь записей и шесть предметов снаряжения.':'В пять лет его нашли под обломками дома. Спустя годы его имя узнали на арене «Перекрёстка».'}</p><div class="row">${go('bio/'+state.last,(state.last||state.read.length?'Продолжить':'Читать хронику')+' &nbsp; →')}${go('map','Карта пути ↗','cta ghost')}</div><button onclick="visor=!visor;document.body.classList.toggle('visor',visor);home();beep()">⌖ &nbsp; ${visor?'Снять шлем':'Включить визор'}</button></div><div class="seq">MF &nbsp; / &nbsp; 028<br>${go('profile','Личное дело ↗','')}</div></section>`}
function bio(i){
 state.last=i;save();let [t,p]=chapters[i]
 main.innerHTML=wrap(`<div class="columns">${list(chapters.map(c=>c[0]),'bio',i)}<article class="prose">${label('Запись '+num(i+1)+' / 08')}<h1>${t}</h1>${image('s'+i,t)}<button id="speech" onclick="readAloud(${i})">▷ &nbsp; Слушать главу</button>${p.map(x=>'<p>'+esc(x)+'</p>').join('')}<div class="toolbar">${go(i?'bio/'+(i-1):'home','← Назад','')}<button class="cta" onclick="done(${i})">${i===7?'Завершить · к жетону':'Прочитано · дальше'} →</button></div></article></div>`)}
function done(i){if(!state.read.includes(i))state.read.push(i);state.last=Math.min(i+1,7);save();location.hash=i<7?'bio/'+(i+1):'forge/2'}
let playId=0
function stop(){playId++;if(window.speechSynthesis?.speaking)window.speechSynthesis.cancel()}
function readAloud(i){
 let b=$('#speech');if(!window.speechSynthesis){b.textContent='Синтез речи недоступен';return}
 if(b.classList.contains('on')){stop();b.textContent='▷ Слушать главу';b.classList.remove('on');return}
 stop();let token=playId,queue=chapters[i][1].join(' ').replaceAll('Mereel','Мерил').replaceAll('Fett','Фетт').match(/.{1,165}(?:[.!?] | |$)/g)
 b.classList.add('on');b.textContent='■ Остановить чтение'
 function say(){if(token!==playId)return;if(!queue.length){b.textContent='▷ Слушать главу';b.classList.remove('on');return}
 let u=new SpeechSynthesisUtterance(queue.shift());u.lang='ru-RU';u.rate=.96;u.onend=say;u.onerror=()=>{if(token===playId){b.textContent='Нет голоса · повторить';b.classList.remove('on')}};speechSynthesis.speak(u)}say()}
function profile(i){main.innerHTML=wrap(`<div class="columns half"><div><div class="frame">${image('home'+(i?0:1),'Мерил Фетт')}<small class="tag">MF / ${i?'02':'01'}</small></div><div class="row">${go('profile/'+(i?0:1),i?'Надеть шлем':'Снять шлем')}${go('gear','Снаряжение','cta ghost')}</div></div><article>${label('Конкордия · 28 лет')}<h1>Мерил Фетт</h1><h3>Конкордский Призрак</h3>${traits.map(t=>'<p>'+esc(t)+'</p>').join('')}<h2>Связи</h2>${links.map(([n,k,d,c])=>`<details><summary>${n}</summary><small>${k}</small><p>${d}</p>${go('bio/'+c,'Глава '+num(c+1)+' ↗','')}</details>`).join('')}</article></div>`)}
function arm(i){main.innerHTML=wrap(`${label('Личный архив / '+(i<6?'снаряжение':'подготовка'))}<h1>Арсенал и навыки</h1><div class="tabs">${go('gear/0','Снаряжение · 06',i<6?'cta':'cta ghost')}${go('gear/6','Навыки · 09',i>=6?'cta':'cta ghost')}</div><div class="columns">${i<6?list(gear.slice(0,6),'gear',i):list(gear,'gear',i).replace(/<a [^>]*href="#gear\/[0-5]">.*?<\/a>/g,'')}<article>${image('gear'+i,gear[i])}<h2>${gear[i]}</h2><p>${esc(items[i])}</p><div class="toolbar">${go('gear/'+((i+14)%15),'← Назад','')}${go('gear/'+((i+1)%15),'Далее →')}</div></article></div>`)}
function forge(i){
 let cards=[['Клык ши’во’шока','Первый трофей. Мерил принёс его старейшинам вместе с куском бескара на четвёртый рассвет.',1],['Первая броня','В бескаре павших осталось место для клыка. Когда сомкнулся шлем, мир за визором стал другим.',2],['Жетон Вейла','Мерил принёс его с мостика «Молота». Место жетона — рядом с инженерным знаком на броне Када.',7]], [t,d,n]=cards[i],completed=state.stage>i
 main.innerHTML=wrap(`${label('Кузница клана / '+num(i+1))}<h1>Память металла</h1><div class="columns half"><div class="smith ${completed?'':'cold'}">${image(i===0?'s1':i===1&&completed?'home1':i===2&&completed?'s7':'s2',t)}${i===0?'<svg class="fang" viewBox="0 0 260 300"><defs><linearGradient id="ivory"><stop stop-color="#826545"/><stop offset=".38" stop-color="#fff8da"/><stop offset=".82" stop-color="#c3aa83"/><stop offset="1" stop-color="#705339"/></linearGradient></defs><path fill="url(#ivory)" d="M65 45 Q116 19 153 52 C180 143 154 226 53 277 Q116 169 65 45"/><path fill="none" stroke="#916529" stroke-width="9" d="M74 75Q120 56 158 81M78 87Q120 69 159 93"/><path stroke="#926e49" fill="none" d="M112 98L126 131 120 137 126 170 M85 225Q110 191 100 134"/></svg>':''}</div><article><div class="tabs">${cards.map(([name],j)=>go('forge/'+j,num(j+1),j===i?'cta':'cta ghost')).join('')}</div><h2>${t}</h2><p>${d}</p><meter value="${state.stage}" max="3"></meter><div class="row">${completed?(i===2?'<p>Кад узнал жетон. Обоим хватило одного взгляда.</p>':go('forge/'+(i+1),'Дальше →')):i>state.stage?go('forge/'+state.stage,'Вернуться к этапу '+num(state.stage+1)):`<button class="cta" onclick="strike(this,${i})">${['Принять клык','Выковать броню','Вплавить жетон'][i]}</button>`}${go('bio/'+n,'Глава '+num(n+1)+' ↗','')}</div>${completed&&i===2?go('log','Журнал охоты →'):''}</article></div>`)}
function strike(b,i){b.disabled=true;beep();state.stage=i+1;save();$('.smith').className='smith heat';setTimeout(()=>{if(b.isConnected)forge(i)},650)}
function journal(){main.innerHTML=wrap(`${label('Записи Фетта')}<h1>Журнал охоты</h1><div class="columns half"><div>${image('s6','Корвет «Молот»')}</div><article>${[['Ледяной пост','Наблюдение · Кель-Дрома',2],['Выход на арену','Спасение Када · личное дело',3],['Фантом','Дроид-разведчик · Коготь Адского Пламени',5],['Исчезновение сенатора','Контракт · Альдераан',5],['Ледяной суд','Долг чести · корвет «Молот»',6]].map(([a,b,i])=>go('bio/'+i,`<div class="toolbar"><div><small>${b}</small><h3>${a}</h3></div>↗</div>`,'')).join('')}<div class="toolbar"><small>${state.read.length===8?'Продолжение следует':'Закрыто · осталось глав '+(8-state.read.length)}</small><h2>Путь к титулу Царя Охотников</h2>${state.read.length<8?go('bio/'+chapters.findIndex((_,i)=>!state.read.includes(i)),'К непрочитанной главе'):go('forge/2','К финалу')}</div></article></div>`)}

function atlas(i){
 let [name,type,txt,ch,color]=worlds[i]
 main.innerHTML=wrap(`${label('Маршрут Фетта · схема')}<div class="trail">${worlds.map(([n],j)=>go('map/'+j,'<b>'+num(j+1)+'</b>'+n,j===i?'on':'')).join('')}</div><div class="columns"><div class="orbit"><canvas aria-label="Карта маршрута"></canvas><small>${[2,6,7].includes(i)?'Архивный кадр':'Потяни, чтобы повернуть'} · ${num(i+1)} / 08</small></div><article><small>${type}</small><h1>${name}</h1><p>${txt}</p>${go('bio/'+ch,'К главе '+num(ch+1)+' ↗')}<div class="tabs">${worlds.map((w,j)=>go('map/'+j,w[0],j===i?'cta':'cta ghost')).join('')}</div></article></div>`)
 const cv=$('canvas'),c=cv.getContext('2d');cv.width=cv.height=760;cv.style.width=cv.style.height='min(100%, 510px)';cv.style.aspectRatio='1';cv.style.height='auto'
 let seed=i+9,r=()=> (seed=seed*16807%2147483647)/2147483647
 function bg(){c.clearRect(0,0,760,760);seed=i+9;for(let j=0;j<580;j++){c.fillStyle='rgba(220,239,255,'+r()+')';c.fillRect(r()*760,r()*760,r()*2.5,2)}
 for(let d of [313,339,352]){c.beginPath();c.strokeStyle='#c2e2ff45';c.setLineDash(d===339?[2,9]:[]);c.arc(380,370,d,0,7);c.stroke()}
 let glow=c.createRadialGradient(380,370,240,380,370,362);glow.addColorStop(0,color+'85');glow.addColorStop(1,color+'00');c.fillStyle=glow;c.fillRect(0,0,760,760)}
 bg()
 if([2,6,7].includes(i)){
 const im=new Image();im.onload=()=>{c.beginPath();c.arc(380,370,284,0,7);c.clip();c.drawImage(im,380-284*im.width/im.height,86,568*im.width/im.height,568)};im.src='s'+(i===2?3:i===6?6:5)+'.webp';cv.style.cursor='default';return}
 let noise=Float32Array.from({length:65536},r),tex=new Uint8ClampedArray(1024*512*3)
 function sample(x,y,n){let a=x*n,b=y*n,l=Math.floor(a),m=Math.floor(b),u=a-l,v=b-m;u*=u*(3-2*u);v*=v*(3-2*v)
 function get(t,z){return noise[(t%n+z*263)&65535]}
 return (1-v)*((1-u)*get(l,m)+u*get(l+1,m))+v*((1-u)*get(l,m+1)+u*get(l+1,m+1))}
 const tint=[1,3,5].map(j=>parseInt(color.substr(j,2),16))
 for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
 let u=x/1024,v=y/512,f=0,cloud=0
 for(let n=4,a=.44;n<=512;n*=2,a*=.58){f+=a*sample(u,v,n);cloud+=a*sample(u,v+.3+.04*Math.sin(17*u+f*6),n)}
 let snow=Math.max(0,Math.min(1,(Math.abs(v-.5)+f*.16-.43)*15)),land=f>.51,t=land?.72+(f-.5)*1.35:.24+f*.6
 for(let l=0;l<3;l++)tex[(y*1024+x)*3+l]=(tint[l]*t*(land?1:[.37,.62,.91][l])+Math.max(0,cloud-.54)*382)*(1-snow)+snow*230}
 let R=282,im=c.createImageData(564,564),coords=[]
 for(let y=0;y<564;y++)for(let x=0;x<564;x++){
 let X=(x-R)/R,Y=(y-R)/R,z=Math.sqrt(1-X*X-Y*Y);if(!z)continue
 let light=Math.max(.04,.16-.72*X-.54*Y+.38*z)
 coords.push((y*564+x)*4,512+Math.atan2(X,z)*163,Math.floor(256+Math.asin(Y)*162.9)*1024,light,(1-z)**4*light)}
 let angle=0
 function draw(){for(let j=0;j<coords.length;j+=5){let k=coords[j],p=(coords[j+2]+((coords[j+1]+angle)&1023))*3
 for(let l=0;l<3;l++)im.data[k+l]=tex[p+l]*coords[j+3]+tint[l]*coords[j+4];im.data[k+3]=255}
 let temp=document.createElement('canvas');temp.width=temp.height=564;temp.getContext('2d').putImageData(im,0,0);bg();c.drawImage(temp,98,88)}
 draw();let prev,frame;cv.onpointerdown=e=>{prev=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(prev==null)return;angle+=(prev-e.clientX)*1.6;prev=e.clientX;if(!frame)frame=requestAnimationFrame(()=>{draw();frame=null})};cv.onlostpointercapture=()=>prev=null}
function route(){
 stop();beep();let [key,n]=location.hash.slice(1).split('/');if(!Object.hasOwn(pages,key))key='home'
 let i=+n||0;if(i<0||!Number.isInteger(i)||i>=({profile:2,gear:15,forge:3,map:8,bio:8}[key]||1))i=0
 $('nav').innerHTML=Object.entries(pages).map(([k,t])=>go(k,t,key===k?'on':'')).join('')
 $('nav .on').scrollIntoView({inline:'nearest',block:'nearest'})
 main.className=key;document.body.classList.toggle('visor',key==='home'&&visor);
 ({home,bio,map:atlas,profile,gear:arm,forge,journal,log:journal})[key](i)
 $('aside .on')?.scrollIntoView({inline:'nearest',block:'nearest'});save();scrollTo(0,0)
}
onhashchange=route;route()
