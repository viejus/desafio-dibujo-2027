// Racha y comodines
import {G,ic,$} from './base.js';
import {D} from './estado.js';
import {barra} from './tapas.js';

// racha: días seguidos del calendario con al menos un dibujo marcado; hoy todavía sin dibujar no la corta
export const dia=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
// se gana un comodín cada 7 días dibujados sin cortar, hasta tener 2. Un día sin dibujo gasta uno y la racha sigue, sin sumar. Todo sale de las fechas guardadas
export function racha(){if(G.rMemo)return G.rMemo;queueMicrotask(()=>G.rMemo=null);const s=new Set;D.forEach(d=>Object.values(d.done).forEach(e=>{if(e.at>1e12)s.add(dia(e.at))}));const h=dia(Date.now()),cub=new Set;let n=0,m=0,com=0;
  if(s.size)for(let i=Math.min(...s),f=Math.max(h,...s);i<=f;i++){if(s.has(i)){n++;m=Math.max(m,n);if(n%7===0)com=Math.min(2,com+1)}else if(i<h){if(com&&n){com--;cub.add(i)}else n=0}}
  return G.rMemo={s,h,n,m,com,cub}}
export const semana=el=>{const{s,h,cub}=racha(),l=h-(h+3)%7;el.replaceChildren(...['L','M','X','J','V','S','D'].map((t,i)=>{const e=document.createElement('li'),c=document.createElement('i'),o=s.has(l+i),b=cub.has(l+i);e.className=(o?'si ':b?'co ':'')+(l+i===h?'hoy':'');if(o||b)c.append(ic(o?'check':'shield'));e.ariaLabel=`${['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'][i]}${o?', dibujaste':b?', cubierto con un comodín':''}`;e.append(t,c);return e}))};
export const METAS=[3,7,14,30,50,75,100,150,200,250,300,365];
export const meta=(b,t)=>{const{n}=racha(),q=METAS.find(x=>x>n)||n,a=METAS.filter(x=>x<=n).pop()||0;barra(b,[n-a],Math.max(1,q-a));t.textContent=q===n?'Un año entero de racha.':`${q-n===1?'Falta 1 día':`Faltan ${q-n} días`} para la racha de ${q}`};
export const comod=c=>c?c===1?'1 comodín':`${c} comodines`:'';
export const enDias=n=>`${n} ${n===1?'día':'días'}`;
export function rachas(){const{s,h,n,m,com}=racha(),ya=s.has(h);$('rab').children[1].textContent=n;$('rab').classList.toggle('si',ya);$('rab').ariaLabel=$('rab').title=`Racha: ${enDias(n)}`;$('rat').textContent=n?`Racha de ${enDias(n)}`:'Sin racha';
  $('rah').textContent=ya?'Hoy ya dibujaste.':n?'Falta el dibujo de hoy para mantenerla.':'Empieza el día que marques un dibujo.';$('ram2').textContent=`Mejor racha: ${enDias(m)}`+(com?`. Tenés ${comod(com)}.`:'');$('ray').hidden=!s.size||s.has(h-1);
  semana($('ras'))}
