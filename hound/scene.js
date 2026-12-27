function scene(med=false){
 const el=document.querySelector('.scene'),canvas=el.querySelector('canvas'),c=canvas.getContext('2d'),pins=[...el.querySelectorAll('.pin')],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let w,h,k,A=med?0:-.68,P=.65,Z=1,last,dirty=true,seed=392;
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 let blocks=[],body=[],smoke=[];
 if(med){
 function oval(x,y,z,a,b,d){
 for(let j=-1.5;j<1.55;j+=.085)for(let i=0;i<6.28;i+=.094)
 body.push([x+a*Math.cos(j)*Math.cos(i),y+b*Math.sin(j),z+d*Math.cos(j)*Math.sin(i)])}
 oval(0,-6.7,0,1,1.32,1);oval(0,-5.4,0,.67,.85,.68);oval(0,-3.55,0,2.05,2,1.1);oval(0,-1.7,0,1.49,2,1);oval(0,-.25,0,1.64,1.15,1);
 for(let s of [-1,1]){
 oval(s*2.05,-3.22,0,.69,1.75,.7);oval(s*2.47,-.7,0,.51,1.44,.54);oval(s*2.62,1,0,.42,.84,.31);
 oval(s*.87,1.88,0,.82,2.12,.84);oval(s*.95,5.27,0,.59,1.98,.58);oval(s*.96,7.22,.4,.62,.45,1.02)}
 }else{
 function district(x,y,width,depth,ht,zone){
 for(let i=0;i<width;i++)for(let j=0;j<depth;j++){
 let a=x+i,b=y+j,edge=Math.abs(a+.65*Math.sin(b*.32)),park=a>=-1&&a<=1&&b>=-9&&b<=-2
 if(zone&&edge>4.6-Math.max(0,b-10)*.67-Math.max(0,-b-10)*.32)continue
 let hot=zone&&Math.min(Math.hypot(a+2,b-6),Math.hypot(a-2,b+6),Math.hypot(a-1,b-1))<2.6;
 blocks.push([a,b,.46,.46,.07,park?3:hot?2:1])
 if(park||rnd()<.06)continue
 let peak=zone?(1.7*Math.exp(-.12*(b-1)**2)+1.12*Math.exp(-.28*(b-11)**2)):.14
 for(let dx of [-.21,.21])for(let dy of [-.21,.21]){
 let v=.12+ht*rnd()*.39+peak*rnd()**3*1.54
 blocks.push([a+dx,b+dy,.13+rnd()*.06,.13+rnd()*.06,v,hot&&rnd()<.64?2:zone?0:4,rnd()])
 if(hot&&rnd()<.09)smoke.push([a+dx,b+dy,v])}
 }}
 district(-5,-15,11,31,1,true);district(-16,-19,8,38,.6);district(8,-19,10,39,.7)
 }
 function project(x,y,z){
 let u=Math.cos(A),v=Math.sin(A)
 return med?[w*.5+(x*u-z*v)*k,h*.5+y*k,z*u+x*v]:[w*(w>760?.48:.5)+(x*u-y*v)*k,h*.54+((x*v+y*u)*P-z*Math.sqrt(1-P*P))*k,x*v+y*u]}
 function shape(points,color){
 c.beginPath();for(let p of points)c.lineTo(p[0],p[1]);c.closePath();c.fillStyle=color;c.fill()}
 function draw(){
 dirty=false;w=el.clientWidth;h=el.clientHeight;let d=Math.min(devicePixelRatio,1.6)
 canvas.width=w*d;canvas.height=h*d;c.scale(d,d);k=Z*(med?Math.min(w/9,h/18):Math.min(w/26,h/20));
 if(med){
 for(let p of body){let [x,y,z]=project(...p);c.fillStyle=z>0?'#a2dfef66':'#6d99b52a';c.fillRect(x,y,1.3,1.3)}
 }else{
 blocks.forEach(t=>t[7]=project(t[0],t[1],0)[2]);blocks.sort((a,b)=>a[7]-b[7])
 for(let [x,y,a,b,z,m,t] of blocks){
 let [cx,cy]=project(x,y,0);if(cx<-k||cx>w+k||cy<-k||cy>h+k*(1+z))continue
 let hot=m===2,dark=m===4;
 if(mode===1&&dark)continue;
 if(mode===2&&hot){c.shadowBlur=6;c.shadowColor='#ff5610'}else c.shadowBlur=0;
 let top=[[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]].map(([u,v])=>project(u,v,z)),down=top.map(([u,v])=>[u,v+k*z*Math.sqrt(1-P*P)])
 for(let j=0;j<4;j++){let l=(j+1)%4;if(top[j][0]<top[l][0])continue
 shape([top[j],top[l],down[l],down[j]],hot?j%2?'#98362f':'#481d20':dark?'#14212b':j%2?'#3e5563':'#233541')
 if(z>.92&&k>21){c.fillStyle=hot?'#ff97678a':'#b9e8ff55';for(let n=3;n<down[j][1]-top[j][1];n+=4)c.fillRect((top[j][0]+top[l][0])/2,n+(top[j][1]+top[l][1])/2,2,1)}
 }
 shape(top,mode===2&&hot?'#fff3a2':m===3?'#132e2b':hot?z>.1?'#ee6852':'#872d28':dark?'#283946':m===1?'#334553':t>.69?'#a5b4b9':t>.34?'#8196a1':'#607783')
 }
 c.shadowBlur=0;
 if(mode===1){c.beginPath();c.setLineDash([6,5]);for(let i of [3,1,0,5,2])c.lineTo(...project(...spots[i][1]).slice(0,2));c.strokeStyle='#fff';c.lineWidth=2;c.stroke();c.setLineDash([])}
 for(let [y,x] of [[9,8],[12,8],[-6,8],[4,-9]]){
 let a=project(0,y,.3),b=project(x,y+1,.3);c.strokeStyle='#91a7b780';c.lineWidth=3;c.beginPath();c.moveTo(...a.slice(0,2));c.lineTo(...b.slice(0,2));c.stroke()}
 }
 pins.forEach((p,i)=>{let [x,y]=project(...(med?wounds:spots)[i][1]);if(!med&&w>760&&x>w-335&&y>h-276)x=w-340;
 if(!med&&w<760&&i===5)y-=28;
 p.style.left=x+'px';p.style.top=y+'px'})
 }
 function frame(t){
 if(!el.isConnected){ob.disconnect();return}
 if(dirty)draw()
 if(!med&&!reduce){
 let f=t*.0003;
 el.querySelectorAll('.mobile').forEach((e,i)=>{let [x,y]=project(i?2.5:6*Math.cos(f),i?12*Math.sin(f):10*Math.sin(f),i?.6:3);e.style.transform=`translate(${x}px,${y}px) rotate(${i?0:f}rad)`})
 }
 requestAnimationFrame(frame)}
 let ob=new ResizeObserver(()=>dirty=true);ob.observe(el)
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY]}
 canvas.onpointermove=e=>{if(!last)return;A+=(e.clientX-last[0])*.008;P=Math.max(.25,Math.min(.92,P+(e.clientY-last[1])*.004));last=[e.clientX,e.clientY];dirty=true}
 canvas.onlostpointercapture=()=>last=null
 el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{let n=+b.dataset.z;if(!n){A=med?0:-.68;P=.65;Z=1}else if(Math.abs(n)>1)A+=n*.23;else Z=Math.min(2.6,Math.max(.55,Z+n*.2));dirty=true})
 if(!med)for(let pos of smoke.slice(0,12)){let e=document.createElement('i');e.className='smoke';el.append(e);e.style.animationDelay=-rnd()*4+'s';let place=()=>{if(!el.isConnected)return;let [x,y]=project(...pos);e.style.left=x+'px';e.style.top=y+'px';requestAnimationFrame(place)};place()}
 frame(0)
}
