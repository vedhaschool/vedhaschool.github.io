/* The class map, the Friday Star Show with its weekly surprises, and the launch event */
const STAGE=(()=>{
const {T,V,mesh,glow,ss,mix,cl}=W3,PI=Math.PI,sin=Math.sin,cos=Math.cos,R=Math.random,$$=(q,e=document)=>e.querySelector(q);
const RCOL=[0xFFC22E,0x3A9BFF,0xFF5FA2,0x3FD07A,0xA466FF,0xFF5D3B,0x22C7C7,0xFF9A3D,0x8FA2FF,0xE0527F,0x9BD040,0xD9DCEB],hex=c=>'#'+c.toString(16).padStart(6,'0');
const SK={meteor:'Star rain',alien:'Zibbo the alien',race:'Comet race',month:'Captain of the Month',treas:'Treasure rock',dance:'Moon dance',whale:'Star whale'};
const PLAN=FRI.PLAN;
let D=null,sp=null;const drop=()=>sp&&W3.free(sp.s);/* D: page data, sp: the space scene */
const uOf=s=>{const q=[0,...D.PL.map(p=>p[1])];for(let i=0;i<6;i++)if(s<=q[i+1])return(i+(s-q[i])/(q[i+1]-q[i]))/6;return 1};
/* ================= the space scene ================= */
function space(n){const s=new T.Scene(),cam=new T.PerspectiveCamera(28,2,.1,1200),o={n,s,cam};
 const P=(n?[[-1.7,-9.6,0],[1.8,-7,.3],[-1.8,-3.9,-.2],[1.7,-.7,-.3],[-1.6,2.6,.2],[1.8,5.9,-.2],[-1.1,9,0]]:[[-10.4,-2.2,0],[-7.1,1.35,-.8],[-3.9,-1.5,.5],[-.3,1.45,-.6],[3.6,-1.3,.5],[7,1.6,-.6],[10.1,-.5,0]]).map(a=>V(...a));
 o.P=P;o.cv=new T.CatmullRomCurve3(P,false,'centripetal');s.add(new T.HemisphereLight(0xBFC8FF,0x4A2A88,.62));const d=new T.DirectionalLight(0xFFF0DA,1.65);d.position.set(-7,8,11);s.add(d);const pl=new T.PointLight(0xFFA640,1.4,9);pl.position.copy(P[6]).add(V(-1,0,2));s.add(pl);o.dl=d;
 o.sky=W3.sky();o.sky.visible=false;s.add(o.sky);o.pn=P.map((p,i)=>{const g=W3.planet(i);g.position.copy(p);s.add(g);return g});
 /* road of light */const N=n?150:210,g=new T.BufferGeometry(),pp=new Float32Array(N*3),u=new Float32Array(N);for(let i=0;i<N;i++){o.cv.getPoint(i/(N-1)).toArray(pp,i*3);u[i]=i/(N-1)}g.setAttribute('position',new T.BufferAttribute(pp,3));g.setAttribute('u',new T.BufferAttribute(u,1));
 o.road=new T.Points(g,new T.ShaderMaterial({uniforms:{t:{value:0},k:{value:400},f:{value:.5}},vertexShader:'attribute float u;varying float a;uniform float t,k,f;void main(){float w=fract(u*9.-t*.35);float b=pow(1.-w,5.);a=mix(.34,.8,step(u,f))*(.6+b*1.5);vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=(.075+.10*b)*k/-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);float s=smoothstep(.5,.15,d);gl_FragColor=vec4(mix(vec3(.75,.8,1.),vec3(1.,.86,.5),clamp(a-.4,0.,1.))*s*a,s*a);}',blending:T.AdditiveBlending,transparent:true,depthWrite:false}));o.road.frustumCulled=false;s.add(o.road);
 o.rk=RCOL.map((c,i)=>{const r=W3.rocket(c);r.visible=false;r.u=0;r.off=V();r.to=V();r.sc=n?.8:.86;s.add(r);return r});
 o.st=new T.Group();o.st.position.set(0,200,0);s.add(o.st);o.sl=new T.PointLight(0xffffff,0,40);o.sl.position.set(4,207,12);s.add(o.sl);
 o.pass=[W3.comet(0x5FD0FF),W3.ufo(),W3.astro()];o.pass[1].scale.setScalar(.42);o.pass[2].scale.setScalar(.6);o.pass.forEach(p=>{p.visible=false;s.add(p)});o.pt=5;o.pi=0;return o}
const OBS=()=>sp.P.map((p,i)=>({x:p.x,y:p.y-sp.pn[i].r-(sp.n?1.3:.95),w:sp.n?1.6:2.5,h:sp.n?1.7:1.65}));
function relax(ks,val=k=>k.st){/* keeps the rockets away from each other and from the planet names */const Q=ks.map((k,i)=>{const p=sp.cv.getPoint(uOf(val(k)));return{x:p.x+(i%2?.25:-.25),y:p.y+(i%2?-.9:.95),o:p}}),D0=sp.n?1.8:2.45,ob=OBS(),bx=sp.n?3.1:11.2,by=sp.n?10.4:3.35;
 for(let t=0;t<120;t++){for(let a=0;a<Q.length;a++)for(let b=a+1;b<Q.length;b++){const A=Q[a],B=Q[b],dx=B.x-A.x,dy=(B.y-A.y)*.9,d=Math.hypot(dx,dy)||.1;if(d<D0){const f=(D0-d)/2/d;A.x-=dx*f;B.x+=dx*f;A.y-=dy*f;B.y+=dy*f}}
  for(const q of Q){ob.forEach((c,i)=>{const dx=q.x-c.x||.01,dy=q.y-c.y,ax=c.w-Math.abs(dx),ay=c.h-Math.abs(dy);if(ax>0&&ay>0){if(ax<ay)q.x+=Math.sign(dx)*ax*.5;else q.y+=(dy<0?-1:1)*ay*.5}const p=sp.P[i],ex=q.x-p.x,ey=q.y-p.y,e=Math.hypot(ex,ey)||.1,m=sp.pn[i].r*(i==4?1.75:1)+.62;if(e<m){q.x+=ex/e*(m-e)*.5;q.y+=ey/e*(m-e)*.5}});q.x=cl(q.x,-bx,bx);q.y=cl(q.y,-by,by)}}return Q.map(q=>V(q.x-q.o.x,q.y-q.o.y,1.5))}
function aim(r,t,i){const p=sp.cv.getPoint(cl(r.u,.0001,.9999)),q=sp.cv.getTangent(cl(r.u,.01,.99));r.position.copy(p).add(r.off);r.position.y+=sin(t*1.7+i*1.9)*.07;r.rotation.set(0,sin(t*.8+i)*.35,-Math.atan2(q.x,Math.max(q.y,-.25)+.35)*.72+sin(t*1.3+i)*.05,'ZYX');r.scale.setScalar(r.sc);r.tick(t,i)}
function home(c,z=1){const f=Math.tan(c.fov*PI/360),W=sp.n?6.9:23.6,H=sp.n?22.2:8.6;return Math.max(H/2/f,W/2/(f*c.aspect))*z}
function tickSpace(dt,t){sp.pn.forEach((g,i)=>{g.sp.children[0].rotation.y+=dt*(g.star?.7:[.1,.12,.16,.22,.2,.17][i]);if(g.star)g.position.y=sp.P[6].y+sin(t)*.08});sp.road.material.uniforms.t.value=t;const k=W3.stat();sp.road.material.uniforms.k.value=k.Hd*k.pr/(2*Math.tan(sp.cam.fov*PI/360));if(sp.sky.visible)sp.sky.position.copy(sp.cam.position)}
function passer(dt,t){sp.pt-=dt;const o=sp.pass[sp.pi%3];if(sp.pt<0&&!o.visible){o.visible=true;o.t=0;o.d=sp.pi%2?-1:1;o.y=(R()-.5)*(sp.n?14:5)}if(o.visible){o.t+=dt;const L=sp.n?6:15,D1=[5,11,15][sp.pi%3],k=o.t/D1;o.position.set(o.d*mix(-L,L,k),o.y+sin(o.t*1.4)*.4,-4);if(sp.pi%3==0){for(let i=0;i<3;i++)W3.spark(o.position,V(-o.d*(1+R()),(R()-.5)*.5,0),i?0x5FD0FF:0xffffff,.3,.9)}if(sp.pi%3==1){o.rotation.z=sin(o.t*2)*.15;o.li.forEach((b,i)=>b.material.color.setHex((o.t*6+i|0)%3?0x7A5A10:0xFFE07A))}if(sp.pi%3==2){o.rotation.set(o.t*.3,o.t*.4,o.t*.5);o.L[1].rotation.z=2.2+sin(o.t*6)*.4}if(k>=1){o.visible=false;sp.pi++;sp.pt=9+R()*8}}}
/* ================= class map on the page ================= */
let bd=null;
function board(el,data,o={}){D=data;const n=el.clientWidth/el.clientHeight<.95;if(!sp||sp.n!=n||!sp.board){drop();sp=space(n);sp.board=1}sp.sky.visible=false;sp.st.visible=false;sp.road.visible=true;sp.pn.forEach(g=>g.visible=true);const T5=D.top,all=D.kids;
 sp.rk.forEach(r=>{r.visible=false;r.pw=.65;r.sc=n?.8:.86});const of=relax(T5);T5.forEach((k,i)=>{const r=sp.rk[all.indexOf(k)%12],u=uOf(k.st);r.visible=true;const f=o.from&&o.from.get(k);r.u=f!=null?uOf(f):u;r.u0=r.u;r.u1=u;r.off.copy(of[i]);r.k=k});sp.road.material.uniforms.f.value=T5.length?uOf(T5[0].st):0;
 sp.cam.fov=28;let q0=0;W3.mount(el,sp.s,sp.cam,(dt,t)=>{q0+=dt;const e0=ss(0,1,(q0-.7)/3.4);T5.forEach(k=>{const r=sp.rk[all.indexOf(k)%12];r.u=mix(r.u0,r.u1,e0)});tickSpace(dt,t);passer(dt,t);const d=home(sp.cam);sp.cam.position.set(sin(t*.17)*(n?.35:1.1),sin(t*.23)*.4-.15,d);sp.cam.lookAt(0,-.15,0);T5.forEach((k,i)=>aim(sp.rk[all.indexOf(k)%12],t,i))});
 sp.P.forEach((p,i)=>{const c=i?D.PL[i-1]:null;W3.tag(i?`<b>${FILM.esc(c[0])} <s>${c[1]}★</s></b><i>${FILM.esc(D.RANK[i])}</i>`:`<b>Earth</b><i>${FILM.esc(D.RANK[0])}</i>`,'pn',()=>V(p.x,p.y-sp.pn[i].r-(i==4?.4:.1),p.z));if(i&&D.cnt[i-1])W3.tag(D.cnt[i-1]+' here','ct',()=>V(p.x,p.y+.25,p.z+1))});
 T5.forEach(k=>{const r=sp.rk[all.indexOf(k)%12];const t=W3.tag(T5.indexOf(k)+1,'nb',()=>V(r.position.x,r.position.y+r.sc*.86,r.position.z),{up:1});t.el.style.background=hex(RCOL[all.indexOf(k)%12])})}
/* ================= full screen frame ================= */
let ov=null,TM=[],seq=null,rig,tickers=[],mode='';
const at=(s,f)=>{const j={s,f};TM.push(j);return j};
function runT(dt){for(const j of TM.slice()){j.s-=dt;if(j.s<=0){TM.splice(TM.indexOf(j),1);j.f()}}}
function open(cls){close(1);ov=document.createElement('div');ov.id='sw';ov.className=cls;ov.innerHTML='<div class="cn"></div><div class="tx"></div><div class="br"></div><button class="x" data-a="shut" aria-label="Close">✕</button>';document.body.append(ov);document.documentElement.style.overflow='hidden';return ov}
function close(q){FILM.end();FRI.end();TM=[];seq=null;tickers=[];mode='';if(ov){ov.remove();ov=null;document.documentElement.style.overflow='';if(!q)A2.stopAll()}}
const bigT=(s,c='')=>{let i=0;return`<h1 class="bt ${c}" aria-label="${s}">${s.split(' ').map(w=>`<em>${[...w].map(l=>`<span style="animation-delay:${(i++*.045).toFixed(2)}s">${l}</span>`).join('')}</em>`).join(' ')}</h1>`};
const tx=(h,c='')=>{const e=$$('.tx',ov);e.className='tx '+c;e.innerHTML=h};
function btn(label,f,wait=0){const b=$$('.br',ov);b.innerHTML='';const go=()=>{if(!ov)return;b.innerHTML=`<button class="nx" data-a="next">${label}</button>`;seq=()=>{A2.play('tap');b.innerHTML='';seq=null;f()}};wait?at(wait,go):go()}
const next=()=>FRI.now?FRI.next():seq&&seq();
const cur={p:V(),l:V()};function shot(p,l,k=2.2,cut){rig={p:typeof p=='function'?p:()=>p,l:typeof l=='function'?l:()=>l,k};if(cut){cur.p.copy(rig.p(W3.t));cur.l.copy(rig.l(W3.t))}}
let shake=0;function rigT(dt,t){const e=1-Math.exp(-rig.k*dt);cur.p.lerp(rig.p(t),e);cur.l.lerp(rig.l(t),e);sp.cam.position.copy(cur.p);if(shake>0){shake=Math.max(0,shake-dt*1.4);sp.cam.position.add(V((R()-.5)*shake*.3,(R()-.5)*shake*.3,0))}sp.cam.lookAt(cur.l)}
const S0=V(0,200,0),SV=(x,y,z)=>V(x,200+y,z);
function clearStage(){while(sp.st.children.length)sp.st.remove(sp.st.children[0]);tickers=[]}
const put=(o,x=0,y=0,z=0,k=1)=>{o.position.set(x,y,z);o.scale.setScalar(k);sp.st.add(o);return o};
const wp=o=>o.getWorldPosition(V());
const onStage=(d=11)=>{const n=W3.narrow;sp.st.visible=true;sp.sl.intensity=.9;shot(t=>SV(sin(t*.3)*.7,.5+sin(t*.23)*.25,n?d*1.62:d),n?SV(0,-1.3,0):SV(0,-.35,0),3,1)};
let fw=0;function fireworks(n,c,w=5,h=2.5){for(let i=0;i<n;i++)at(i*.42+R()*.2,()=>{const p=V(c.x+(R()-.5)*w*2,c.y+(R()-.2)*h*2,c.z-2-R()*3);W3.burst(p,120,5.5,.26);A2.play('fire',{g:.35+R()*.2,r:.85+R()*.4,p:cl((p.x-c.x)/w,-1,1)*.7})})}
/* ================= Friday Star Show: the film is in friday.js ================= */
function show(data,week){D=data;open('sh');mode='show';A2.bgm(null,0,.3);FRI.run({ov,D,A2,font:W3.font,week,done:()=>{A2.done();D.finish&&D.finish()}})}
function celebrate(data,l,ks){D=data;open('sh');mode='show';FRI.run({ov,D,A2,font:W3.font,week:1,only:[l,ks],done:()=>A2.done()})}
/* ================= launch event: the film is in cine.js and film.js ================= */
function launch(data){D=data;open('la');mode='launch';A2.bgm(null,0,.3);FILM.run({ov,D,A2,W3,font:W3.font,done:()=>A2.done()})}
return{board,show,launch,celebrate,close,next,fire:()=>FILM.go(),SK,PLAN,get mode(){return mode},get open(){return!!ov},RCOL,hex}})();
