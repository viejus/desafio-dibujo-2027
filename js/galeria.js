// Galería y buscador
import {$,chip,DIAS} from './base.js';
import {M,TOP,ficha} from './ideas.js';
import {futuro,D,count,ten,idea} from './estado.js';
import {porTema} from './tapas.js';
import {racha,enDias} from './racha.js';
import {url,conFoto,verDibujos} from './visor.js';
import {lamina} from './lamina.js';
import {entrar} from './inicio.js';

/* inicio */
export let mesG=0;
export let IDX=null;
export function galeria(){const L=conFoto().sort((a,b)=>D[b[0]].done[b[1]].at-D[a[0]].done[a[1]].at||b[0]-a[0]||b[1]-a[1]),T=ten(),fin=T&&(T===365||new Date().getFullYear()>2027);
  $('gal').hidden=!L.length;$('gtod').children[1].textContent=`Ver todos (${L.length})`;if(L.length){mesG=L[0][0];$('glam').children[1].textContent=`Lámina de ${M[mesG].n.toLowerCase()}`}
  const f=L.slice(0,6).map(a=>a.join()).join('|')+L.slice(0,6).map(([k,p])=>D[k].done[p].photo);if($('gfotos').f!==f){$('gfotos').f=f;$('gfotos').replaceChildren(...L.slice(0,6).map(([k,p],i)=>{const b=document.createElement('button'),h=document.createElement('i'),s=document.createElement('b'),t=document.createElement('span');h.style.backgroundImage=`url("${url(D[k].done[p])}")`;s.textContent=idea(k,p).t;t.textContent=`${p+1} de ${M[k].n.toLowerCase()}`;s.style.display=t.style.display='block';t.style.fontWeight=400;b.append(h,s,t);b.onclick=()=>verDibujos(L,i);return b}))}
  $('fin').hidden=!fin;if(fin){const N=TOP.map(()=>0);for(let k=0;k<12;k++)porTema(k).forEach((n,i)=>N[i]+=n);const m=Array.from({length:12},(_,k)=>count(k)),i=N.indexOf(Math.max(...N)),q=m.indexOf(Math.max(...m));$('fint').textContent=T===365?'Completaste el año':'Tu 2027';$('fdat').replaceChildren(...[['Dibujos',T],['Mejor racha',enDias(racha().m)],['Categoría más elegida',TOP[i][0]],['Mes con más dibujos',M[q].n]].map(([a,b])=>{const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=b;d.append(t,v);return d}))}}
export const llano=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export function inicia(){
$('gtod').onclick=()=>verDibujos(conFoto(),0);
$('glam').onclick=()=>lamina('mes',mesG);
$('q').oninput=()=>{$('qx').hidden=!$('q').value;const q=llano($('q').value.trim()),R=$('qr');if(q.length<2){R.replaceChildren();$('qn').textContent='';R.hidden=$('qn').hidden=true;return}
  IDX??=M.flatMap((_,k)=>Array.from({length:DIAS(k)},(_,p)=>ficha(k,p).slice(0,6).map((o,i)=>{const t=o.t+(i===4?': '+o.h.slice(10,-1):'');return{k,p,i,t,z:llano(t)}})).flat());
  const X=IDX.filter(o=>o.z.includes(q)&&!futuro(o.k,o.p)).sort((a,b)=>b.z.startsWith(q)-a.z.startsWith(q)||a.k-b.k||a.p-b.p);R.hidden=$('qn').hidden=false;$('qn').textContent=X.length?X.length>8?`${X.length} ideas. Se muestran las primeras 8.`:X.length===1?'1 idea.':`${X.length} ideas.`:'Ninguna idea de los días abiertos con esas palabras.';
  R.replaceChildren(...X.slice(0,8).map(o=>{const l=document.createElement('li'),b=document.createElement('button'),d=document.createElement('span'),s=document.createElement('small');s.textContent=`${TOP[o.i][0]}, ${o.p+1} de ${M[o.k].n.toLowerCase()}`;d.append(o.t,s);b.append(chip(o.i),d);b.onclick=()=>entrar(o.k,o.p);l.append(b);return l}))};
$('qx').onclick=()=>{$('q').value='';$('q').oninput();$('q').focus()};
$('q').onkeydown=e=>{if(e.key==='Escape'&&$('q').value){e.preventDefault();$('qx').click()}};
$('qf').onsubmit=e=>{e.preventDefault();$('qr').querySelector('button')?.focus()};
}
