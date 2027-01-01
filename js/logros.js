// Logros y festejo de cada dibujo
import {DIAS,ic,$,G} from './base.js';
import {M,TOP} from './ideas.js';
import {D,st,futuro,hoyK,hoyP,libre,count,ten,idea} from './estado.js';
import {porTema} from './tapas.js';
import {racha,semana,meta} from './racha.js';
import {quieto} from './cuaderno.js';
import {url} from './visor.js';
import {lamina} from './lamina.js';
import {ultima,sinCopia} from './copia.js';

export const destino=()=>{const h=hoyP();if(h&&D[h[0]].done[h[1]]){const q=libre(h[0]);if(!D[h[0]].done[q]&&!futuro(h[0],q))return[h[0],q]}return h||[st.k??hoyK(),Math.max(0,libre(st.k??hoyK()))]};
/* logros: se calculan con lo que ya está guardado. [nombre, ícono, color, cuánto va, cuánto pide] */
export function logros(){const T=ten(),R=racha(),N=TOP.map(()=>0),lle=M.filter((_,k)=>count(k)===DIAS(k)).length;for(let k=0;k<12;k++)porTema(k).forEach((n,i)=>N[i]+=n);
  return[['Primer dibujo','check','#fff',T,1],['Racha de 3','flame','#f0a53a',R.m,3],['Racha de 7','flame','#e87fa4',R.m,7],['Racha de 30','flame','#ee6a55',R.m,30],['Racha de 100','flame','#9b7fe0',R.m,100],['Las siete categorías','shapes','#4fbdb3',N.filter(Boolean).length,7],
    ['10 dibujos técnicos','pencil-ruler','#6fa8ee',N[4],10],['20 bichos','bug','#7dba5e',N[3],20],['50 dibujos','layers','#f0a53a',T,50],['Primer cuaderno','book-check','#e2604a',lle,1],['Seis cuadernos','library','#a898dc',lle,6],['Los 365','trophy','#f3d34a',T,365]].map(([t,i,c,v,de])=>({t,i,c,v:Math.min(v,de),de,ok:v>=de}))}
export const parche=(o,solo)=>{const l=document.createElement('li'),p=document.createElement('span'),b=document.createElement('b');p.className='par';p.style.setProperty('--p',o.c);p.append(ic(o.i));b.textContent=o.t;l.className=o.ok?'':'no';l.append(p,b);if(!solo&&!o.ok&&o.de>1){const s=document.createElement('span');s.textContent=`${o.v} de ${o.de}`;l.append(s)}return l};
/* cierre: aparece con el primer dibujo del día, con un logro nuevo o al terminar un cuaderno */
export const foto0=()=>{const R=racha();return{hoy:R.s.has(R.h),com:R.com,n:R.n,l:new Set(logros().filter(o=>o.ok).map(o=>o.t))}};
export let hK=0;
export let hP=0;
export let hMes=false;
export function cierre(k,p,a){G.rMemo=null;const R=racha(),nu=logros().filter(o=>o.ok&&!a.l.has(o.t)),mes=count(k)===DIAS(k),e=D[k].done[p];if(!e||a.hoy&&!nu.length&&!mes||document.querySelector('dialog[open]'))return false;
  hK=k;hP=p;hMes=mes;const H=$('hec'),i=idea(k,p).i;H.style.setProperty('--c',M[k].c);$('hecp').style.background=e.photo?`#fff url("${url(e)}") center/cover`:TOP[i][1];$('hecp').querySelector(':scope>.ic')?.remove();if(!e.photo)$('hecp').prepend(ic(TOP[i][2]));
  $('hecn').children[1].textContent=R.n;$('hect').textContent=mes?`Cuaderno de ${M[k].n.toLowerCase()} completado`:a.hoy?`Dibujo ${ten()} de 365`:R.n===1?'Primer día de racha':'días de racha';semana($('sem2'));meta($('hecb'),$('hecq'));
  $('hecm').hidden=R.com<=a.com;$('hecm').textContent='Ganaste un comodín: cubre un día sin dibujar.';$('hecl').hidden=!nu.length;$('hecl').replaceChildren(...nu.map(o=>parche(o,true)));
  {const n=sinCopia();$('hecr').hidden=n<7;$('hecr').children[0].textContent=ultima()?`Hiciste ${n} dibujos desde la última copia de seguridad.`:`Llevás ${n} dibujos sin copia de seguridad.`;$('hecr').children[1].textContent='Copiar código'}$('hecc').hidden=!mes&&!e.photo;$('hecc').children[1].textContent=mes?`Lámina de ${M[k].n.toLowerCase()}`:'Compartir dibujo';H.showModal();H.scrollTop=0;$('heco').focus({preventScroll:true});
  if(!quieto()){const v=(id,f,o)=>$(id).animate(f,{fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1)',...o});
    v('hecp',[{transform:'translateY(-240px) rotate(-14deg)'},{transform:'none'}],{duration:460});v('hecs',[{transform:'scale(3.2)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:260,delay:430,easing:'cubic-bezier(.5,0,.8,.4)'});
    v('hecn',[{transform:'scale(.4)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.7},{transform:'none'}],{duration:420,delay:700});
    [...$('hecl').children].forEach((l,j)=>l.animate([{transform:'scale(0) rotate(-40deg)'},{transform:'scale(1.15) rotate(6deg)',offset:.7},{transform:'none'}],{duration:480,delay:1050+j*140,fill:'backwards',easing:'ease-out'}));
    // hojitas de los colores de las categorías
    for(let j=0;j<26;j++){const c=document.createElement('i');c.className='papel';c.style.background=TOP[j%7][1];H.append(c);const x=(Math.random()-.5)*460,y=-90-Math.random()*190,r=(Math.random()-.5)*720;c.animate([{transform:'translate(0,0) scale(.3)',opacity:0},{transform:`translate(${x*.7}px,${y}px) rotate(${r*.6}deg)`,opacity:1,offset:.32,easing:'cubic-bezier(.4,0,.8,.6)'},{transform:`translate(${x}px,${y+520}px) rotate(${r}deg)`,opacity:1}],{duration:1500+Math.random()*700,delay:680,fill:'both',easing:'cubic-bezier(.1,.8,.4,1)'}).finished.then(()=>c.remove(),()=>c.remove())}}
  return true}

export function inicia(){
$('heco').onclick=()=>$('hec').close();
$('hecc').onclick=()=>{$('hec').close();hMes?lamina('mes',hK):lamina('dia',hK,hP)};
$('hec').addEventListener('keydown',e=>e.stopPropagation());
$('hec').addEventListener('close',()=>$('hec').querySelectorAll('.papel').forEach(c=>c.remove()));
}
