// Subir una foto y encuadrarla
import {$,DIAS,G,enApp,ic} from './base.js';
import {D,st,count,idea,say,futuro,save} from './estado.js';
import {esRes} from './cuaderno.js';
import {foto0,cierre} from './logros.js';

// «Mejorar»: empareja la luz del papel y estira el contraste. Todo en el dispositivo
export function mejora(cv){const g=cv.getContext('2d'),W=cv.width,H=cv.height,im=g.getImageData(0,0,W,H),d=im.data,luz=i=>(d[i]*77+d[i+1]*150+d[i+2]*29)>>8;
  const corte=(h,q)=>{let n=0,t=h.reduce((a,b)=>a+b,0)*q;for(let v=0;v<256;v++)if((n+=h[v])>=t)return v;return 255};
  // cuánta luz le llega a cada zona: lo más claro de cada celda
  const C=8,celdas=Array.from({length:C*C},()=>new Uint32Array(256)),total=new Uint32Array(256);
  for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const v=luz((y*W+x)*4);celdas[(y*C/H|0)*C+(x*C/W|0)][v]++;total[v]++}
  const papel=corte(total,.9)||1,luces=celdas.map(h=>Math.max(corte(h,.9),papel*.6,1));
  const en=(x,y)=>{const u=Math.max(0,Math.min(C-1,x*C/W-.5)),v=Math.max(0,Math.min(C-1,y*C/H-.5)),i=u|0,j=v|0,a=u-i,b=v-j,c=(p,q)=>luces[Math.min(C-1,q)*C+Math.min(C-1,p)];return(c(i,j)*(1-a)+c(i+1,j)*a)*(1-b)+(c(i,j+1)*(1-a)+c(i+1,j+1)*a)*b};
  const negro=Math.min(110,corte(total,.01)*255/papel),k=255/(245-negro);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,z=255/en(x,y);for(let c=0;c<3;c++)d[i+c]=(d[i+c]*z-negro)*k}
  g.putImageData(im,0,0)}
export async function chica(f,mej){const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();const z=Math.min(1,1000/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*z);c.height=Math.round(i.naturalHeight*z);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);if(mej)mejora(c);
  return await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(new Error('foto')),'image/jpeg',.82))}finally{URL.revokeObjectURL(u)}}
// soltar o pegar una imagen en cualquier parte de la ficha
export const trae=e=>[...(e.dataTransfer?.types||[])].includes('Files');
export let dentro=0;
export let L;
export async function foto(f){if(!f||st.p<0||esRes(st.k,st.p)||!enApp()||document.querySelector('dialog[open]'))return;const{k,p}=st;if(futuro(k,p))return;if(!G.ready||!G.assets){say('Acá no se pueden guardar fotos.');return}
  if(!idea(k,p)){say('Primero elegí una categoría.');return}
  if(f.type&&!f.type.startsWith('image/')){say('El archivo no es una imagen.');return}
  st.sure=false;say('');let b;try{b=await encuadrar(f)}catch(x){say('No se pudo abrir la foto. Probá con otra o en JPG.');return}if(!b)return;say('Subiendo la foto…');
  try{const antes=foto0(),nuevo=!D[k].done[p],a=await G.assets.upload(b),old=D[k].done[p]?.photo;
    if(await save(k,d=>{d.done[p]={at:d.done[p]?.at||Date.now(),photo:a.id}})){say(count(k)===DIAS(k)?'Foto guardada. Cuaderno completado.':'Foto guardada.');if(old)G.assets.delete(old).catch(()=>{});if(nuevo)cierre(k,p,antes)}
    else{G.assets.delete(a.id).catch(()=>{});say('No se pudo guardar la foto. Probá de nuevo.')}}
  catch(x){say('No se pudo subir la foto. Probá con otra o en JPG.')}}
/* encuadre: la foto entra en una hoja A6, derecha y sin la mesa alrededor.
   Alejando por debajo de 1 quedan partes vacías, que se llenan con la misma foto desenfocada */
export const LADO=1000,ZMIN=.4,zom=z=>Math.max(ZMIN,Math.min(4,z));
// desenfoque achicando y agrandando de a mitades: ctx.filter no anda en Safari
function difusa(im){const paso=(o,w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(o,0,0,c.width,c.height);return c};
  const W=im.naturalWidth,H=im.naturalHeight,z=24/Math.max(W,H);let c=paso(im,W>>1,H>>1);while(Math.max(c.width,c.height)>48)c=paso(c,c.width>>1,c.height>>1);c=paso(c,Math.round(W*z),Math.round(H*z));for(let i=0;i<4;i++)c=paso(c,c.width*2,c.height*2);return c}
