// La pila de cuadernos del inicio y su física
import {$,DIAS,enApp} from './base.js';
import {M} from './ideas.js';
import {count,hoyK,hoyP,libre} from './estado.js';
import {cubierta} from './tapas.js';
import {quieto} from './cuaderno.js';
import {entrar} from './inicio.js';

// qué trae cada categoría, en el orden de TOP; los ejemplos salen de las fichas
export const SOBRE=['Una pava abollada, una llave antigua.','Un cartero perseguido, una abuela en moto.','Un pantano, un kiosco a las 4 am.','Un carpincho, un gato en una caja.','Ejercicios de perspectiva, luz o textura.','Monstruos y objetos malditos, con historia.','Lo que quieras, sin consigna.'];

export function inicia(){
$('libs').innerHTML=M.map((m,k)=>`<button data-k="${k}"><i class="tapa" style="--c:${m.c}">${cubierta(k,'l'+k)}</i><span class="barra" aria-hidden="true"></span><span class="es"></span></button>`).join('');
// la pila del inicio, con física: gravedad, fricción, choques y equilibrio. 1 unidad = 1 mm de un A6. Clic abre ese cuaderno
{const P=$('pila'),H=$('hero'),A0=-38*Math.PI/180,FI=56*Math.PI/180,ca=Math.cos(A0),sa=Math.sin(A0),cf=Math.cos(FI),sf=Math.sin(FI),T=9.5,W=105,L=148,RAD=Math.PI/180,G=2600,NL=$('pnom'),DX=[0,1.6,-1.8,1,-1.2,2,-1.6,.6,-.8,1.6,-1,0],DR=[0,-2.4,1.8,-1.2,2.6,-1.6,1,-2.6,2,-1,1.4,-1.8];
const a0=hoyK(),base=()=>Array.from({length:12},(_,n)=>{const j=11-n;return{k:(a0+j)%12,x:DX[j],y:-DX[(j+5)%12],z:n*T,r:DR[j]}}),nace=o=>({vx:0,vy:0,vz:0,w:0,ix:0,iy:0,...o});let B=base().map(nace),suelto=false;
try{const g=JSON.parse(localStorage.getItem('doce-pila')||'null');if(Array.isArray(g)&&g.length===12&&new Set(g.map(o=>o.k)).size===12&&g.every(o=>M[o.k]&&[o.x,o.y,o.r].every(Number.isFinite))){B=g.map((o,n)=>nace({k:o.k,x:o.x,y:o.y,r:o.r,z:Number.isFinite(o.z)?o.z:n*T}));suelto=true}}catch(e){}
P.innerHTML=B.map(o=>`<div class="lib" data-k="${o.k}" style="--c:${M[o.k].c}"><span class="lomo">${M[o.k].n}</span><span class="canto"></span><span class="canto c-arr"></span><span class="canto c-der"></span><i class="tapa" style="--c:${M[o.k].c}">${cubierta(o.k,'pila'+o.k)}</i></div>`).join('');$('suelo').innerHTML='<i></i>'.repeat(12);B.forEach((o,i)=>{o.el=P.children[i];o.so=$('suelo').children[i]});
const u=()=>P.offsetWidth/W,abs=Math.abs,cl=(v,a,b)=>a>b?(a+b)/2:Math.min(b,Math.max(a,v));
// de la mesa inclinada a la pantalla y vuelta
const aP=(x,y,z)=>[x*ca-y*sa,(x*sa+y*ca)*cf-z*sf],aM=(sx,sy,z)=>{const q=(sy+z*sf)/cf;return[sx*ca+q*sa,-sx*sa+q*ca]};
let caja0=null;const mide=()=>{const m=$('mesa3').getBoundingClientRect(),h=H.getBoundingClientRect(),k=u();caja0={k,cx:m.left+m.width/2,cy:m.top+m.height/2+47*k,x0:(70*k-m.left-m.width/2)/k,x1:(innerWidth-70*k-m.left-m.width/2)/k,y0:(h.top+58*k-m.top-m.height/2-47*k)/k,y1:(h.bottom-56*k-m.top-m.height/2-47*k)/k}};
// choque entre dos rectángulos girados: por dónde se tocan y cuánto se pisan
const ejes=o=>{const c=Math.cos(o.r*RAD),s=Math.sin(o.r*RAD);return[[c,s],[-s,c]]};
const pisa=(a,b)=>{const ea=ejes(a),eb=ejes(b),dx=b.x-a.x,dy=b.y-a.y;let m=1e9,n=null;if(dx*dx+dy*dy>33000)return null;for(const e of[...ea,...eb]){const p=abs(e[0]*ea[0][0]+e[1]*ea[0][1])*W/2+abs(e[0]*ea[1][0]+e[1]*ea[1][1])*L/2+abs(e[0]*eb[0][0]+e[1]*eb[0][1])*W/2+abs(e[0]*eb[1][0]+e[1]*eb[1][1])*L/2,d=dx*e[0]+dy*e[1],o=p-abs(d);if(o<=0)return null;if(o<m){m=o;n=d<0?[-e[0],-e[1]]:e}}return{m,n}};
const local=(o,x,y)=>{const e=ejes(o),dx=x-o.x,dy=y-o.y;return[dx*e[0][0]+dy*e[0][1],dx*e[1][0]+dy*e[1][1]]};
let g=null,af=0,ult=0,resto=0,ida=null,cae=false,t0=0;
// quién tapa a quién: el de más arriba; a la misma altura, el que está más cerca de quien mira
const delante=(a,b)=>{if(b.z>=a.z+T-4)return 1;if(a.z>=b.z+T-4)return-1;const dx=b.x-a.x,dy=b.y-a.y;if(dx*dx+dy*dy>4e4)return 0;const ea=ejes(a),eb=ejes(b);let m=-1e9,v=0;for(const e of[...ea,...eb]){const p=abs(e[0]*ea[0][0]+e[1]*ea[0][1])*W/2+abs(e[0]*ea[1][0]+e[1]*ea[1][1])*L/2+abs(e[0]*eb[0][0]+e[1]*eb[0][1])*W/2+abs(e[0]*eb[1][0]+e[1]*eb[1][1])*L/2,d=dx*e[0]+dy*e[1],h=abs(d)-p,q=(e[0]*sa+e[1]*ca)*Math.sign(d);if(h>m&&abs(q)>.02){m=h;v=q}}return v>0?1:-1};
const orden=()=>{const R=[...B].sort((a,b)=>a.z-b.z||(a.x*sa+a.y*ca)-(b.x*sa+b.y*ca)),M2=new Map(R.map(a=>[a,new Set]));for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){const d=delante(R[i],R[j]);if(d>0)M2.get(R[j]).add(R[i]);else if(d<0)M2.get(R[i]).add(R[j])}for(let n=1;R.length;n++){let i=R.findIndex(o=>!M2.get(o).size);if(i<0)i=0;const o=R.splice(i,1)[0];if(o.zi!==n)o.el.style.zIndex=o.zi=n;for(const r of R)M2.get(r).delete(o)}};
const pinta=()=>{orden();const V=`translateY(${(47*caja0.k).toFixed(2)}px) rotateX(56deg) rotateZ(-38deg) `;for(const o of B){const s=o.el.style;s.transform=V+`translate3d(${(o.x*caja0.k).toFixed(2)}px,${(o.y*caja0.k).toFixed(2)}px,${(o.z*caja0.k).toFixed(2)}px) rotateZ(${o.r.toFixed(2)}deg)`+(abs(o.ix)+abs(o.iy)>.05?` rotateX(${o.ix.toFixed(2)}deg) rotateY(${o.iy.toFixed(2)}deg)`:'');const p=o.apoyo===0,a=p?Math.max(0,1-o.z/70):0;const h=o.so.style;h.opacity=a.toFixed(2);h.transform=`translate(${(o.x*caja0.k).toFixed(2)}px,${(o.y*caja0.k).toFixed(2)}px) rotate(${o.r.toFixed(2)}deg)`}};
let t9=0;function paso1(dt){t9=g&&g.va||cae?0:t9+dt;if(!t9)for(const o of B)o.salto=o.trab=0;B.sort((a,b)=>a.z-b.z);
  for(const o of B){const tengo=g&&g.va&&g.o===o,z0=o.z;
    // quién lo sostiene
    let ap=0,sost=[];for(const b of B){if(b===o||b.z>o.z)continue;const c=pisa(b,o);if(!c||c.m<(g&&g.va&&g.o===b?.3:o.sop?.has(b)?.6:o.salto?1:3))continue;if(b.z+T<=z0+4){if(b.z+T>ap+.6){ap=b.z+T;sost=[b]}else if(b.z+T>ap-.6)sost.push(b)}}
    o.apoyo=ap;
    // cuánto hace que está quieto: si quedó trabado contra otro, deja de empujar
    const cambio=sost.some(b=>!o.sop?.has(b)||abs(b.vx)+abs(b.vy)>12)||o.sop&&o.sop.size!==sost.length;o.sop=new Set(sost);o.q=(o.q||0)+dt;if(cambio||!o.an||Math.hypot(o.x-o.an[0],o.y-o.an[1])>1.5||abs(z0-o.an[2])>3||abs(o.r-o.an[3])>1.5){o.an=[o.x,o.y,z0,o.r];o.q=0}
    if(tengo){const arriba=B.some(b=>b!==o&&b.z>o.z+1&&b.z-o.z-T<4&&pisa(o,b)),[tx,ty]=aM(g.sx,g.sy,o.z+T),e=ejes(o),px=e[0][0]*g.gx+e[1][0]*g.gy,py=e[0][1]*g.gx+e[1][1]*g.gy,ex=tx-o.x-px,ey=ty-o.y-py;
      // el dedo tira del punto agarrado: si es una esquina, el cuaderno gira
      const vm=arriba?1500:3200,vx=cl(ex*24,-vm,vm),vy=cl(ey*24,-vm,vm);o.vx+=(vx-o.vx)*Math.min(1,dt*38);o.vy+=(vy-o.vy)*Math.min(1,dt*38);o.w+=((px*ey-py*ex)*(arriba?.02:.16)-o.w*7)*dt*(arriba?12:9);o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.w*dt;
      // con otros encima sale de costado, como de un cajón; recién libre se levanta
      let zs=ap;if(!arriba)for(const b of B)if(b!==o&&b.z<z0+T*.7&&b.z+T>zs&&(pisa(b,o)?.m||0)>1)zs=b.z+T;const zt=arriba?z0:zs+15;o.z+=(zt-o.z)*Math.min(1,dt*(zt>o.z?20:9));o.vz=0;const it=cl(o.vy*.009,-9,9),jt=cl(-o.vx*.009,-9,9);o.ix+=((arriba?0:-it)-o.ix)*Math.min(1,dt*9);o.iy+=((arriba?0:-jt)-o.iy)*Math.min(1,dt*9);continue}
    o.vz-=G*dt;o.z+=o.vz*dt;let toca=false;if(o.z<=ap){toca=true;if(o.vz<-170){o.vz=-o.vz*.16;o.w+=(Math.random()-.5)*Math.min(10,-o.vz*.02)}else o.vz=0;o.z=ap}o.toca=toca;
    if(toca){const b=sost.find(b=>abs(b.vx)+abs(b.vy)>6);let mx=0,my=0;if(b){mx=b.vx*.3;my=b.vy*.3}const f=(b?420:760)*dt,dx=mx-o.vx,dy=my-o.vy,q=Math.hypot(dx,dy);if(q<=f){o.vx=mx;o.vy=my}else{o.vx+=dx/q*f;o.vy+=dy/q*f}const fw=520*dt;o.w=abs(o.w)<=fw?0:o.w-Math.sign(o.w)*fw}
    // equilibrio: si el centro queda en el aire, se resbala hacia afuera
    let ix=0,iy=0;if(!cae&&!(o.salto>1)&&t9<2.5&&toca&&sost.length){let sx=0,sy=0,firme=false;for(const b of sost){const[lx,ly]=local(b,o.x,o.y),fx=lx-cl(lx,-W/2,W/2),fy=ly-cl(ly,-L/2,L/2);if(!fx&&!fy){firme=true;break}const e=ejes(b),d=Math.hypot(fx,fy);sx+=(e[0][0]*fx+e[1][0]*fy)/d;sy+=(e[0][1]*fx+e[1][1]*fy)/d}const q=Math.hypot(sx,sy);if(!firme&&q>.55*sost.length){if(o.q>.15&&t9<2.5){o.q=Math.min(o.q,.4);for(const b of sost)if(!(g&&g.o===b)){b.vx-=sx/q*1100*dt;b.vy-=sy/q*1100*dt}}o.vx+=sx/q*1500*dt;o.vy+=sy/q*1500*dt;const e=ejes(o),l0=(sx*e[0][0]+sy*e[0][1])/q,l1=(sx*e[1][0]+sy*e[1][1])/q;ix=-l1*7;iy=l0*7}}
    if(o.q>=.45&&!cae){ix=iy=0;o.vx*=.8;o.vy*=.8}
    o.ix+=(ix-o.ix)*Math.min(1,dt*11);o.iy+=(iy-o.iy)*Math.min(1,dt*11);o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.w*dt}
  if(cae||t9>3.4)return;
  // choques de costado entre cuadernos a la misma altura
  for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){const a=B[i],b=B[j];if(abs(a.z-b.z)>T-4.2)continue;const c=pisa(a,b);if(!c)continue;
    // si no hay lugar para separarlos, uno se sube al otro
    if(t9>(c.m>14?.12:.9)&&c.m>.8&&!(g&&g.va)){const s=(b.salto||0)<(a.salto||0)||(b.salto||0)===(a.salto||0)&&b.z>=a.z?b:a,l=s===b?a:b;if(!(s.vz>0)&&(s.trab=(s.trab||0)+dt)>.12){s.trab=0;s.salto=(s.salto||0)+1;s.vz=Math.sqrt(2*G*(l.z+T-s.z+3));s.vx*=.3;s.vy*=.3}if(s.vz>0)continue}
    const ga=g&&g.va&&g.o===a,gb=g&&g.va&&g.o===b,wa=ga?0:gb?1:.5,wb=gb?0:ga?1:.5,[nx,ny]=c.n,d=Math.min(c.m,ga||gb?c.m<30?5:.9:c.m>14?1:3);a.x-=nx*d*wa;a.y-=ny*d*wa;b.x+=nx*d*wb;b.y+=ny*d*wb;
    const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn<0&&c.m<30){const q=-1.25*vn;a.vx-=nx*q*wa;a.vy-=ny*q*wa;b.vx+=nx*q*wb;b.vy+=ny*q*wb;const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2,to=o=>((cx-o.x)*ny-(cy-o.y)*nx)*q*.004;if(!ga)a.w-=to(a)*wa*2;if(!gb)b.w+=to(b)*wb*2}}
  // los bordes de la sección
  for(const o of B){const[sx,sy]=aP(o.x,o.y,o.z),qx=cl(sx,caja0.x0,caja0.x1),qy=cl(sy,caja0.y0,caja0.y1);if(o.z<200&&(abs(qx-sx)>.01||abs(qy-sy)>.01)){[o.x,o.y]=aM(qx,qy,o.z);if(!(g&&g.o===o)){o.vx*=-.25;o.vy*=-.25}}}}
