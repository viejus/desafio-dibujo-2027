// Copia de seguridad
import {DIAS,$,enApp,G} from './base.js';
import {D,ten,fotos,busy,save} from './estado.js';
import {quieto,draw} from './cuaderno.js';
import {puedeMandar,baja,manda} from './lamina.js';
import {portada} from './inicio.js';
import {NU} from './cuenta.js';

export let LINK;
// copia de seguridad: un código de texto con día, categoría y fecha de cada dibujo, sin fotos
export let DIA0;
export const suma=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))%46656;return h.toString(36).padStart(3,'0')};
export const b36=n=>n.toString(36).padStart(2,'0');
export function codigo(){let t='';D.forEach((d,k)=>Object.entries(d.done).forEach(([p,e])=>{const f=new Date(e.at>1e12?e.at:Date.now()),q=Math.round((Date.UTC(f.getFullYear(),f.getMonth(),f.getDate())-DIA0)/864e5);t+=b36(k*31+ +p)+((d.pick[p]??5)+(e.ay?7:0)).toString(36)+b36(Math.max(0,Math.min(1295,q)))}));
  const l=D.map(d=>/^https:\/\/\S+$/.test(d.board)?d.board:''),h=l.some(Boolean)?[...new TextEncoder().encode(l.join(' '))].map(x=>x.toString(16).padStart(2,'0')).join(''):'0',c=(t||'0')+'-'+h;return`DIBUJO2027-${c}-${suma(c)}`}
export function leeCodigo(x){const m=x.replace(/\s+/g,'').match(/DIBUJO2027-([0-9a-z]+)-([0-9a-f]+)-([0-9a-z]{3})/i);if(!m)return null;const[t,h,z]=m.slice(1).map(a=>a.toLowerCase());if(suma(t+'-'+h)!==z||t!=='0'&&t.length%5)return null;const o=[];if(t!=='0')for(let i=0;i<t.length;i+=5){const n=parseInt(t.slice(i,i+2),36),c=parseInt(t[i+2],36),q=parseInt(t.slice(i+3,i+5),36),k=Math.floor(n/31),p=n%31;if(k>11||p>=DIAS(k)||c>13)return null;const u=new Date(DIA0+q*864e5);o.push({k,p,i:c%7,ay:c>6,at:new Date(u.getUTCFullYear(),u.getUTCMonth(),u.getUTCDate(),12).getTime()})}
  let l=[];if(h!=='0')try{l=new TextDecoder().decode(new Uint8Array(h.match(/../g).map(a=>parseInt(a,16)))).split(' ')}catch(e){}return{o,l}}
export const ultima=()=>{try{const u=JSON.parse(localStorage.getItem('doce-copia'));return u&&u.t?u:null}catch(e){return null}};
export const sinCopia=()=>NU.dentro?0:Math.max(0,ten()-(ultima()?.n||0));
export function verCopia(){const u=ultima(),n=ten();$('coco').disabled=$('coar').disabled=!n;$('cofe').textContent=!n?'':u?`Última copia: ${new Date(u.t).toLocaleDateString('es-AR',{day:'numeric',month:'long'})}, con ${u.n} ${u.n===1?'dibujo':'dibujos'}.`:'Todavía no hiciste ninguna copia.'}
export async function copiaCodigo(t,txt){const c=codigo(),n=ten();let ok=true;try{await navigator.clipboard.writeText(c)}catch(e){ok=false}if(ok){try{localStorage.setItem('doce-copia',JSON.stringify({n,t:Date.now()}))}catch(e){}t.textContent='Código copiado';clearTimeout(t.t);t.t=setTimeout(()=>t.textContent=txt,2500);$('coma').hidden=true}verCopia();return ok}
export const muestraCodigo=()=>{$('coma').value=codigo();$('coma').hidden=false;$('coma').focus();$('coma').select()};
export const irCopia=()=>{if(enApp())$('casa').click();requestAnimationFrame(()=>$('copia').scrollIntoView({behavior:quieto()?'auto':'smooth',block:'center'}))};
// archivo: 8 letras de marca, largo del índice, índice en JSON y las fotos una atrás de otra
export const MARCA='DIBUJO27';
export const marcaCopia=()=>{try{localStorage.setItem('doce-copia',JSON.stringify({n:ten(),t:Date.now()}))}catch(e){}verCopia()};
export async function archivo(){const F=[],m=D.map(d=>{const c=JSON.parse(JSON.stringify(d));for(const e of Object.values(c.done))if(e.photo)e.photo=fotos[e.photo]?F.push(fotos[e.photo])-1:undefined;return c}),B=await Promise.all(F.map(u=>fetch(u).then(r=>r.blob()))),j=new TextEncoder().encode(JSON.stringify({v:1,m,f:B.map(b=>b.size)})),l=new Uint8Array(4);new DataView(l.buffer).setUint32(0,j.length);const h=new Date();return new File([MARCA,l,j,...B],`dibujo-2027-copia-${h.getFullYear()}-${String(h.getMonth()+1).padStart(2,'0')}-${String(h.getDate()).padStart(2,'0')}.dibujo`,{type:'application/octet-stream'})}

