// Láminas para compartir
import {$,DIAS} from './base.js';
import {M,TOP} from './ideas.js';
import {D,count,ten,idea,st} from './estado.js';
import {racha,enDias} from './racha.js';
import {menu} from './cuaderno.js';
import {url,vis,vi} from './visor.js';
import {llano} from './galeria.js';

/* láminas: imágenes para mandar. La página no puede descargar archivos ni abrir el menú de compartir, así que se guardan desde la imagen */
export const oscuro=(h,q)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*q).toString(16).padStart(2,'0')).join('');
export const NOM='Desafío de dibujo 2027';
export const traeFoto=async e=>{const s=url(e);if(!s)return null;let u=null;try{const r=await fetch(s);if(r.ok)u=URL.createObjectURL(await r.blob())}catch(x){}const i=new Image();i.src=u||s;try{await i.decode();return i}catch(x){return null}};
export const hoja=(g,x,y,w,h)=>{const r=w*.08;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,[r*.25,r,r,r*.25]):g.rect(x,y,w,h)};
export const llena=(g,i,x,y,w,h)=>{const k=Math.max(w/i.naturalWidth,h/i.naturalHeight),a=w/k,b=h/k;g.drawImage(i,(i.naturalWidth-a)/2,(i.naturalHeight-b)/2,a,b,x,y,w,h)};
export const cabe=(g,t,px,min,ancho,f)=>{while(px>min&&(g.font=f(px),g.measureText(t).width>ancho))px-=2;g.font=f(px);return px};
export const GL=p=>`400 ${p}px Gloock,Georgia,serif`;
export const GA=(p,w=600)=>`${w} ${p}px Gabarito,"Trebuchet MS",sans-serif`;
export async function lienzo(tipo,k,p){
  try{await Promise.all([document.fonts.load(GL(90)),document.fonts.load(GA(30)),document.fonts.load(GA(30,800))])}catch(e){}
  const c=document.createElement('canvas'),W=c.width=1080,H=c.height=1350,g=c.getContext('2d'),co=M[k].c,nom=$('lnom').value.trim();
  g.fillStyle=co;g.fillRect(0,0,W,H);g.lineWidth=36;g.strokeStyle=oscuro(co,.42);g.strokeRect(18,18,W-36,H-36);g.setLineDash([12,8]);g.lineWidth=2.5;g.strokeStyle='#ffffffb0';g.strokeRect(18,18,W-36,H-36);g.setLineDash([]);g.fillStyle='#151312';g.textBaseline='alphabetic';g.imageSmoothingQuality='high';
  const pie=(y=H-74,px=28)=>{g.fillStyle='#151312';g.textAlign='left';g.font=GA(px);g.fillText(NOM,78,y);if(nom){g.textAlign='right';g.fillText(nom,W-78,y)}g.textAlign='left'};
  if(tipo==='dia'){const e=D[k].done[p],x=idea(k,p),i=await traeFoto(e);if(!i)throw 0;const mw=W-120,mh=1112,q=Math.min(mw/i.naturalWidth,mh/i.naturalHeight),w=i.naturalWidth*q,h=i.naturalHeight*q,x0=(W-w)/2,y0=60+(mh-h)/2;g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(x0-10,y0-10,w+20,h+20,12):g.rect(x0-10,y0-10,w+20,h+20);g.fill();g.drawImage(i,x0,y0,w,h);g.fillStyle='#151312';g.textAlign='center';cabe(g,x.t,48,30,W-150,GL);g.fillText(x.t,W/2,1232);g.font=GA(24);g.fillText(`${TOP[x.i][0]}${x.i===4?`, ${x.h.slice(10,-1)}`:''}, ${p+1} de ${M[k].n.toLowerCase()}`,W/2,1268);pie(H-42,22)}
  else if(tipo==='mes'){const de=DIAS(k),n=count(k),G=12,w=(W-156-6*G)/7,h=w*148/105,y0=214;g.font=GL(124);g.fillText(M[k].n,72,164);g.textAlign='right';g.font=GA(36);g.fillText(n===de?'Completado':`${n} de ${de} dibujos`,W-78,160);g.textAlign='left';
    const F=await Promise.all(Array.from({length:de},(_,i)=>D[k].done[i]?.photo?traeFoto(D[k].done[i]):null));
    for(let i=0;i<de;i++){const x=78+i%7*(w+G),y=y0+Math.floor(i/7)*(h+G),e=D[k].done[i];g.save();hoja(g,x,y,w,h);g.fillStyle=e?e.photo?'#fff':TOP[idea(k,i).i][1]:'#ffffff59';g.fill();if(F[i]){g.clip();llena(g,F[i],x,y,w,h)}g.restore();if(e){hoja(g,x,y,w,h);g.lineWidth=2.5;g.strokeStyle='#151312';g.stroke()}if(!F[i]){g.fillStyle='#151312';g.font=GA(24);g.fillText(i+1,x+12,y+h-14)}}pie()}
  else{const T=ten(),R=racha();g.font=GL(150);g.fillText('2027',72,190);g.textAlign='right';g.font=GA(38);g.fillText(`${T} de 365 dibujos`,W-78,140);g.fillText(`Mejor racha: ${enDias(R.m)}`,W-78,188);g.textAlign='left';
    const w=(W-156-30*4)/31,h=w*148/105,y0=262,al=(H-150-y0)/12;for(let m=0;m<12;m++){const y=y0+m*al;g.fillStyle='#151312';g.font=GL(27);g.fillText(M[m].n,78,y+20);for(let i=0;i<DIAS(m);i++){const e=D[m].done[i];g.fillStyle=e?TOP[idea(m,i).i][1]:'#ffffff59';g.beginPath();g.rect(78+i*(w+4),y+30,w,h);g.fill();if(e){g.lineWidth=1.5;g.strokeStyle='#151312';g.stroke()}}}pie()}
  return c.toDataURL('image/jpeg',.92)}