const guarda=()=>{try{if(suelto)localStorage.setItem('doce-pila',JSON.stringify([...B].sort((a,b)=>a.z-b.z).map(({k,x,y,z,r})=>({k,x:+x.toFixed(1),y:+y.toFixed(1),z:+z.toFixed(1),r:+r.toFixed(1)}))));else localStorage.removeItem('doce-pila')}catch(e){}};
// quieto de verdad: en cuatro décimas nadie se corrió más de un milímetro
let foto0=null;const calma=t=>{if(foto0&&t-foto0.t<400)return false;const v=foto0,p=new Map(B.map(o=>[o,[o.x,o.y,o.z,o.r]]));foto0={t,p};return!!v&&B.every(o=>v.p.get(o).every((n,i)=>abs(n-[o.x,o.y,o.z,o.r][i])<1.2))};
const cuadro=t=>{af=0;if(enApp()||!P.offsetWidth){ult=0;return}const dt=ult?Math.min(.05,(t-ult)/1000):1/60;ult=t;
  if(ida){let fin=true;for(const v of ida){const q=cl((t-v.t0)/520,0,1),e=q<.5?4*q**3:1-(-2*q+2)**3/2,o=v.o;if(q<1)fin=false;for(const c of['x','y','r'])o[c]=v.a[c]+(v.b[c]-v.a[c])*e;o.z=v.a.z+(v.b.z-v.a.z)*e+Math.sin(q*Math.PI)*60;o.ix*=.9;o.iy*=.9;o.apoyo=v.b.z?1:0;if(q===1)Object.assign(o,v.b,{vx:0,vy:0,vz:0,w:0,ix:0,iy:0})}if(fin)ida=null}
  else{resto+=dt;for(let n=0;resto>=1/120&&n<6;n++){paso1(1/120);resto-=1/120}if(resto>.05)resto=0}
  pinta();if(ida||g&&g.va){t0=t;foto0=null;for(const o of B)o.q=0}const fin=!ida&&!(g&&g.va)&&(t-t0>6000||calma(t)&&(t9>3.4||!B.some((a,i)=>B.some((b,j)=>j>i&&abs(a.z-b.z)<T-1.5&&(pisa(a,b)?.m||0)>1.2))));if(!fin)af=requestAnimationFrame(cuadro);else if(cae){cae=false;mide();anda()}else{ult=0;for(const o of B){o.vx=o.vy=o.vz=o.w=o.ix=o.iy=0;if(o.z-o.apoyo<4)o.z=o.apoyo}pinta();guarda()}};
