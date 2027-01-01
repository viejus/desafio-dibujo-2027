// Aviso, instalar, comentarios e invitar
import {$} from './base.js';
import {LINK} from './copia.js';



export function inicia(){
// «Más»: cada fila abre lo suyo encima de la lista, así «atrás» vuelve a ella
$('mas').onclick=()=>{document.querySelector('[data-abre=dins]').hidden=$('ins').hidden;$('invl').hidden=true;$('mm').showModal()};
$('mm').addEventListener('click',e=>{const b=e.target.closest('[data-abre]');if(!b)return;const d=b.dataset.abre;
  if(d==='dcomo'){$(d).querySelector('ol')?.remove();$(d).append($('como').querySelector('ol').cloneNode(true))}$(d).showModal()});
for(const d of document.querySelectorAll('.hja')){d.querySelector('.cx').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})}
// aviso: se cierra una vez y no vuelve en este navegador
{const A=$('aviso'),mide=()=>document.documentElement.style.setProperty('--ban',(A.hidden?0:A.offsetHeight)+'px');let visto=false;try{visto=localStorage.getItem('doce-aviso')==='1'}catch(_){}
A.hidden=visto;mide();addEventListener('resize',mide);
$('avx').onclick=()=>{A.hidden=true;try{localStorage.setItem('doce-aviso','1')}catch(_){}mide();$('volver').hidden?$('azar').focus({preventScroll:true}):$('volver').focus({preventScroll:true})}}
}

export function inicia2(){
// instalar: Android y Chrome avisan cuándo se puede; en iPhone se hace a mano
{const pr=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;let ev=null;
if(!pr&&ios){$('ins').hidden=false;$('inst').textContent='En Safari, tocá Compartir y después "Agregar a inicio". Hacelo antes de empezar: la app guarda su propio progreso, aparte del de Safari. Si ya empezaste, creá una cuenta y entrá con ella en la app.'}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();if(pr)return;ev=e;$('ins').hidden=$('insb').hidden=false;$('inst').textContent='Queda con su ícono, se abre a pantalla completa y funciona sin conexión.'});
$('insb').onclick=async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;$('ins').hidden=true};addEventListener('appinstalled',()=>$('ins').hidden=true)}
if('serviceWorker'in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
// comentarios: no hay servidor, así que salen por WhatsApp con los datos del teléfono para poder reproducir el problema
{const u=navigator.userAgent,so=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'iPad':/Android/.test(u)?'Android':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':/Linux/.test(u)?'Linux':'otro sistema',ve=(/iPhone|iPad/.test(u)?u.match(/OS (\d+[_\d]*)/)?.[1].replace(/_/g,'.'):u.match(/Android ([\d.]+)/)?.[1])||'',na=/Edg/.test(u)?'Edge':/CriOS|Chrome/.test(u)?'Chrome':/FxiOS|Firefox/.test(u)?'Firefox':/Safari/.test(u)?'Safari':'otro navegador';
const da=()=>`${so}${ve?' '+ve:''}, ${matchMedia('(display-mode:standalone)').matches||navigator.standalone===true?'app instalada':na}, pantalla de ${innerWidth} × ${innerHeight}`,ar=()=>`Desafío de dibujo 2027\n${$('cof').elements.cot.value}: ${$('cox').value.trim()}\n\n(${da()})`,hay=()=>{if($('cox').value.trim()){$('coe').textContent='';return true}$('coe').textContent='Falta escribir el comentario.';$('cox').focus();return false},di=()=>$('coi').textContent=`El mensaje incluye: ${da()}.`;
di();addEventListener('resize',di);$('cox').oninput=()=>$('coe').textContent='';
$('cof').onchange=()=>$('cox').placeholder={'Algo no anda':'Qué pasó y en qué pantalla','Una idea':'Qué agregarías, sacarías o cambiarías'}[$('cof').elements.cot.value]||'';
$('cof').onsubmit=e=>{e.preventDefault();if(!hay())return;const a=document.createElement('a');a.href='https://wa.me/?text='+encodeURIComponent(ar());a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
$('cob').onclick=async()=>{if(!hay())return;try{await navigator.clipboard.writeText(ar());$('coe').textContent='Comentario copiado.'}catch(e){$('coe').textContent='No se pudo copiar. Seleccioná el texto a mano.'}}}
$('invb').onclick=async()=>{const t=$('invb').querySelector('b');try{await navigator.clipboard.writeText(LINK);t.textContent='Link copiado';clearTimeout(t.t);t.t=setTimeout(()=>t.textContent='Invitar a dibujar',2500)}catch(e){$('invl').value=LINK;$('invl').hidden=false;$('invl').focus();$('invl').select()}};
}
