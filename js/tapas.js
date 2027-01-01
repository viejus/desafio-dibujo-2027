// Tapas, estante y barras de progreso
import {$,DIAS,ic} from './base.js';
import {M,TOP} from './ideas.js';
import {dos,D,idea,count} from './estado.js';
import {quieto} from './cuaderno.js';

// tapas: empapelado con firuletes (medio motivo, espejado) y ribete cosido
export const FIR=['M0-26C10-18 14-8 6 0 14-2 18 6 12 12 8 16 2 12 5 8M0-26V26M0 26C8 22 10 16 6 14',
'M0-24C7-16 7-6 0 4M0 4C4-8 16-12 16-2 16 5 8 5 9-1M0 4C4 10 10 12 8 20M0 4V24',
'M0 20C18 14 20-8 0-20M0 12C10 8 12-6 0-12M0 4C4 2 5-3 0-5M0 20C6 26 14 24 14 19 14 15 9 15 10 19',
'M0 26C0 10 16 12 14 0 13-7 4-6 6 0M0-2C2-14 12-14 12-24 4-24 0-16 0-8M0 26V-8',
'M0 18C0 8 16 4 16-8 16-18 4-18 4-10 4-5 10-5 10-9M0 18C4 24 10 24 11 19M0-12V-22M0-22C3-26 6-24 5-20',
'M0 24V2M0 2C10 2 12-10 9-20 6-15 3-14 0-20M0 14C6 4 16 6 15 13 14 18 8 17 9 13',
'M0-28C4-16 20-14 20 0 20 14 4 16 0 28M0-14C3-8 10-7 10 0 10 7 3 8 0 14M0-6V6',
'M0 26C12 20 4 8 12 0 18-6 18-18 8-18 1-18 2-8 8-9M0-4C4-6 5-12 0-18M0 10C5 8 5 2 0-4',
'M0-20C8-14 8-6 0 0 8-8 18-6 20 0 18 6 8 8 0 0 8 6 8 14 0 20M8-16C14-22 20-16 15-12M8 16C14 22 20 16 15 12',
'M0 22C18 22 18 4 10-2 4-8 8-18 16-14 20-11 16-6 13-9M0 14C8 14 8 6 4 0 1-5 0-10 0-16',
'M0 20C16 20 20 6 12 0 6-4 0 2 5 6M0-2C14-2 18-16 10-20 5-22 1-17 5-14M0 20V-24',
'M0-24 4-16 0-8M0-8C12-8 18 0 14 8 11 14 4 11 7 6M0 24C2 14 10 16 12 22M0-8V24'];
export const fir=(k,id,o,z=1)=>{const a=`<path d="${FIR[k]}"/>`,m=(x,y)=>`<g transform="translate(${x} ${y}) scale(.62)">${a}<g transform="scale(-1 1)">${a}</g></g>`;
  return`<defs><pattern id="${id}" width="28" height="42" patternUnits="userSpaceOnUse" patternTransform="translate(5 11) scale(${z})"><g fill="none" style="stroke:${o}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${m(14,21)}${m(0,0)}${m(28,0)}${m(0,42)}${m(28,42)}</g></pattern></defs>`};
export const cubierta=(k,id)=>`<svg viewBox="0 0 105 148" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fir(k,id,'color-mix(in oklab,var(--c) 48%,#000)',.52)}<rect width="105" height="148" fill="url(#${id})"/></svg><span class="placa"><b>${M[k].n}</b>2027</span><span class="sello"><svg class="ic"><use href="#i-check"/></svg></span>`;
// estante como el dock: cada cuaderno tiene un lugar fijo y crece ahí, así la fila nunca se corre
export let dock;
export const porTema=k=>{const c=TOP.map(()=>0);for(const q of Object.keys(D[k].done))if(q<DIAS(k))c[idea(k,+q).i]++;return c};
export const barra=(el,c,de)=>{const n=c.reduce((a,b)=>a+b,0),e=el.firstChild||el.appendChild(document.createElement('i'));e.style.flexBasis=n/de*100+'%';e.className=n?'si':'';if(el.role){el.ariaValueMin=0;el.ariaValueMax=de;el.ariaValueNow=n}};
export const etiqueta=(el,k)=>{const n=count(k),de=DIAS(k);if(n===de){const s=document.createElement('span');s.className='fin';s.append(ic('circle-check'),'Completado');el.replaceChildren(s)}else{const s=document.createElement('span');s.textContent=' dibujos';el.replaceChildren(`${n} de ${de}`,s)}};

export function inicia(){
$('pags').innerHTML=Array.from({length:31},(_,i)=>`<button data-p="${i}">${i+1}</button>`).join('');
dock=(()=>{
  // la tira de hojas crece bajo el puntero sin cambiar el ancho total, como el dock
  const E=$('pags'),TOPE=2.1,R=3.2,ahora=Array(31).fill(1);let u=null,af=0,N=31;
  const meta=i=>{if(u==null)return 1;const d=Math.abs(i+.5-u);return 1+(TOPE-1)*(d<R?Math.cos(d/R*Math.PI/2)**2:0)};
  const pinta=()=>{let s=0;for(let i=0;i<N;i++)s+=ahora[i];for(let i=0;i<N;i++)E.children[i].style.setProperty('--m',(ahora[i]*N/s).toFixed(4));
    // la hoja que está bajo el puntero no se corre al crecer
    let c=0;if(u!=null&&dos()){const w=ancho(),n=Math.min(N-1,Math.floor(u));let x=0;for(let i=0;i<n;i++)x+=ahora[i]*N/s;x+=(u-n)*ahora[n]*N/s;c=(u-x)*w}E.style.translate=c?c.toFixed(1)+'px':''};
  const ancho=()=>($('lado').offsetWidth-226)/31;
  const cuadro=()=>{af=0;let vivo=false;for(let i=0;i<31;i++){const e=meta(i)-ahora[i];if(Math.abs(e)>.003){ahora[i]+=e*.26;vivo=true}else ahora[i]+=e}pinta();if(vivo)af=requestAnimationFrame(cuadro)};
  const mueve=()=>{if(!af)af=requestAnimationFrame(cuadro)};
  E.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!dos()||quieto())return;const r=$('lado').getBoundingClientRect(),w=ancho()+5;u=Math.min(N-.01,Math.max(0,(e.clientX-r.left-r.width/2)/w+N/2));mueve()});
  E.addEventListener('pointerleave',()=>{u=null;mueve()});
  return{elige(k){N=DIAS(k);ahora.fill(1);pinta()}}})();
$('est').innerHTML=M.map((m,k)=>`<button data-k="${k}"><i class="tapa" style="--c:${m.c}">${cubierta(k,'w'+k)}</i><span></span><span class="barra" aria-hidden="true"></span></button>`).join('');
}
