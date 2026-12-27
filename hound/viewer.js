// Display meshes in arbitrary scene units. Local, dependency-free software renderer.
function inspect3D(el,med){
const cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),pi=Math.PI,TAU=pi*2,C=Math.cos,S=Math.sin
let yaw=med?-.15:-.22,pitch=med?0:.13,zoom=1,shift=[0,0],layer=med?1:0,group=0,faces=[],dirty=false
function tri(a,b,c,color){faces.push([a,b,c,color,group])}
function quad(a,b,c,d,color){tri(a,b,c,color);tri(c,d,a,color)}
function ring(rows,n,color){let last
 for(let row of rows){let cur=Array.from({length:n},(_,i)=>row(TAU*i/n))
 if(last)for(let i=0;i<n;i++){let j=(i+1)%n;quad(last[i],last[j],cur[j],cur[i],color)}
 last=cur}}
function ball(x,y,z,a,b,d,col,n=14,tilt=0){
 ring(Array.from({length:n+1},(_,i)=>{let t=pi*(i/n-.5);return u=>[x+a*C(u)*C(t)+tilt*S(t),y+b*S(t),z+d*S(u)*C(t)]}),n*2,col)}
function bar(A,B,r,col,R=r,n=12){
 const unit=v=>{let d=Math.hypot(...v)||1;return v.map(x=>x/d)},cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
 let axis=unit(B.map((x,i)=>x-A[i])),u=unit(cross(axis,Math.abs(axis[2])>.96?[0,1,0]:[0,0,1])),v=cross(axis,u)
 ring([[A,0],[A,r],[B,R],[B,0]].map(([p,w])=>t=>p.map((x,i)=>x+w*(C(t)*u[i]+S(t)*v[i]))),n,col)}
function path(points,r,color,n=9){points.slice(1).forEach((p,i)=>bar(points[i],p,r,color,r,n))}
function slab(poly,z,d,col){
 let side=s=>poly.map(([x,y])=>[x,y,z+s*d/2]),a=side(-1),b=side(1)
 for(let i=0;i<a.length;i++){let j=(i+1)%a.length;quad(a[i],a[j],b[j],b[i],col);if(i>0&&j){tri(a[0],a[i],a[j],col);tri(b[0],b[j],b[i],col)}}}
