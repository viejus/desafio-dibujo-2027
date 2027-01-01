// La pantalla de inicio
import {$,chip,G,DIAS,enApp} from './base.js';
import {M,TOP,ORDEN,ficha} from './ideas.js';
import {D,busy,futuro,titulo,hoyP,save,ten,count,st,dos,libre} from './estado.js';
import {barra,dock} from './tapas.js';
import {racha,semana,meta,comod,enDias,dia} from './racha.js';
import {ir,voltea,giro,abrir,quieto,menu,limpiar,mpanel,rpanel,draw} from './cuaderno.js';
import {panel} from './tablero.js';
import {galeria} from './galeria.js';
import {LINK,verCopia} from './copia.js';
import {SOBRE} from './pila.js';
import {destino,logros,parche} from './logros.js';
import {RUTA} from './rutas.js';

/* ideas del día en el inicio: elegir desde ahí es un paso menos */
export let cF='';
export function ideasHoy(){const[k,p]=destino(),y=new Date().getFullYear(),e=D[k].done[p],muestra=G.ready&&!e&&y<2028&&!futuro(k,p),pk=D[k].pick[p],f=muestra?`${k}-${p}-${pk}`:'gen';if(f===cF)return;cF=f;const hoy=hoyP(),esHoy=hoy&&hoy[0]===k&&hoy[1]===p;
  $('temt').textContent=muestra?esHoy?'Ideas para hoy':`Ideas para el ${p+1} de ${M[k].n.toLowerCase()}`:'Siete categorías';$('temp').textContent=muestra?pk!=null?`Tenés elegida ${TOP[pk][0].toLowerCase()}. Podés cambiarla.`:'Elegí una y se abre la página.':'Cada página trae una idea distinta por categoría. Elegís la que quieras o la dejás al azar.';
  if(!muestra){$('cats').replaceChildren(...ORDEN.map(i=>{const e=document.createElement('li'),t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span');b.textContent=TOP[i][0];s.textContent=SOBRE[i];t.append(b,s);e.append(chip(i),t);return e}));return}
  const F=ficha(k,p);$('cats').replaceChildren(...ORDEN.map(i=>{const l=document.createElement('li'),b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('span');b.className='eli';b.style.setProperty('--t',TOP[i][1]);n.textContent=TOP[i][0];s.textContent=titulo(i,F[i]);b.append(chip(i),n,s);if(pk===i)b.style.outline='3px solid var(--ink)',b.style.outlineOffset='3px',b.ariaCurrent='true';b.onclick=async()=>{if(busy)return;await save(k,d=>{d.pick[p]=i});entrar(k,p)};l.append(b);return l}))}
export function panelHoy(){const T=ten(),R=racha(),ya=R.s.has(R.h);$('ini').classList.toggle('vuelve',T>0);$('log').hidden=!T;if(!T)return;
  const n=R.n||T;$('num1').classList.toggle('ya',ya&&!!R.n);$('num1').children[0].style.display=R.n?'':'none';$('num1').children[1].textContent=n;$('num2').textContent=R.n?ya?`${R.n===1?'día':'días'} de racha. Hoy ya dibujaste.`:`${R.n===1?'día':'días'} de racha. Falta el dibujo de hoy.`:`${T===1?'dibujo hecho':'dibujos hechos'}. La racha arranca con el próximo.`;
  semana($('sem1'));meta($('metb'),$('mett'));$('lgs').replaceChildren(...logros().map(o=>parche(o)))}
export let PROPIA;
export const recu=()=>{const[a,b]=($('rech').value||'20:00').split(':'),n=new Date(),i=new Date(Math.max(n,new Date(2027,0,1))),z=x=>String(x).padStart(2,'0'),f=`${i.getFullYear()}${z(i.getMonth()+1)}${z(i.getDate())}`,m=+a*60+ +b+15,fin=m<1440?`${f}T${z(Math.floor(m/60))}${z(m%60)}00`:`${f}T235900`;$('reca').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Dibujar')+'&details='+encodeURIComponent(PROPIA)+`&dates=${f}T${a}${b}00/${fin}&recur=`+encodeURIComponent('RRULE:FREQ=DAILY;UNTIL=20271231T235959Z')};
export const apple=()=>$('reci').href=`recordatorios/${$('rech').value.replace(':','')}.ics`;
export function portada(){if(enApp())return;verCopia();galeria();ideasHoy();panelHoy();const T=ten(),R=racha(),y=new Date().getFullYear(),h=hoyP(),q=M.filter((_,k)=>count(k)===DIAS(k)).length,hecho=h&&D[h[0]].done[h[1]];
  $('entra').firstChild.textContent=h?hecho||R.s.has(R.h)?'Dibujar otra página':'Dibujar la página de hoy':T?'Seguir':'Empezar';
  const t=y<2027?'Empieza el viernes 1 de enero.':hecho?'La página de hoy ya está hecha.':'';$('hoyt').textContent=t;$('hoyt').hidden=!t;
  $('total2').hidden=!T;barra($('banio'),[T],365);$('datos').replaceChildren(...[`${T} de 365 dibujos`,comod(R.com),R.m>R.n?`Mejor racha: ${enDias(R.m)}`:'',q?`${q} ${q===1?'cuaderno completado':'cuadernos completados'}`:''].filter(Boolean).map(t=>{const s=document.createElement('span');s.textContent=t;return s}));
  [...$('libs').children].forEach((b,k)=>{const m=$('est').children[k].firstChild,c=b.firstChild,n=count(k),de=DIAS(k),li=n===de;c.style.backgroundImage=m.style.backgroundImage;c.classList.toggle('foto',m.classList.contains('foto'));c.classList.toggle('lista',li);barra(b.children[1],[n],de);b.children[2].textContent=li?'Completado':`${n} de ${de}`;b.ariaLabel=`${M[k].n}, ${n} de ${de} dibujos${li?', completado':''}`})}
export function entrar(k,p){RUTA.elige();document.documentElement.classList.add('app');st.sure=false;const D2=dos()&&!quieto()&&p>=0;if(!D2){ir(k,p);dock.elige(k)}scrollTo(0,0);
  if(!quieto())$('hoy').animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});if(D2)voltea(k,p,false,true,180);else if(!quieto())abrir(giro(k),200);$('casa').focus({preventScroll:true});$('casa').blur()}
export function volverInicio(){RUTA.elige();panel(false);rpanel(false);mpanel(false);menu(false);limpiar();document.documentElement.classList.remove('app');portada();RUTA.anota();scrollTo(0,0);$('entra').focus({preventScroll:true});if(!quieto())$('ini').animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'})}
// de 20 a 24, si hoy no se marcó ningún dibujo, muestra cuánto queda del día
export let diaR;
export let relo=0;
export function cuenta(){clearTimeout(relo);const n=new Date(),h=dia(n.getTime());if(h!==diaR){diaR=h;G.rMemo=null;if(!busy)draw()}
  const v=G.ready&&!!hoyP()&&n.getHours()>=20&&!racha().s.has(h);$('resta').hidden=$('rest').hidden=$('rar').hidden=!v;
  if(v){const q=Math.max(0,Math.ceil((new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n)/1000)),z=x=>String(x).padStart(2,'0'),a=Math.floor(q/3600),m=Math.floor(q/60)%60,l=a?`${a} h ${z(m)} min`:m?`${m} min`:'menos de 1 min';$('resta').querySelector('b').textContent=`${a}:${z(m)}:${z(q%60)}`;$('rest').textContent=a?`${a} h ${z(m)}`:m?`${m} min`:`${q} s`;$('rar').textContent=`${a===1&&!m?'Queda':'Quedan'} ${l} para dibujar hoy.`;$('rab').ariaLabel=$('rab').title=`Racha: ${enDias(racha().n)}. Quedan ${l} para dibujar hoy`}
  relo=setTimeout(cuenta,1010-n.getMilliseconds())}

export function inicia(){
PROPIA=LINK;
$('rech').onchange=()=>{recu();apple()};
$('reci').hidden=!/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
recu();
apple();
$('entra').onclick=()=>entrar(...destino());
$('irlib').onclick=()=>$('bib').scrollIntoView({behavior:quieto()?'instant':'smooth'});
$('libs').onclick=e=>{const b=e.target.closest('button');if(b){const k=+b.dataset.k,h=hoyP();entrar(k,h&&h[0]===k?h[1]:libre(k))}};
$('casa').onclick=volverInicio;
}

export function inicia2(){
diaR=dia(Date.now());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)cuenta()});
// en el inicio las flechas no pasan páginas escondidas
addEventListener('keydown',e=>{if(!enApp()&&/^Arrow(Left|Right)$/.test(e.key))e.stopImmediatePropagation()},true);
}
