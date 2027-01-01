// Arranque: llama a cada parte en orden
import {inicia as inicia_ideas} from './ideas.js';
import {inicia as inicia_estado} from './estado.js';
import {inicia as inicia_tapas} from './tapas.js';
import {inicia as inicia_cuaderno,inicia2 as inicia2_cuaderno,inicia3 as inicia3_cuaderno} from './cuaderno.js';
import {inicia as inicia_visor} from './visor.js';
import {inicia as inicia_foto,inicia2 as inicia2_foto} from './foto.js';
import {inicia as inicia_tablero} from './tablero.js';
import {inicia as inicia_ajustes,inicia2 as inicia2_ajustes} from './ajustes.js';
import {inicia as inicia_lamina} from './lamina.js';
import {inicia as inicia_galeria} from './galeria.js';
import {inicia as inicia_copia} from './copia.js';
import {inicia as inicia_pila} from './pila.js';
import {inicia as inicia_logros} from './logros.js';
import {inicia as inicia_inicio,inicia2 as inicia2_inicio} from './inicio.js';
import {inicia as inicia_timer} from './timer.js';
import {inicia as inicia_cuenta} from './cuenta.js';
import {inicia as inicia_rutas} from './rutas.js';
import {$,G} from './base.js';
import {D,st,fotos,id,say,hoyK,libre} from './estado.js';
import {draw} from './cuaderno.js';
import {crVuelve} from './timer.js';
import {NU} from './cuenta.js';
import {RUTA} from './rutas.js';

inicia_ideas();
inicia_estado();
inicia_tapas();
inicia_cuaderno();
inicia_visor();
inicia2_cuaderno();
inicia_foto();
inicia_tablero();
inicia_ajustes();
inicia2_foto();
inicia_lamina();
inicia3_cuaderno();
inicia_galeria();
inicia_copia();
inicia2_ajustes();
inicia_pila();
inicia_logros();
inicia_inicio();
inicia_timer();
inicia_cuenta();
inicia2_inicio();
inicia_rutas();
async function boot(s){
  if(s&&Number.isInteger(s.k)){st.k=s.k;st.p=s.p;if(s.app)document.documentElement.classList.add('app');$('tab').value=s.tab||''}
  const kept=st.k!==null;if(!kept){st.k=hoyK();st.p=0}
  draw();
  // todo queda en el navegador de cada persona: nada se comparte entre visitantes
  try{const db=await new Promise((r,j)=>{const q=indexedDB.open('doce-cuadernos',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
    const op=(m,f)=>new Promise((r,j)=>{const t=db.transaction('kv',m),q=f(t.objectStore('kv'));t.oncomplete=()=>r(q.result);t.onerror=t.onabort=()=>j(t.error)});
    for(let k=0;k<12;k++){const v=await op('readonly',o=>o.get(id(k)));if(v)D[k]={done:v.done||{},pick:v.pick||{},swap:v.swap||{},custom:v.custom||{},board:v.board||''};
      for(const e of Object.values(D[k].done))if(e.photo){const f=await op('readonly',o=>o.get(e.photo));if(f)fotos[e.photo]=URL.createObjectURL(new Blob([f],{type:'image/jpeg'}))}}
    G.col={doc:i=>({set:v=>op('readwrite',o=>o.put(v,i))})};NU.s=await op('readonly',o=>o.get('sinc'))||null;
    G.assets={upload:async b=>{const i='foto-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),f=await b.arrayBuffer();await op('readwrite',o=>o.put(f,i));fotos[i]=URL.createObjectURL(b);return{id:i}},
      pon:async(i,b)=>{const f=await b.arrayBuffer();await op('readwrite',o=>o.put(f,i));fotos[i]=URL.createObjectURL(b)},
      delete:async i=>{await op('readwrite',o=>o.delete(i));if(fotos[i])URL.revokeObjectURL(fotos[i]);delete fotos[i]}};
    navigator.storage?.persist?.().catch(()=>{});
    G.ready=true;if(!kept&&!st.nav){st.k=hoyK();st.p=libre(st.k)}if(!$('tab').value)$('tab').value=D[st.k].board;draw();crVuelve();RUTA.arranca();NU.arranca()}
  catch(e){G.mem=G.ready=true;G.assets=null;draw();say('Este navegador no deja guardar el progreso. Las ideas funcionan igual.');RUTA.arranca()}
}
boot(RUTA.abre());
