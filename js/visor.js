// Los dibujos a pantalla completa
import {$,DIAS} from './base.js';
import {M,TOP} from './ideas.js';
import {fotos,idea,D,st} from './estado.js';
import {quieto,ir} from './cuaderno.js';

// visor: todos los dibujos con foto, en orden, a pantalla completa
export let vis=[];
export let vi=0;
export const url=e=>fotos[e.photo]||'';
export const rotula=()=>{const[k,p]=vis[vi],x=idea(k,p);$('vtit').textContent=x.t;$('vsub').textContent=`${p+1} de ${M[k].n.toLowerCase()}, ${TOP[x.i][0].toLowerCase()}`;$('vnum').textContent=`${vi+1} de ${vis.length}`;$('vant').disabled=!vi;$('vsig').disabled=vi===vis.length-1};
export const lleva=(i,suave)=>{const c=$('tira').children[i];if(c)$('tira').scrollTo({left:c.offsetLeft-$('tira').offsetLeft,behavior:suave&&!quieto()?'smooth':'instant'})};
export const pasaV=d=>{const i=vi+d;if(i<0||i>=vis.length)return;vi=i;rotula();lleva(i,true)};
export let vuelta=null;
export function conFoto(t){const r=[];D.forEach((d,k)=>Object.keys(d.done).map(Number).sort((a,b)=>a-b).forEach(p=>{if(d.done[p].photo&&p<DIAS(k)&&(t==null||idea(k,p).i===t))r.push([k,p])}));return r}
export function verDibujos(l,i,hoja){if(i<0||!l.length)return;vis=l;vi=i;vuelta=hoja?null:scrollY;
  $('tira').replaceChildren(...vis.map(([k,p])=>{const c=document.createElement('div'),i=document.createElement('img');i.loading='lazy';i.alt=idea(k,p).t;i.src=url(D[k].done[p]);c.append(i);return c}));
  rotula();$('visor').showModal();lleva(vi)}

export function inicia(){
$('ver').onclick=()=>{const l=conFoto();verDibujos(l,l.findIndex(([k,p])=>k===st.k&&p===st.p),true)};
$('tira').addEventListener('scroll',()=>{const T=$('tira'),i=Math.round(T.scrollLeft/T.clientWidth);clearTimeout(T.t);T.t=setTimeout(()=>{if($('visor').open&&vis[i]&&i!==vi){vi=i;rotula()}},90)});
addEventListener('resize',()=>{if($('visor').open)lleva(vi)});
$('vant').onclick=()=>pasaV(-1);
$('vsig').onclick=()=>pasaV(1);
$('vx').onclick=()=>$('visor').close();
addEventListener('keydown',e=>{if(!$('visor').open||$('lam').open)return;if(e.key==='ArrowLeft'){e.preventDefault();pasaV(-1)}if(e.key==='ArrowRight'){e.preventDefault();pasaV(1)}});
// si se abrió desde la hoja, al cerrar el cuaderno queda en el dibujo que estabas mirando
$('visor').addEventListener('close',()=>{const v=vis[vi];$('tira').replaceChildren();if(vuelta!=null){scrollTo({top:vuelta,behavior:'instant'});return}if(v&&(v[0]!==st.k||v[1]!==st.p))ir(v[0],v[1]);$('ver').focus({preventScroll:true})});
}
