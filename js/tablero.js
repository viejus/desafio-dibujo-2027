// Tablero de referencias
import {$,G} from './base.js';
import {D,st,save} from './estado.js';
import {draw} from './cuaderno.js';

/* tablero: un solo campo; el botón depende de si lo escrito ya está guardado */
export function campo(){const v=$('tab').value.trim(),g=D[st.k].board,igual=v===g;$('xtab').hidden=!$('tab').value;$('atab').hidden=!(g&&igual);$('utab').hidden=st.quitado==null||!!v;$('gtab').hidden=!!(g&&igual)||!$('utab').hidden;$('gtab').disabled=!G.ready||igual}
export async function tablero(v){const k=st.k,antes=D[k].board;if(!await save(k,d=>{d.board=v})){if(k===st.k)$('tabn').textContent='No se pudo guardar. Probá de nuevo.';return}
  if(k!==st.k)return;st.quitado=v?null:antes||null;$('tab').value=st.tv=v;$('tabn').textContent=v?'':'Link quitado.';draw();if(!$('tabp').hidden)$(v?'atab':'tab').focus()}
export const panel=(ab,foco)=>{if($('tabp').hidden===!ab)return;$('tabp').hidden=!ab;$('tabb').ariaExpanded=ab;if(ab)($('atab').hidden?$('tab'):$('atab')).focus({preventScroll:true});else{if(D[st.k].board)$('tab').value=D[st.k].board;st.quitado=null;$('tabn').textContent='';campo();if(foco)$('tabb').focus()}};

export function inicia(){
$('tabf').onsubmit=e=>{e.preventDefault();const v=$('tab').value.trim();if(!G.ready||v===D[st.k].board)return;
  if(v&&!/^https:\/\/([\w-]+\.)*(pinterest\.[a-z.]+|pin\.it)\//i.test(v)){$('tabn').textContent='Pegá un link de Pinterest que empiece con https://';$('tab').focus();return}
  tablero(v)};
$('xtab').onclick=()=>{if(D[st.k].board&&G.ready)tablero('');else{$('tab').value='';$('tabn').textContent='';campo();$('tab').focus()}};
$('utab').onclick=()=>tablero(st.quitado);
$('tabb').onclick=()=>panel($('tabp').hidden);
addEventListener('pointerdown',e=>{if(!$('tabm').contains(e.target))panel(false)});
$('tabm').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')panel(false,true)});
$('tab').oninput=()=>{$('tabn').textContent='';campo()};
}
