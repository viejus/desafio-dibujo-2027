// Direcciones: cada pantalla tiene la suya, con #/ porque GitHub Pages no reescribe rutas
import {$,DIAS,enApp} from './base.js';
import {M} from './ideas.js';
import {st} from './estado.js';
import {ir,mpanel,rpanel} from './cuaderno.js';
import {panel} from './tablero.js';
import {entrar,volverInicio} from './inicio.js';
import {NU} from './cuenta.js';

// direcciones: cada pantalla tiene la suya, con #/ porque GitHub Pages no reescribe rutas
export let RUTA;

export function inicia(){
RUTA=(()=>{
  const TITULO=document.title,meses=M.map(m=>m.n.toLowerCase());let viva=false,anotado=false,agrega=false,yendo=false,abiertas=[],cuenta=[];
  // pantallas de cuenta: dirección y título. El código de recuperación no está: no tiene dirección, no se puede volver
  const CUENTA={crear:['crear-cuenta','Crear cuenta'],entrar:['entrar','Entrar'],olvide:['recuperar','Recuperar cuenta'],codviejo:['recuperar/codigo','Recuperar cuenta'],email:['cuenta/email','Agregar email'],cuenta:['cuenta','Tu cuenta'],clave:['cuenta/clave','Cambiar contraseña'],nuevo:['cuenta/codigo','Código de recuperación'],borrar:['cuenta/borrar','Borrar cuenta']};
  // cada diálogo abierto suma una entrada, así «atrás» lo cierra antes de cambiar de pantalla. La de la cuenta se trata aparte
  const DIALOGOS=[...document.querySelectorAll('dialog:not(#acc)')],nivel=()=>history.state?.c||[];
  const capas=()=>{abiertas=[...abiertas.filter(d=>d.open),...DIALOGOS.filter(d=>d.open&&!abiertas.includes(d))];return abiertas.map(d=>d.id)};
  history.scrollRestoration='manual';
  // null si la dirección no existe
  const lee=h=>{if(h===''||h==='#'||h==='#/')return{};const v=Object.keys(CUENTA).find(v=>h==='#/'+CUENTA[v][0]);if(v)return{v};const[,m,r,...mas]=h.split('/'),k=meses.indexOf(m);if(h[1]!=='/'||k<0||mas.length)return null;
    const p=r===undefined?-1:r==='resumen'?DIAS(k):/^[1-9]\d?$/.test(r)&&r<=DIAS(k)?r-1:null;return p===null?null:{k,p}};
  const pantalla=()=>{if(!enApp())return['#/',TITULO];const{k,p}=st,m=meses[k];
    return p<0?[`#/${m}`,`${M[k].n} · ${TITULO}`]:p===DIAS(k)?[`#/${m}/resumen`,`Resumen de ${m} · ${TITULO}`]:[`#/${m}/${p+1}`,`${p+1} de ${m} · ${TITULO}`]};
  // deja el historial como la pantalla: una entrada por lugar y, encima, una por cada diálogo
  const escribe=()=>{anotado=false;if(yendo)return;const[u,t]=pantalla(),hay=nivel(),va=[...cuenta.map(v=>'c:'+v),...capas()];let j=0;while(j<hay.length&&j<va.length&&hay[j]===va[j])j++;
    const C=CUENTA[cuenta[cuenta.length-1]];document.title=C?`${C[1]} · ${TITULO}`:t;
    if(hay.length>j){yendo=true;history.go(j-hay.length);return}
    if(!j&&location.hash!==u)history[agrega?'pushState':'replaceState']({c:[]},'',u);
    for(let i=j;i<va.length;i++){const x=va[i].startsWith('c:')&&CUENTA[va[i].slice(2)];history.pushState({c:va.slice(0,i+1)},'',x?'#/'+x[0]:u)}
    agrega=false};
  const anota=()=>{if(viva&&!anotado){anotado=true;queueMicrotask(escribe)}};
  const aplica=()=>{const r=lee(location.hash);if(r&&r.v)NU.ruta(r.v);else if(!r||r.k===undefined){if(enApp())volverInicio()}else if(!enApp())entrar(r.k,r.p);else if(r.k!==st.k||r.p!==st.p){mpanel(false);panel(false);rpanel(false);ir(r.k,r.p)}agrega=false;anota()};
  const inicial=lee(location.hash);
  addEventListener('popstate',()=>{if(yendo){yendo=false;anota();return}
    const c=nivel();capas();for(const d of[...abiertas].reverse())if(!c.includes(d.id)&&d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close();
    // cuenta: se cierra el diálogo o se vuelve a la pantalla anterior
    const va=cuenta[cuenta.length-1],vs=c.filter(x=>x.startsWith('c:')).map(x=>x.slice(2)),ult=vs[vs.length-1],A=$('acc');
    if(va&&!ult){if(A.dispatchEvent(new Event('cancel',{cancelable:true})))A.close()}
    else if(ult&&ult!==va&&va!=='codigo'&&ult!=='codigo'&&!A.querySelector('.ir[aria-busy=true]')){cuenta=vs;NU.ruta(ult)}
    if(c.length)anota();else aplica()});
  const mira=new MutationObserver(anota);DIALOGOS.forEach(d=>mira.observe(d,{attributeFilter:['open']}));
  return{anota,
    // antes de ir a un día, un mes o una pantalla: queda en el historial. Sin esto, la entrada se reemplaza
    elige(){agrega=true;anota()},
    // lo que hay que dibujar al abrir, según la dirección
    abre(){const r=lee(location.hash);return r&&r.k!==undefined?{...r,app:true}:null},
    // la cuenta abre o cambia de pantalla; sin vista, se cerró
    cuenta(v){if(!v)cuenta=[];else if(v==='codigo')cuenta=[v];else{if(cuenta[0]==='codigo')cuenta=[];const i=cuenta.indexOf(v);if(i<0)cuenta.push(v);else cuenta.length=i+1}anota()},
    arranca(){const r=inicial;viva=true;
      // con un timer en marcha, gana el timer
      if(r&&r.v&&!document.querySelector('dialog[open]')){cuenta=nivel().filter(x=>x.startsWith('c:')&&x!=='c:codigo').map(x=>x.slice(2));NU.ruta(r.v)}
      escribe()}}})();
}