function box(x,y,z,w,h,d,col){slab([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],z,d,col)}
function gun(){
 const iron=0x585b62,black=0x292e36,grip=0x393a41,edge=0x86848a,light=0xb3a89b
 const tube=(x,X,y,r,col,z=0)=>bar([x,y,z],[X,y,z],r,col,r,24)
 group=1
 tube(-49,-17,-4,2.1,iron);tube(-50,-29,-4,2.75,grip)
 slab([[-50,-4],[-32,-4],[-34,1],[-47,10],[-49,10]],0,4.5,grip)
 slab([[-50,-6],[-48,-6],[-46,10],[-48,11]],0,5.5,black)
 for(let i=0;i<7;i++)box(-49+i*2.9,-4,0,.35,2,5.55,black)
 for(let j=0;j<10;j++)box(-50+j*.13,-5+j*1.5,0,.38,.36,5.65,iron)
 slab([[-17,-1],[-11,1],[-12,5],[-17,15],[-23,13]],0,4.3,grip)
 for(let j=0;j<10;j++)box(-20+j*.54,12-j,0,3.6,.22,4.4,black)
 path([[-14,1,0],[-13,6,0],[-6,6,0],[-5,1,0]],.37,iron);path([[-11,0,0],[-11,3,0],[-10,4,0]],.42,black)
 box(-19,-6,0,23,8,5.2,iron);tube(-20,5,-5,2.75,iron)
 box(-7,-1,0,10,6,5.6,iron)
 for(let s of [-1,1]){
 box(-7,-5.9,s*2.8,9,2.5,.32,black);box(-6.6,-5.6,s*3,7.8,1.95,.2,edge)
 box(-7,-3.6,s*3,9,.5,.8,grip)
 for(let x of [-17,-13,-8,-5,1])bar([x,0,s*2.5],[x,0,s*3],.48,black)
 box(-3,1,s*2.7,3,.45,.3,light)}
 group=2
 slab([[-6,4],[2,4],[3,11],[5,18],[-3,20],[-5,13]],0,4.6,iron)
 for(let i=0;i<4;i++)for(let s of [-1,1])path([[-5+i*1.7,5,s*2.3],[-4+i*1.7,12,s*2.3],[-2+i*1.7,19-i*.39,s*2.3]],.19,grip)
 box(-7,4,0,10,.8,5,black)
 group=3
 tube(4,47,-4,1.48,iron);tube(45,50,-4,1.87,grip)
 for(let i of [29,35,44,46,49])tube(i,i+.55,-4,2,edge)
 for(let i=0;i<8;i++)tube(47,49,-4+1.8*S(i*pi/4),.25,black,1.8*C(i*pi/4))
 tube(50,50.04,-4,1.25,0x101219)
 tube(4,25,-4,3.23,black);box(5,-6,0,20,3,6.7,grip)
 for(let i=0;i<10;i++){box(5+i*2,-4.6,0,1.2,1.6,7.35,iron)
 for(let s of [-1,1])bar([6+i*2,-5.7,s*3.3],[6+i*2,-5.7,s*3.44],.61,0x15171b)}
 for(let i=0;i<39;i++)box(-18+i*1.1,-8,0,.8,.9,3.7,iron)
 path([[25,-5,0],[29,-12,0],[31,-12,0],[31,-4,0]],.59,iron)
 box(29,-13,0,2,.9,2,black);box(15,-12,0,9,3,3,grip);box(15,-17,0,.7,7,1,iron)
 group=4
 box(-8,-10,0,9,2.5,4,black);tube(-10,6,-12,2.42,grip)
 for(let i of [-10,-8,-3,0,4,5])tube(i,i+.68,-12,2.83,iron)
 tube(6,6.1,-12,2.08,0x623c38);tube(-10.1,-10,-12,2,0x285370)
 bar([-5,-13,0],[-5,-15.5,0],1.6,black);bar([-5,-12,0],[-5,-12,4],1.7,iron)
 box(-18,-10,0,6,2.2,3,grip)
 group=5
 box(5,-2,0,32,2,4.6,iron);tube(5,48,3,2.95,black)
 slab([[3,-2],[12,0],[12,6],[7,6],[3,3]],0,5.7,grip)
 for(let i=0;i<16;i++)tube(13+i*1.24,13.66+i*1.24,3,3.36,grip)
 tube(47,48,3,3.1,iron);tube(48,48.05,3,2.55,0x090b10)
 path([[3,4,0],[4,8,0],[9,8,0],[10,5,0]],.42,iron);bar([6,4,0],[7,6.6,0],.4,black)
}
function human(){
 const bone=0xbce7f4,blue=0x679bb9,m=0x438698,f=0x62bbce
 group=1
 ball(0,-7.16,0,.71,.8,.81,bone)
 ball(0,-6.81,.38,.61,.47,.48,bone)
 for(let s of [-1,1]){
 ball(.285*s,-6.94,.793,.217,.19,.108,0x112a39,10)
 ball(.45*s,-6.65,.64,.18,.14,.16,bone,9)
 path([[s*.51,-6.68,.25],[s*.48,-6.23,.46],[s*.25,-6.12,.72],[0,-6.12,.76]],.116,bone)
 for(let j=0;j<5;j++)bar([s*j*.079,-6.45,.83-j*.026],[s*j*.079,-6.23,.83-j*.026],.04,bone)
 }
 ball(0,-6.61,.87,.1,.15,.07,0x103042,8)
 for(let i=0;i<24;i++){let y=-6.3+i*.258;ball(0,y,-.34+.2*S(y*1.46),.18+i*.006,.15,.21,bone,7)}
 bar([0,-5.11,.72],[0,-3.28,.82],.19,bone,.106)
 for(let s of [-1,1]){
 for(let i=0;i<12;i++){
 let y=-5.1+i*.222,r=.86+.61*S(i*.24),pts=[]
 for(let j=0;j<=17;j++){let t=j/17*(3.1-Math.max(i-6,0)*.25);pts.push([s*r*S(t),y+.31*S(t*.84)+i*.031,-.69*C(t)+.08])}
 path(pts,.063,bone,7)}
 path([[0,-5.12,.67],[s*.85,-5.32,.52],[s*1.63,-5.25,0]],.107,bone)
 slab([[s*.43,-5],[s*1.67,-5.25],[s*1.05,-3.7]],-.66,.145,blue)
 ball(s*.81,-.64,-.14,.69,.72,.35,bone,12,s*-.22)
 path([[s*1.21,-.84,0],[s*.79,.33,.2],[0,.06,.45],[s*.8,-.74,.28]],.165,bone)
 function limb(a,b,r){bar(a,b,r,bone,r*.87);for(let p of [a,b])ball(...p,r*1.45,r*1.31,r*1.42,bone,8)}
 const p=(x,y,z=0)=>[x*s,y,z]
 limb(p(1.75,-5.06),p(2.16,-2.06,-.14),.21)
 for(let j of [-1,1])limb(p(2.18+j*.12,-1.98,-.14),p(2.57+j*.13,.46,.31),.114)
 ball(...p(2.62,.76,.34),.25,.42,.16,bone,8)
 for(let i=0;i<5;i++){let x=2.39+i*.114,d=(i-2)*.05;path([p(x,.8,.34),p(x+d,1.28,.43),p(x+2*d,1.76-Math.abs(d)*3,.53)],.047,bone)}
 limb(p(.91,-.06),p(.82,3.54,.23),.258)
 ball(...p(.82,3.54,.53),.25,.28,.125,bone,8)
 limb(p(.82,3.93,.14),p(.92,7.1),.206);limb(p(1.16,3.94,.08),p(1.13,7.04),.097)
 ball(...p(.94,7.36,.2),.32,.29,.52,bone,9)
 for(let i=0;i<5;i++)path([p(.94,7.26),p(.68+.134*i,7.54,1.1-i*.083),p(.66+.15*i,7.54,1.43-i*.1)],.074,bone)
 }
 group=2
 ball(0,-7,0,.79,1.02,.91,m);ball(0,-6.95,.88,.135,.21,.16,f,9)
 bar([0,-6.5,0],[0,-5.1,0],.49,m,.63)
 ball(0,-3.87,0,1.64,1.69,1,m);ball(0,-1.88,0,1.22,1.75,.76,m);ball(0,-.6,0,1.45,1.04,.84,m)
 for(let s of [-1,1]){
 function muscle(x,y,z,a,b,d,t=0,col=f){ball(x*s,y,z,a,b,d,col,12,t*s)}
 muscle(.87,-5.16,0,1,.45,.71,.46,m)
 muscle(.81,-4.43,.78,.79,.63,.35,-.1);muscle(.83,-3.76,-.66,.79,1.46,.4,-.34)
 for(let i=0;i<4;i++)muscle(.35,-3.5+i*.59,.94-i*.054,.36,.35,.22)
 muscle(1.07,-2.33,.18,.4,1.15,.55,-.19,m)
 muscle(1.79,-4.72,0,.61,.82,.69,.12)
 muscle(2.01,-3.45,.18,.45,1.21,.43,.16);muscle(2.01,-3.5,-.29,.45,1.37,.44,.21,m)
 muscle(2.18,-2.1,-.05,.34,.46,.38,.08,m)
 muscle(2.52,.36,.28,.22,.41,.23,.06,m)
 muscle(.94,7.05,.07,.27,.41,.3,0,m)
 muscle(.92,4.36,.14,.39,.7,.38,.05,m)
 muscle(2.34,-.86,.09,.39,1.32,.42,.22)
 muscle(2.65,.81,.35,.33,.57,.23,.06,m)
 for(let i=0;i<5;i++)muscle(2.38+i*.145,1.32,.43,.08,.57-Math.abs(i-2)*.09,.12,(i-2)*.052)
 muscle(.78,.02,-.44,.7,.89,.56,0,m)
 muscle(.88,1.51,0,.7,2.03,.76,-.09,m);muscle(.9,1.59,.51,.48,1.69,.4,-.12)
 muscle(1.25,1.55,.16,.35,1.67,.58,-.21)
 muscle(.82,3.56,.2,.44,.53,.5);muscle(.94,5.13,-.2,.49,1.45,.52,.05)
 muscle(.91,5.5,.12,.36,1.74,.32,.05,m);muscle(.97,7.39,.49,.46,.38,1)
 }}
