// El progreso en memoria y en el dispositivo
import {G,DIAS,$} from './base.js';
import {M,ficha,fant} from './ideas.js';
import {draw} from './cuaderno.js';
import {NU} from './cuenta.js';

export let D;
export const st={k:null,p:null};
export const fotos={};
export let busy=false;
export const dos=()=>innerWidth>=900;
export const id=k=>String(k+1).padStart(2,'0');
export const count=k=>Object.keys(D[k].done).filter(i=>i<DIAS(k)).length;
export const ten=()=>{let s=0;for(let k=0;k<12;k++)s+=count(k);return s};
// lo dibujado antes de las fichas conserva su consigna original
export const idea=(k,p)=>{const i=D[k].pick[p];if(i!=null)return{i,...ficha(k,p)[i]};if(D[k].done[p])return{i:5,...fant(D[k].custom[p]||M[k].p[D[k].swap[p]??p])};return null};
export const say=t=>$('nota').textContent=t;
// una página se abre el día que le toca: antes no muestra ideas ni deja subir. Lo ya hecho se ve siempre
export const futuro=(k,p)=>p>=0&&p<DIAS(k)&&!D[k].done[p]&&new Date(2027,k,p+1)>Date.now();
export function hoyK(){const n=new Date(),y=n.getFullYear(),m=n.getMonth();if(y<2027)return 0;if(y===2027)return m;
  for(let k=0;k<12;k++)if(count(k)<DIAS(k))return k;return 11}
export const titulo=(i,o)=>o.t+(i===4?': '+o.h.slice(10,-1):'');
export const hoyP=()=>{const n=new Date();return n.getFullYear()===2027?[n.getMonth(),n.getDate()-1]:null};
export function libre(k,from=0){const T=DIAS(k);for(let i=0;i<T;i++){const p=(from+i)%T;if(!D[k].done[p])return p}return from%T}
// una escritura por vez; si falla, vuelve atrás y lo dice
export async function save(k,fn){
  if(!G.ready||busy)return false;busy=true;const old=JSON.stringify(D[k]);fn(D[k]);draw();
  try{if(G.col)await G.col.doc(id(k)).set(JSON.parse(JSON.stringify(D[k])));NU.cambio();return true}
  catch(e){D[k]=JSON.parse(old);say('No se pudo guardar. Probá de nuevo.');return false}
  finally{busy=false;draw()}
}

export function inicia(){
D=Array.from({length:12},()=>({done:{},pick:{},swap:{},custom:{},board:''}));
addEventListener('resize',()=>{if(G.eraDos!==null&&G.eraDos!==dos()&&st.k!=null)draw();G.eraDos=dos()});
}