export function inicia(){
LINK=(location.origin+location.pathname).replace(/index\.html$/,'');
DIA0=Date.UTC(2026,11,1);
$('coco').onclick=async()=>{if(!await copiaCodigo($('coco').children[1],'Copiar código'))muestraCodigo()};
$('hecr').children[1].onclick=async()=>{if(!await copiaCodigo($('hecr').children[1],'Copiar código')){$('hec').close();irCopia();muestraCodigo()}};
$('avc').onclick=()=>NU.abre('crear');
$('coar').onclick=async()=>{const t=$('coar').children[1];if($('coar').ariaBusy==='true')return;$('coar').ariaBusy='true';t.textContent='Armando el archivo…';try{const f=await archivo();if(matchMedia('(pointer:coarse)').matches&&puedeMandar(f)?await manda(f):(baja(f),true))marcaCopia()}catch(e){$('cofe').textContent='No se pudo armar el archivo. Probá de nuevo.'}t.textContent='Guardar archivo';$('coar').ariaBusy='false'};
$('coel').onclick=()=>$('cofi').click();
$('cofi').onchange=async()=>{const f=$('cofi').files[0],no=t=>$('cono').textContent=t;$('cofi').value='';if(!f||!G.ready||busy)return;if(!G.assets){no('No se pudo guardar en este navegador.');return}no('Leyendo el archivo…');let o,z;
  try{if(await f.slice(0,8).text()!==MARCA)throw 0;const l=new DataView(await f.slice(8,12).arrayBuffer()).getUint32(0);o=JSON.parse(await f.slice(12,12+l).text());z=12+l;if(o.v!==1||o.m.length!==12||z+o.f.reduce((a,b)=>a+b,0)!==f.size)throw 0}catch(e){no('Ese archivo no es una copia del desafío o está incompleto.');return}
  const en=o.f.map(n=>{const a=z;z+=n;return a});let n=0,q=0,mal=false;
  for(let k=0;k<12&&!mal;k++){const d=o.m[k],N={};for(const[p,e]of Object.entries(d.done||{})){if(!(+p>=0&&+p<DIAS(k))||!Number.isFinite(e.at))continue;const y=D[k].done[p];if(y&&(y.photo||e.photo==null))continue;const c={at:y?y.at:e.at};if(y?y.ay:e.ay)c.ay=1;try{if(Number.isInteger(e.photo)&&o.f[e.photo])c.photo=(await G.assets.upload(f.slice(en[e.photo],en[e.photo]+o.f[e.photo],'image/jpeg'))).id}catch(x){mal=true;break}if(y&&!c.photo)continue;N[p]=c;y?q++:n++}
    const b=typeof d.board==='string'&&/^https:\/\//.test(d.board)&&!D[k].board?d.board:'';if(!Object.keys(N).length&&!b)continue;if(await save(k,t=>{for(const p in N){if(!t.done[p]){const i=d.pick?.[p];t.pick[p]=Number.isInteger(i)&&i>=0&&i<7?i:5}t.done[p]=N[p]}if(b)t.board=b})===false)mal=true}
  G.rMemo=null;draw();portada();const x=[n?`${n} ${n===1?'dibujo':'dibujos'}`:'',q?`${q} ${q===1?'foto que faltaba':'fotos que faltaban'}`:''].filter(Boolean).join(' y ');no(mal?'No se pudo guardar todo. Puede que falte espacio en el teléfono.':x?`Se recuperó: ${x}.`:'Ya tenías todo lo que trae este archivo.')};
$('core').onclick=()=>{const f=$('cofo');f.hidden=!f.hidden;$('core').ariaExpanded=String(!f.hidden);if(!f.hidden)$('cote').focus()};
$('cofo').onsubmit=async e=>{e.preventDefault();if(!G.ready||busy)return;const r=leeCodigo($('cote').value),no=t=>$('cono').textContent=t;if(!r){no($('cote').value.trim()?'El código está incompleto o tiene un error. Copialo de nuevo, entero.':'Falta pegar el código.');return}
  let n=0,mal=false;for(let k=0;k<12;k++){const q=r.o.filter(a=>a.k===k&&!D[k].done[a.p]),l=/^https:\/\//.test(r.l[k]||'')&&!D[k].board?r.l[k]:'';if(!q.length&&!l)continue;if(await save(k,d=>{for(const a of q){d.pick[a.p]=a.i;d.done[a.p]=a.ay?{at:a.at,ay:true}:{at:a.at}}if(l)d.board=l})===false){mal=true;break}n+=q.length}
  G.rMemo=null;draw();portada();verCopia();no(mal?'No se pudo guardar en este navegador.':n?`Se ${n===1?'recuperó 1 dibujo':`recuperaron ${n} dibujos`}. El código no trae las fotos: podés volver a subirlas en cada página.`:'Ya tenías todo lo que trae este código.');if(!mal)$('cote').value=''};
}