if(med)human();else gun()

// Rasterize triangles into a depth buffer. Cache geometry between frames.
let vertices=[],indices=new Map(),tris=[]
function vertex(v){if(!indices.has(v)){indices.set(v,vertices.length);vertices.push(v)}return indices.get(v)}
for(let [a,b,c,col,g] of faces){
 let [x,y,z]=b.map((t,i)=>t-a[i]),[X,Y,Z]=c.map((t,i)=>t-a[i])
 let n=[y*Z-z*Y,z*X-x*Z,x*Y-y*X],l=Math.hypot(...n);if(l<1e-7)continue
 tris.push([vertex(a),vertex(b),vertex(c),col,g,...n.map(t=>t/l)])}
faces=null;indices.clear()
const coords=vertices.map(()=>[0,0,0]);let pixels,depth,pointer,focus=[0,0,0]
function paint(){
 dirty=false
 let W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return
 let d=Math.min(pointer?1:1.7,1000/Math.max(W,H)),w=Math.round(W*d),h=Math.round(H*d)
 if(cv.width!==w||cv.height!==h||!pixels){cv.width=w;cv.height=h;pixels=ctx.createImageData(w,h);depth=new Float32Array(w*h)}
 let data=new Uint32Array(pixels.data.buffer);data.fill(0);depth.fill(-Infinity)
 let k=zoom*(med?Math.min(w/8,h/17.8):Math.min(w/109,h/50)),a=C(yaw),b=S(yaw),u=C(pitch),v=S(pitch)
 function project(p,o){let x=p[0]-focus[0],y=p[1]-focus[1],z=p[2]-focus[2],t=b*x+a*z
 o[0]=w*.5+(a*x-b*z)*k;o[1]=h*.5+(u*y-v*t)*k;o[2]=v*y+u*t;return o}
 for(let i=0;i<vertices.length;i++)project(vertices[i],coords[i])
 for(let f of tris){
 let g=f[4];if(med&&g!==layer)continue
 let A=coords[f[0]],B=coords[f[1]],D=coords[f[2]],x=A[0],y=A[1],dx=B[0]-x,dy=B[1]-y,ex=D[0]-x,ey=D[1]-y,det=dx*ey-dy*ex
 if(Math.abs(det)<.012)continue
 let x0=Math.max(0,Math.ceil(Math.min(x,B[0],D[0]))),x1=Math.min(w-1,Math.max(x,B[0],D[0])),y0=Math.max(0,Math.ceil(Math.min(y,B[1],D[1]))),y1=Math.min(h-1,Math.max(y,B[1],D[1]))
 if(x0>x1||y0>y1)continue
 let nx=a*f[5]-b*f[7],t=b*f[5]+a*f[7],ny=u*f[6]-v*t,nz=v*f[6]+u*t,sign=Math.sign(nz)
 let diff=Math.max(0,sign*(.28*nx-.74*ny+.59*nz)),rim=1-Math.abs(nz)
 let light=.43+.74*diff,shine=med?rim*89:rim*40+65*Math.pow(Math.abs(.15*nx-.4*ny+.903*nz),18)
 let col=f[3];if(!med&&layer===g)col=0xf58463
 let R=Math.min(255,(col>>16)*light+shine*.75),G=Math.min(255,((col>>8)&255)*light+shine),L=Math.min(255,(col&255)*light+shine*1.12)
 let rgb=(L<<16)|(G<<8)|R
 for(let j=y0;j<=y1;j++){
 let f1=((x0-x)*ey-(j-y)*ex)/det,f2=(dx*(j-y)-dy*(x0-x))/det
 let rgba=rgb|((med?(j%4===0?155:236):255)<<24)
 for(let i=x0,pos=j*w+x0;i<=x1;i++,pos++,f1+=ey/det,f2-=dy/det){
 if(f1<-.0001||f2<-.0001||f1+f2>1.0001)continue
 let z=A[2]+f1*(B[2]-A[2])+f2*(D[2]-A[2]);if(z>depth[pos]){depth[pos]=z;data[pos]=rgba}
 }}}
 ctx.putImageData(pixels,0,0)
 el.querySelectorAll('.spot').forEach((pin,i)=>{let [x,y]=project([[0,-7,.8],[1.8,-4.7,.4],[-.9,3.6,.5]][i],[]);pin.style.left=(x/w*100+(i===0?13:0))+'%';pin.style.top=y/h*100+'%'})
}
function draw(){if(!dirty){dirty=true;requestAnimationFrame(paint)}}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pointer=[e.clientX,e.clientY]}
cv.onpointermove=e=>{if(pointer){yaw+=(e.clientX-pointer[0])*.011;pitch=Math.min(1.55,Math.max(-1.55,pitch-(e.clientY-pointer[1])*.009));pointer=[e.clientX,e.clientY];draw()}}
cv.onlostpointercapture=()=>{pointer=null;draw()}
el.querySelectorAll('[data-op]').forEach(btn=>btn.onclick=()=>{
 let op=btn.dataset.op
 if(op==='reset'){yaw=med?-.15:-.22;pitch=med?0:.13;zoom=1;focus=[0,0,0];if(!med)layer=0}
 else if(op==='flip')yaw+=pi
 else if(op==='wide')el.classList.toggle('expanded')
 else zoom=Math.max(.65,Math.min(4,zoom*Number(op)))
 draw()})