export let E=null;
export const eGeo=(W,H)=>{const t=E.an*Math.PI/180,q=E.gi%2,iw=q?E.im.naturalHeight:E.im.naturalWidth,ih=q?E.im.naturalWidth:E.im.naturalHeight,c=Math.cos(t),s=Math.abs(Math.sin(t)),nw=W*c+H*s,nh=W*s+H*c,lleno=Math.max(nw/iw,nh/ih),k=lleno*E.zo;
  // el desplazamiento se limita en los ejes de la foto: si cubre, no deja borde vacío; si es más chica, no se sale
  const ct=Math.cos(t),st=Math.sin(t);let x=E.x*W,y=E.y*H,u=x*ct+y*st,v=-x*st+y*ct;const mu=Math.abs(iw*k-nw)/2,mv=Math.abs(ih*k-nh)/2;u=Math.max(-mu,Math.min(mu,u));v=Math.max(-mv,Math.min(mv,v));x=u*ct-v*st;y=u*st+v*ct;E.x=x/W;E.y=y/H;return{t,k,x,y,lleno}};
export const ePinta=(cv,W,H)=>{cv.width=W;cv.height=H;const g=cv.getContext('2d'),o=eGeo(W,H);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';const a=o.t+E.gi*Math.PI/2,iw=E.im.naturalWidth,ih=E.im.naturalHeight;
  if(E.zo<1){E.bo??=difusa(E.im);g.save();g.translate(W/2,H/2);g.rotate(a);g.scale(o.lleno*1.15,o.lleno*1.15);g.drawImage(E.bo,-iw/2,-ih/2,iw,ih);g.restore()}
  g.translate(W/2+o.x,H/2+o.y);g.rotate(a);g.scale(o.k,o.k);g.drawImage(E.im,-E.im.naturalWidth/2,-E.im.naturalHeight/2);if(E.mej)mejora(cv)};
export const eMed=l=>E.ap?[l,Math.round(l*105/148)]:[Math.round(l*105/148),l];
export const eDib=()=>{ePinta($('ecv'),...eMed(860));$('ezo').value=E.zo;$('ean').value=E.an;$('eme').ariaPressed=String(E.mej);$('eor').replaceChildren(ic(E.ap?'rectangle-vertical':'rectangle-horizontal'),E.ap?'Hoja vertical':'Hoja apaisada')};
export async function encuadrar(f){const u=URL.createObjectURL(f),im=new Image();im.src=u;try{await im.decode()}catch(e){URL.revokeObjectURL(u);throw e}
  E={im,gi:0,an:0,zo:1,x:0,y:0,mej:false,ap:im.naturalWidth>im.naturalHeight*1.05};eDib();$('enc').showModal();$('eok').focus({preventScroll:true});
  const r=await new Promise(r=>{E.fin=r});let b=null;try{if(r==='si'){const c=document.createElement('canvas');ePinta(c,...eMed(LADO));b=await new Promise((s,j)=>c.toBlob(b=>b?s(b):j(new Error('foto')),'image/jpeg',.85))}else if(r==='todo')b=await chica(f,E.mej)}finally{URL.revokeObjectURL(u);E=null}return b}
export const eCierra=r=>{const f=E&&E.fin;$('enc').close();if(f)f(r)};

export function inicia(){
$('subir').onclick=()=>$('file').click();
$('file').onchange=e=>{const f=e.target.files[0];e.target.value='';foto(f)};
L=$('libro');
L.addEventListener('dragenter',e=>{if(trae(e)){dentro++;L.classList.add('cae')}});
L.addEventListener('dragleave',e=>{if(trae(e)&&--dentro<=0){dentro=0;L.classList.remove('cae')}});
addEventListener('dragover',e=>{if(trae(e))e.preventDefault()});
addEventListener('drop',e=>{if(!trae(e))return;e.preventDefault();dentro=0;L.classList.remove('cae');if(L.contains(e.target))foto(e.dataTransfer.files[0])});
addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();foto(f)}});
}

export function inicia2(){
$('eok').onclick=()=>eCierra('si');
$('esi').onclick=()=>eCierra('todo');
$('encx').onclick=()=>eCierra(null);
$('enc').addEventListener('cancel',e=>{e.preventDefault();eCierra(null)});
$('egi').onclick=()=>{E.gi=(E.gi+1)%4;E.x=E.y=0;eDib()};
$('eme').onclick=()=>{E.mej=!E.mej;eDib()};
$('eor').onclick=()=>{E.ap=!E.ap;E.x=E.y=0;eDib()};
$('ezo').oninput=e=>{E.zo=+e.target.value;eDib()};
$('ean').oninput=e=>{E.an=+e.target.value;eDib()};
{const C=$('ecv'),P=new Map;let d0=0,z0=1;const dist=()=>{const[a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
C.addEventListener('pointerdown',e=>{C.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2){d0=dist();z0=E.zo}});
C.addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a||!E)return;const b={x:e.clientX,y:e.clientY},r=C.getBoundingClientRect();P.set(e.pointerId,b);E.x+=(b.x-a.x)/r.width/P.size;E.y+=(b.y-a.y)/r.height/P.size;if(P.size===2)E.zo=zom(z0*dist()/d0);eDib()});
for(const t of['pointerup','pointercancel'])C.addEventListener(t,e=>P.delete(e.pointerId));
C.addEventListener('wheel',e=>{e.preventDefault();E.zo=zom(E.zo*Math.exp(-e.deltaY/600));eDib()},{passive:false});
C.addEventListener('keydown',e=>{const m={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.02],ArrowDown:[0,.02]}[e.key];if(m){e.preventDefault();E.x+=m[0];E.y+=m[1];eDib()}})}
}
