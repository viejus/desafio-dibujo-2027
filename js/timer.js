// Timer para dibujar
import {$,chip,G,enApp,DIAS} from './base.js';
import {TOP,M} from './ideas.js';
import {idea,D,st,futuro,busy} from './estado.js';
import {esRes,ir} from './cuaderno.js';
import {RUTA} from './rutas.js';

// timer para dibujar: 10, 20 o 30 minutos. Se guarda la hora de fin, así sigue bien aunque se cierre la app
export let CR=null;
export let crT=0;
export let crL=null;
export let crA=null;
export const crG=()=>{try{CR?localStorage.setItem('doce-timer',JSON.stringify(CR)):localStorage.removeItem('doce-timer')}catch(e){}};
export const crQ=()=>Math.max(0,Math.ceil((CR.pausa??CR.fin-Date.now())/1000));
export const crX=q=>`${Math.floor(q/60)}:${String(q%60).padStart(2,'0')}`;
export const crLuz=async()=>{try{if(CR&&!CR.listo&&CR.pausa==null&&$('tmr').open&&!document.hidden){if(!crL||crL.released)crL=await navigator.wakeLock?.request('screen')}else{crL?.release();crL=null}}catch(e){}};
export const crVoz=()=>{try{crA??=new(window.AudioContext||window.webkitAudioContext)();if(crA.state!=='running')crA.resume()}catch(e){}};
export const crSuena=()=>{try{navigator.vibrate?.([200,120,200])}catch(e){}crVoz();if(!crA)return;const t=crA.currentTime+.05;[[0,659],[.22,784],[.44,988],[1.5,659],[1.72,784],[1.94,988]].forEach(([d,f])=>{const o=crA.createOscillator(),g=crA.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.35,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.9);o.connect(g).connect(crA.destination);o.start(t+d);o.stop(t+d+1)})};
export function crPinta(){if(!CR)return;const x=idea(CR.k,CR.p);if(!x)return;const q=crQ(),L=CR.listo,n=document.createElement('span');n.textContent=TOP[x.i][0];$('tmc').replaceChildren(chip(x.i),n);$('tmi').textContent=x.t;$('tmh').textContent=x.d||x.h||'';if(x.d&&x.h){const c=document.createElement('b');c.textContent=x.h;$('tmh').append(c)}$('tmr').classList.toggle('hora',!!L);
  const t=L?(L===1?'0:00':crX(q)):crX(q);if($('tmt').ariaLabel!==t){$('tmt').ariaLabel=t;$('tmt').replaceChildren(...[...t].map(c=>{const i=document.createElement('i');i.textContent=c;if(c===':')i.className='d';return i}))}
  const f=L===1?'Terminó el tiempo. Si te falta, seguí dibujando.':'';if($('tmf').textContent!==f)$('tmf').textContent=f;$('tmb').firstChild.style.width=100-q/(CR.min*60)*100+'%';$('tmr1').hidden=!!L;$('tmr2').hidden=!L;$('tms').hidden=!G.assets;$('tmp').textContent=CR.pausa==null?'Pausar':'Seguir';$('tmx').ariaLabel=$('tmx').title=L?'Cerrar':'Volver al cuaderno';$('crov').children[1].textContent=t}
export function cronFila(){const x=st.p>=0&&!esRes(st.k,st.p)&&!futuro(st.k,st.p)?idea(st.k,st.p):null,h=x&&D[st.k].done[st.p];if(CR&&G.ready&&D[CR.k].done[CR.p])crFuera();const es=CR&&CR.k===st.k&&CR.p===st.p;$('cron').hidden=!x||!!h||!G.ready;$('cron').children[0].hidden=$('cron').children[1].hidden=!!es;$('crov').hidden=!es;crPinta()}
export const crFuera=()=>{CR=null;clearTimeout(crT);crG();if($('tmr').open)$('tmr').close();crLuz()};
export const crAbre=()=>{crPinta();if(!$('tmr').open)$('tmr').showModal();crLuz()};
export function crTic(){clearTimeout(crT);if(!CR)return;if(!CR.listo&&CR.pausa==null&&crQ()<=0){CR.listo=1;crG();crSuena()}crPinta();
  if(CR.listo){if($('tmr').open){crLuz();return}if(!document.querySelector('dialog[open]')&&!busy){if(!enApp()||st.k!==CR.k||st.p!==CR.p){RUTA.elige();document.documentElement.classList.add('app');ir(CR.k,CR.p)}crAbre();return}}
  if(CR.pausa==null)crT=setTimeout(crTic,CR.listo?1000:Math.max(60,(CR.fin-Date.now())%1000+15))}
// al volver a abrir la app con un timer en marcha, se retoma
export function crVuelve(){try{const c=JSON.parse(localStorage.getItem('doce-timer'));if(!c||!M[c.k]||!(c.p>=0&&c.p<DIAS(c.k))||!Number.isFinite(c.fin)||!(c.min>0)||Date.now()-c.fin>72e5||D[c.k].done[c.p]||!idea(c.k,c.p)){localStorage.removeItem('doce-timer');return}CR=c;RUTA.elige();document.documentElement.classList.add('app');ir(c.k,c.p);crAbre();crTic()}catch(e){}}

export function inicia(){
$('cron').children[1].onclick=e=>{const b=e.target.closest('button');if(!b||st.p<0)return;crVoz();const min=+b.dataset.m;CR={k:st.k,p:st.p,min,fin:Date.now()+min*6e4};crG();crAbre();$('tmp').focus({preventScroll:true});crTic();cronFila()};
$('crov').onclick=()=>{crVoz();crAbre()};
$('tmp').onclick=()=>{crVoz();if(CR.pausa==null)CR.pausa=Math.max(0,CR.fin-Date.now());else{CR.fin=Date.now()+CR.pausa;delete CR.pausa}crG();crLuz();crTic()};
$('tml').onclick=()=>{CR.pausa=CR.pausa??Math.max(0,CR.fin-Date.now());CR.listo=2;crG();crLuz();crTic();$('tms').focus({preventScroll:true})};
$('tma').onclick=()=>{crVoz();const r=CR.listo===2?CR.pausa||0:0;CR={k:CR.k,p:CR.p,min:Math.ceil(r/6e4)+10,fin:Date.now()+r+6e5};crG();crTic();crLuz()};
$('tmx').onclick=()=>{if(CR&&CR.listo)crFuera();else $('tmr').close();crLuz();cronFila();$('crov').hidden||$('crov').focus({preventScroll:true})};
$('tms').onclick=()=>{crFuera();cronFila();$('file').click()};
$('tmn').onclick=()=>{crFuera();cronFila();$('listo').click()};
$('tmr').addEventListener('pointerdown',crVoz);
$('tmr').addEventListener('cancel',e=>{e.preventDefault();$('tmx').click()});
$('tmr').addEventListener('keydown',e=>e.stopPropagation());
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&CR){crLuz();crTic()}});
}