export let lQue=null;
export let lN=0;
export let lFile=null;
export const puedeMandar=f=>{try{return!!navigator.canShare?.({files:[f]})}catch(e){return false}};
export const baja=f=>{const a=document.createElement('a'),u=URL.createObjectURL(f);a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)};
export const manda=async f=>{try{await navigator.share({files:[f]});return true}catch(e){if(e.name==='AbortError')return false;baja(f);return true}};
export async function lamina(tipo,k,p){lQue=[tipo,k,p];const n=++lN,t=tipo==='dia'?idea(k,p).t:tipo==='mes'?`Lámina de ${M[k].n.toLowerCase()}`:'Lámina del año';$('lat').textContent=t;$('limg').alt=`${t}, imagen para compartir`;$('lhint').textContent='Armando la imagen…';lFile=null;$('lacc').hidden=true;if(!$('lam').open){$('limg').hidden=true;$('lam').showModal();$('lamx').focus({preventScroll:true})}
  try{const s=await lienzo(tipo,k,p);if(n!==lN)return;$('limg').src=s;$('limg').hidden=false;const y=atob(s.split(',')[1]);lFile=new File([Uint8Array.from(y,c=>c.charCodeAt(0))],llano(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.jpg',{type:'image/jpeg'});$('lcom').hidden=!puedeMandar(lFile);$('ldes').classList.toggle('main',$('lcom').hidden);$('lacc').hidden=false;$('lhint').textContent=''}catch(e){if(n===lN)$('lhint').textContent='No se pudo armar la imagen.'}}

export function inicia(){
try{$('lnom').value=localStorage.getItem('doce-firma')||''}catch(e){}
$('lnom').oninput=()=>{clearTimeout($('lnom').t);$('lnom').t=setTimeout(()=>{try{localStorage.setItem('doce-firma',$('lnom').value.trim())}catch(e){}if(lQue)lamina(...lQue)},350)};
$('lcom').onclick=()=>lFile&&manda(lFile);
$('ldes').onclick=()=>lFile&&baja(lFile);
$('lamx').onclick=()=>$('lam').close();
for(const d of['lam','enc'])$(d).addEventListener('keydown',e=>e.stopPropagation());
$('lam').addEventListener('click',e=>{if(e.target===$('lam'))$('lam').close()});
$('lamb').onclick=()=>lamina('mes',st.k);
$('lama').onclick=()=>lamina('anio',st.k);
$('cdia').onclick=()=>{menu(false);lamina('dia',st.k,st.p)};
$('vcom').onclick=()=>lamina('dia',...vis[vi]);
}