el.querySelectorAll('[data-layer]').forEach(btn=>btn.onclick=()=>{
 layer=Number(btn.dataset.layer)
 if(!med){focus=[[0,0,0],[-25,0,0],[-1,10,0],[18,-4,0],[-2,-12,0],[25,3,0]][layer];zoom=[1,1.55,2.2,1.65,2.6,1.8][layer];yaw=-.15;pitch=.12}
 draw()})
el.onclick=()=>el.querySelectorAll('[data-layer]').forEach(b=>b.classList.toggle('active',+b.dataset.layer===layer))
el.onclick()
let ro=new ResizeObserver(draw);ro.observe(cv)
function dispose(){if(!el.isConnected){ro.disconnect();document.removeEventListener('keydown',esc);observer.disconnect()}}
function esc(e){if(e.key==='Escape')el.classList.remove('expanded')}
document.addEventListener('keydown',esc);let observer=new MutationObserver(dispose);observer.observe(main,{childList:true,subtree:true});draw()
}
function model(med=false){
 let names=med?['Скелет','Мышцы']:['Всё','Корпус','Магазин','Цевьё','Оптика','М203']
 return `<div class="viewer ${med?'anatomy':''}"><div class="tools">${names.map((name,i)=>`<button data-layer="${med?i+1:i}">${name}</button>`).join('')}</div><div class="viewport"><canvas aria-label="${med?'Голограмма':'Модель M4A1'}"></canvas>${med?wounds.map(([name],i)=>`<button class="spot" aria-label="${name}" title="${name}" onclick="injury(${i})"></button>`).join(''):''}</div><small>Потяни, чтобы повернуть</small><div class="tools">${[['flip','Разворот'],['.8','−'],['1.25','+'],['reset','Сброс'],['wide','⛶']].map(([op,t])=>`<button data-op="${op}" title="${op==='wide'?'На весь экран / свернуть':t}">${t}</button>`).join('')}</div>${med?'<div id="injury"></div>':''}</div>`}
function injury(i){
 wound=i;$('#injury').innerHTML=`<b>${wounds[i][0]}</b> · ${wounds[i][2]}`
 document.querySelectorAll('.spot').forEach((e,j)=>e.classList.toggle('active',i===j))
}