const anda=()=>{t0=performance.now();foto0=null;for(const o of B)o.q=0;if(!af)af=requestAnimationFrame(cuadro)};
const asienta=()=>{for(let i=0;i<960;i++)paso1(1/120)};
let listo1=false;const arranca=()=>{if(!P.offsetWidth)return;mide();if(!listo1){listo1=true;$('apila').hidden=!suelto;if(quieto()||g)asienta();else{cae=true;const ord=[...B].sort((a,b)=>a.z-b.z);B.forEach(o=>{o.z+=330+ord.indexOf(o)*75})}}pinta();anda()};
arranca();addEventListener('resize',arranca);new IntersectionObserver(e=>{if(e[0].isIntersecting)arranca()}).observe(P);
const rotulo=(k,e)=>{if(k==null){NL.hidden=true;return}if(NL.k!==k){NL.k=k;const n=count(k),b=document.createElement('b');b.textContent=M[k].n;NL.replaceChildren(b,n===DIAS(k)?' Completado':` ${n} de ${DIAS(k)}`)}NL.hidden=false;const h=H.getBoundingClientRect();NL.style.left=Math.min(innerWidth-NL.offsetWidth-10,e.clientX+16)-h.left+'px';NL.style.top=e.clientY-h.top-44+'px'};
const punta=e=>{g.sx=(e.clientX-caja0.cx)/caja0.k;g.sy=(e.clientY-caja0.cy)/caja0.k};
P.addEventListener('pointerdown',e=>{const l=e.target.closest('.lib');if(!l||e.button||!e.isPrimary||ida)return;mide();g={id:e.pointerId,l,o:B.find(o=>o.el===l),x:e.clientX,y:e.clientY,va:false};if(e.pointerType==='mouse')e.preventDefault()});
addEventListener('pointermove',e=>{if(!g){if(e.pointerType==='mouse'&&!enApp()){const l=e.target.closest?.('#pila .lib');if(l||!NL.hidden)rotulo(l?+l.dataset.k:null,e)}return}if(e.pointerId!==g.id)return;
  if(!g.va){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<6)return;g.va=true;rotulo(null);const s=[(g.x-caja0.cx)/caja0.k,(g.y-caja0.cy)/caja0.k],[mx,my]=aM(s[0],s[1],g.o.z+T),q=local(g.o,mx,my);g.gx=cl(q[0],-W/2,W/2);g.gy=cl(q[1],-L/2,L/2);P.classList.add('moviendo');g.l.classList.add('mano');try{P.setPointerCapture(g.id)}catch(_){}}
  punta(e);anda()});
const suelta=(e,no)=>{if(!g||e.pointerId!==g.id)return;const{va,o,l}=g;g=null;if(!va){if(!no){rotulo(null);const h=hoyP();entrar(o.k,h&&h[0]===o.k?h[1]:libre(o.k))}return}
  P.classList.remove('moviendo');l.classList.remove('mano');const v=Math.hypot(o.vx,o.vy);if(v>1100){o.vx*=1100/v;o.vy*=1100/v}suelto=true;$('apila').hidden=false;if(quieto())asienta();guarda();anda()};
addEventListener('pointerup',e=>suelta(e));addEventListener('pointercancel',e=>suelta(e,true));
// apilar: cada uno vuelve volando a su lugar, de abajo hacia arriba
$('apila').onclick=()=>{suelto=false;NL.hidden=true;$('apila').hidden=true;$('entra').focus({preventScroll:true});const t=performance.now();mide();ida=base().map((b,n)=>{const o=B.find(o=>o.k===b.k);return{o,a:{x:o.x,y:o.y,z:o.z,r:o.r-Math.round((o.r-b.r)/360)*360},b:{x:b.x,y:b.y,z:b.z,r:b.r},t0:t+(quieto()?-999:n*45)}});ult=0;anda()}}
}
