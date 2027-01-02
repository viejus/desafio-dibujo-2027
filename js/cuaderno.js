// El cuaderno: hojas, pasar página, elegir idea
import {$,DIAS,ic,chip,G,enApp} from './base.js';
import {M,TOP,ORDEN,ficha,FILA} from './ideas.js';
import {count,D,st,fotos,busy,dos,ten,idea,futuro,titulo,hoyP,say,save,libre} from './estado.js';
import {cubierta,fir,dock,porTema,barra,etiqueta} from './tapas.js';
import {racha,rachas,dia} from './racha.js';
import {url} from './visor.js';
import {campo} from './tablero.js';
import {lamina} from './lamina.js';
import {foto0,cierre} from './logros.js';
import {portada,cuenta} from './inicio.js';
import {cronFila} from './timer.js';
import {RUTA} from './rutas.js';
import {NU} from './cuenta.js';

export let muroK=-1;
export let tapaK=-1;
// p = -1 es la tapa: empapelado del mes, o el último dibujo si ya hay fotos
export function tapar(k,p){
  const t=$('tapa');t.hidden=p>=0;$('libro').classList.toggle('tap',p<0);if(p>=0){$('libro').style.minHeight='';return}
  if(tapaK!==k){tapaK=k;t.innerHTML=cubierta(k,'tapa-p');t.ariaLabel=`Tapa del cuaderno de ${M[k].n.toLowerCase()}`}
  const u=$('est').children[k].firstChild.style.backgroundImage;t.classList.toggle('foto',!!u);t.classList.toggle('lista',count(k)===DIAS(k));t.style.backgroundImage=u;
}
export function draw(){
  const k=st.k,p=st.p,m=M[k],d=D[k],F=futuro(k,p),x=F?null:idea(k,p),h=d.done[p];
  document.documentElement.style.setProperty('--c',m.c);document.documentElement.style.setProperty('--gi',k===1||k===9?-24:24); // los amarillos van al naranja: hacia el otro lado dan un verde ácido

  if(muroK!==k){muroK=k;dock.elige(k);$('muro').innerHTML=fir(k,'muro-p','var(--muro)',2.6)+'<rect width="100%" height="100%" fill="url(#muro-p)"/>'}
  $('tit').textContent=m.n;const RS=esRes(k,p);$('rizq').hidden=$('rder').hidden=!RS;if(RS)resumen(k);$('resb').classList.toggle('on',RS);$('resb').ariaCurrent=RS?'true':null;$('resb').children[1].textContent=$('resb').title=`Resumen de ${m.n.toLowerCase()}`;$('num').textContent=p<0||RS?'':p+1;
  const D2=dos();G.eraDos=D2;$('ops').hidden=p<0||RS||F||!!x&&!D2;$('cab').hidden=RS||F||!!x&&!D2;$('top').hidden=!x;$('vacia').hidden=!F&&(!!x||!D2||RS);$('vacia').classList.toggle('cerrada',F);$('vacia').lastElementChild.textContent=F?`Disponible desde el ${p+1} de ${m.n.toLowerCase()}.`:'Elegí una categoría en la hoja de al lado.';$('vacia').children[0].textContent=p+1;$('vacia').children[1].textContent=`de ${m.n.toLowerCase()}`;$('der').classList.toggle('noche',x?.i===5);$('tema').hidden=$('mbox').hidden=$('idea').hidden=!x;$('hecho').hidden=!h;$('hist').hidden=!(x&&x.h);$('zona').hidden=!x;$('links').hidden=!x;$('volver').hidden=!x||!!h||D2;$('volver').disabled=!G.ready;
  if(x){if($('tema').dataset.i!=x.i){const no=document.createElement('span');no.textContent=TOP[x.i][0];$('tema').dataset.i=x.i;$('tema').replaceChildren(chip(x.i),no)}$('idea').textContent=x.t;$('hist').textContent=x.d||x.h||'';if(x.d){const c=document.createElement('b');c.textContent=x.h;$('hist').append(c)}}
  if(p<0||RS||x&&!D2);
  else if($('ops').dataset.f===k+'-'+p);
  else{const x7=ficha(k,p);sinAro();$('ops').dataset.f=k+'-'+p;$('ops').replaceChildren(...ORDEN.map(i=>{const o=x7[i],b=document.createElement('button'),c=(b.style.setProperty('--t',TOP[i][1]),chip(i)),d=document.createElement('span'),s=document.createElement('small'),t=document.createElement('b');s.textContent=TOP[i][0];t.textContent=titulo(i,o);d.append(s,t);b.append(c,d);b.disabled=!G.ready;b.onclick=()=>elegir(k,p,i,b);return b}))}
  if(p>=0&&!RS&&$('ops').dataset.f===k+'-'+p)[...$('ops').children].forEach((b,j)=>{const e=!!x&&ORDEN[j]===x.i;b.disabled=!G.ready||!!h&&!e;b.classList.toggle('ele',e);b.ariaPressed=x?String(e):null});
  $('azar').hidden=!!h;$('regla').textContent=h?'Categorías':x?'Podés cambiar de categoría':'Elegí una categoría';$('azar').disabled=!G.ready;
  const ph=!!(h&&h.photo);$('cambiar').hidden=!ph||!G.assets;$('cdia').hidden=!ph;{const{s,h:y}=racha();$('ayer').hidden=!puedeAyer(h,s,y);$('ayer').disabled=!G.ready||busy;$('ayer').replaceChildren(ic('history'),h&&h.ay?'Lo hice hoy':'Lo hice ayer')}{const v=!count(k),t=`Lámina de ${m.n.toLowerCase()}`;$('lamb').hidden=v;$('lamb').ariaLabel=$('lamb').title=t}$('revi').hidden=!ph||!NU?.dentro||idea(k,p)?.i===6;$('revi').replaceChildren(ic('eye'),st.ia?'Tocá otra vez: va a Anthropic':'Revisar con IA');$('listo').replaceChildren(ic(ph?'trash-2':h?'undo-2':'circle-check'),ph?(st.sure?'Tocá otra vez para borrar':'Quitar foto'):h?'Desmarcar':'Marcar sin foto');$('sig').className=h?'main':'';$('ant').disabled=!k&&p<0;$('ant').ariaLabel=$('ant').title=p===0?'Tapa':'Página anterior';$('sig').ariaLabel=$('sig').title=p<0?'Abrir el cuaderno':RS?'Cuaderno siguiente':p===DIAS(k)-1?'Resumen del mes':'Página siguiente';$('sig').disabled=k===11&&p===31;
  $('listo').disabled=!G.ready||busy;
  $('img').hidden=!(h&&h.photo);if(h&&h.photo){const u=fotos[h.photo]||'';if($('img').getAttribute('src')!==u)$('img').src=u}
  $('subir').hidden=!G.assets||!G.ready||ph;$('subt').textContent=matchMedia('(hover:hover)').matches?'Arrastrá tu dibujo acá o hacé clic para elegirlo':'Subir tu dibujo, en foto o imagen';
  if(x)$('links').replaceChildren(...x.l.map(([t,q])=>{const a=document.createElement('a');a.target='_blank';a.rel='noopener';a.href=q?'https://www.pinterest.com/search/pins/?q='+encodeURIComponent(q):'https://www.pinterest.com/';a.append(t,ic('external-link'));return a}));
  etiqueta($('ptit'),k);rachas();const H=hoyP();$('hoyb').hidden=!H||H[0]===k&&H[1]===p;$('ver').hidden=!ph;
  [...$('pags').children].forEach((b,i)=>{const e=d.done[i];b.hidden=i>=DIAS(k);b.className=(e?'ok ':'')+(e&&e.photo?'con ':'')+(i===p?'on ':'')+(H&&H[0]===k&&H[1]===i?'hoy':'');b.style.backgroundImage=e&&e.photo?`url("${fotos[e.photo]||''}")`:'';b.style.backgroundColor=e&&!e.photo?TOP[idea(k,i).i][1]:'';const ti=e?idea(k,i).i:0;b.replaceChildren(String(i+1),...(e?[ic(TOP[ti][2])]:[]));b.title=e?TOP[ti][0]:'';b.setAttribute('aria-label',`Página ${i+1}${e?', hecha, '+TOP[ti][0]:''}${H&&H[0]===k&&H[1]===i?', hoy':''}`)});
  D.forEach((_,i)=>{const c=porTema(i);{const b=$('est').children[i].children[2];b.style.visibility=count(i)?'':'hidden';barra(b,c,DIAS(i))}if(i===k)barra($('bmes'),c,DIAS(i))});
  const T=ten();$('total').textContent=`${T} de 365 dibujos`;
  [...$('est').children].forEach((b,i)=>{const c=count(i);const F=Object.values(D[i].done).filter(e=>e.photo).sort((a,z)=>z.at-a.at)[0],U=F?(fotos[F.photo]||''):'';const ca=b.firstChild,es=`${c} de ${DIAS(i)}`;const li=c===DIAS(i);b.className=(i===k?'on ':'')+(li?'lista':'');ca.classList.toggle('lista',li);b.ariaCurrent=i===k?'true':null;ca.classList.toggle('foto',!!U);ca.style.backgroundImage=U?`url("${U}")`:'';b.children[1].textContent=li?'Completado':es;b.ariaLabel=`${M[i].n}, ${es} dibujos${li?', completado':''}`});
  tapar(k,p);portada();cuenta();cronFila();RUTA.anota();document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor;
  const ok=/^https:\/\//.test(d.board);$('tabt').textContent=$('tabb').ariaLabel=$('tabb').title=`Tablero de ${m.n.toLowerCase()}`;$('tabb').classList.toggle('si',ok);if(d.board!==st.tv){if($('tab').value===(st.tv||''))$('tab').value=d.board;st.tv=d.board}if(ok)$('atab').href=d.board;campo();
}
export function ir(k,p,top){st.sure=st.ia=false;st.dejada=null;st.quitado=null;limpiar();$('menu').hidden=true;$('mnu').setAttribute('aria-expanded',false);st.nav=true;const ch=k!==st.k;st.k=k;st.p=p;if(ch){$('tab').value=st.tv=D[k].board;$('tabn').textContent=''}say('');draw();if(top)$('hoy').scrollIntoView({block:'start'})}
// menú de la hoja
export const menu=(ab,foco)=>{$('menu').hidden=!ab;$('mnu').setAttribute('aria-expanded',ab);if(ab)[$('cambiar'),$('cdia'),$('revi'),$('ayer'),$('listo')].find(b=>!b.hidden).focus();else{if(st.sure||st.ia){st.sure=st.ia=false;draw()}if(foco)$('mnu').focus()}};
// flechas: página por página, y siguen al cuaderno de al lado
// última hoja del cuaderno: p = cantidad de días del mes
export const esRes=(k,p)=>p===DIAS(k);
export function resumen(k){const n=count(k),de=DIAS(k),c=porTema(k),m=M[k],t=m.n.toLowerCase();$('rtit').textContent=`Resumen de ${t}`;$('rtxt').textContent=n===de?`${de} dibujos. Cuaderno completado.`:`${n} de ${de} dibujos`;barra($('rbar'),c,de);$('rlam').hidden=!n;$('rlam').children[1].textContent=`Lámina de ${t}`;
  $('rcat').replaceChildren(...ORDEN.map(i=>{const l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('b');s.textContent=TOP[i][0];b.textContent=c[i];l.className=c[i]?'':'cero';l.title=TOP[i][0];l.append(chip(i),s,b);return l}));
  $('rder').replaceChildren(...Array.from({length:de},(_,i)=>{const e=D[k].done[i],b=document.createElement('button'),x=e&&idea(k,i);b.dataset.p=i;b.append(String(i+1));if(e){b.className=e.photo?'si con':'si';if(e.photo)b.style.backgroundImage=`url("${url(e)}")`;else b.style.backgroundColor=TOP[x.i][1];b.append(ic(TOP[x.i][2]))}b.title=x?x.t:'';b.ariaLabel=`Página ${i+1}${x?', '+x.t:''}`;return b}))}
export const paso=(d,rapido)=>{let k=st.k,p=st.p+d;if(p<-1){if(--k<0)return;p=DIAS(k)}else if(p>DIAS(k)){if(++k>11)return;p=-1}
  if(dos()){voltea(k,p,rapido);return}
  if(p<0&&st.p>=0)$('libro').style.minHeight=$('libro').offsetHeight+'px';
  const abre=st.p===-1&&p===0,cierra=st.p===0&&p===-1;let hoja;
  if(abre&&!quieto()){limpiar();hoja=giro(st.k)}
  ir(k,p);if(quieto())return;
  if(cierra)$('tapa').animate([{transformOrigin:'0 50%',transform:'perspective(1500px) rotateY(-90deg)'},{transformOrigin:'0 50%',transform:'none'}],{duration:480,easing:CURVA});
  if(hoja)abrir(hoja)};
/* cuaderno abierto: la hoja que gira lleva adelante la página que se va y atrás la que llega. Lo que todavía no se destapó se queda como estaba */
export const foto2=el=>{const c=el.cloneNode(true),r=getComputedStyle(document.documentElement);for(const x of['--c','--o','--claro'])c.style.setProperty(x,r.getPropertyValue(x));c.inert=true;c.setAttribute('aria-hidden','true');c.classList.remove('rueda','con');return c};
export function voltea(k,p,rapido,abreMes,demora=0){const k0=st.k,p0=st.p;if(k===k0&&p===p0&&!abreMes)return;limpiar();
  if(rapido||quieto()){ir(k,p);return}
  // otro cuaderno: aparece cerrado y se abre
  const abre=p>=0&&(p0<0||k!==k0||abreMes),cierra=p<0&&p0>=0,atras=!abre&&(cierra||p<p0);if(p<0&&!cierra){ir(k,p);return}
  const vi=foto2($('izq')),vd=foto2($('der'));ir(k,p);const L=$('libro'),V=document.createElement('div'),P=document.createElement('div'),A=document.createElement('div'),B=document.createElement('div'),som=[document.createElement('u'),document.createElement('u')],oculta=e=>{e.style.visibility='hidden';ocultos.push(e)};
  V.className='volteo';P.className='pliego';A.className='cara';B.className='cara b';const fija=(c,l)=>{const x=document.createElement('div');x.className='fija '+l;x.append(c);V.append(x)};
  if(abre){A.append(giro(k));B.append(foto2($('izq')));oculta($('izq'))}
  else if(cierra){A.append(giro(k));B.append(vi);fija(vd,'der');oculta($('tapa'));oculta($('pie'))}
  else if(atras){A.append(foto2($('der')));B.append(vi);fija(vd,'der')}
  else{A.append(vd);B.append(foto2($('izq')));fija(vi,'')}
  A.append(som[0]);B.append(som[1]);P.append(A,B);V.append(P);L.append(V);fantasmas.push(V);
  const g=x=>({transform:`perspective(2600px) rotateY(${x}deg)`}),o={duration:abre||cierra?720:620,delay:demora,easing:'cubic-bezier(.45,.05,.25,1)',fill:'both'},ini=atras?-180:0;
  som.forEach(u=>u.animate([{opacity:0},{opacity:.22},{opacity:0}],o));if(abre)L.animate([{translate:'-25% 0'},{translate:'0 0'}],o);if(cierra)L.animate([{translate:'0 0'},{translate:'-25% 0'}],o);
  P.animate([g(ini),g(-180-ini)],o).finished.then(()=>{if(fantasmas.includes(V))limpiar()},()=>{})}
// la tapa gira sobre el lomo
export const giro=k=>{const m=$('est').children[k].firstChild,c=$('tapa').cloneNode(false);c.hidden=false;c.innerHTML=cubierta(k,'tapa-g');c.classList.toggle('foto',m.classList.contains('foto'));c.classList.toggle('lista',m.classList.contains('lista'));c.style.cssText=`background-image:${m.style.backgroundImage||'none'};z-index:4;pointer-events:none`;c.inert=true;c.setAttribute('aria-hidden','true');return c};
export const abrir=(hoja,demora=0)=>{fantasmas.push(hoja);hoja.style.backfaceVisibility='hidden';$('libro').append(hoja);
hoja.animate([{transformOrigin:'0 50%',transform:'perspective(1500px) rotateY(0deg)'},{transformOrigin:'0 50%',transform:'perspective(1500px) rotateY(-90deg)'}],{duration:480,delay:demora||0,easing:'cubic-bezier(.5,0,.3,1)',fill:'both'}).finished.then(()=>{if(fantasmas.includes(hoja))limpiar()},()=>{})};
// ir y volver son el mismo recorrido: la fila crece hasta ser la página, y la página se achica hasta ser la fila
export const CURVA='cubic-bezier(.22,.9,.28,1)';
export const VUELO={duration:400,delay:70,easing:CURVA,fill:'both'};
export const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
export let fantasmas=[];
export let ocultos=[];
export let sorteo=0;
export const limpiar=()=>{clearTimeout(sorteo);[...$('ops').children].forEach(b=>b.classList.remove('luz'));fantasmas.forEach(e=>e.remove());ocultos.forEach(e=>e.style.visibility='');fantasmas=[];ocultos=[]};
export const caja=e=>e.getBoundingClientRect();
export const letra=e=>parseFloat(getComputedStyle(e).fontSize);
export const copia=(el,id)=>{const L=$('libro'),l=caja(L),r=caja(el),c=el.cloneNode(true);if(!id)c.removeAttribute('id');c.setAttribute('aria-hidden','true');c.inert=true;
  c.style.cssText+=`;position:absolute;z-index:2;margin:0;pointer-events:none;left:${r.left-l.left-L.clientLeft}px;top:${r.top-l.top-L.clientTop}px;width:${r.width}px;height:${r.height}px`;fantasmas.push(c);return c};
export const mover=(a,b,z)=>`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${z})`;
export const detalles=()=>[$('hist'),$('links'),$('zona')].filter(e=>!e.hidden);
export const encabezado=()=>[$('volver'),$('mbox'),$('tema').querySelector('span')];
export function elegir(k,p,i,fila){if(futuro(k,p))return;const y=FILA[i];
  if(!G.ready||busy||D[k].done[p]||D[k].pick[p]===i)return;const tec=document.activeElement===fila||document.activeElement===$('azar');say('');limpiar();
  // con las dos hojas a la vista el texto no cruza el lomo: la ficha aparece en su lugar, en la hoja derecha
  if(dos()){save(k,v=>{v.pick[p]=i});if(!quieto())[$('tema'),$('mbox'),$('idea'),...detalles()].forEach((e,j)=>e.animate([{opacity:0,transform:j>1?'translateY(8px)':'none'},{opacity:1,transform:'none'}],{duration:260,delay:Math.max(0,j-2)*35,easing:'ease-out',fill:'backwards'}));return}
  if(tec)requestAnimationFrame(()=>$('volver').focus({preventScroll:true}));
  if(quieto()){save(k,v=>{v.pick[p]=i});return}
  const t=fila.querySelector('b'),c0=caja(fila.querySelector('.chip')),t0=caja(t),f0=letra(t),lista=copia($('ops'));
  save(k,v=>{v.pick[p]=i});$('libro').append(lista);
  [...lista.children].forEach((b,j)=>{if(j===y)b.querySelector('.chip').style.visibility='hidden';
    b.animate([{opacity:1,transform:'none'},{opacity:0,transform:j===y?'none':`translateY(${j<y?-10:10}px)`}],{duration:110,delay:Math.abs(j-y)*6,easing:'ease-in',fill:'both'})});
  const T=$('tema'),I=$('idea');
  T.animate([{transform:mover(caja(T),c0,1)},{transform:'none'}],{...VUELO,fill:'backwards'});
  I.animate([{transformOrigin:'0 0',transform:mover(caja(I),t0,f0/letra(I))},{transformOrigin:'0 0',transform:'none'}],{...VUELO,fill:'backwards'}).finished.then(()=>{if(fantasmas.includes(lista))limpiar()},()=>{});
  I.animate([{opacity:0},{opacity:1}],{duration:100});
  detalles().forEach((e,j)=>e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:300,delay:210+j*55,easing:CURVA,fill:'backwards'}));
  encabezado().forEach(e=>e.animate([{opacity:0},{opacity:1}],{duration:200,delay:260,fill:'backwards'}));
}
/* vista previa de una hoja de la tira: el dibujo grande, o qué tiene elegido */
export const cartel=i=>{const C=$('cartel');if(i==null||!dos()){C.hidden=true;return}const k=st.k,e=D[k].done[i],x=futuro(k,i)?null:idea(k,i),f=[k,i,e?.photo,x?.i].join();if(C.f!==f){C.f=f;const n=document.createElement('b'),s=document.createElement('span'),L=[];s.textContent=`${i+1} de ${M[k].n.toLowerCase()}`;
    if(e){const h=document.createElement('i');if(e.photo)h.style.backgroundImage=`url("${url(e)}")`;else h.style.backgroundColor=TOP[x.i][1];L.push(h)}n.textContent=x?x.t:'Sin elegir';C.replaceChildren(...L,n,s)}
  C.hidden=false;const m=$('lado').getBoundingClientRect(),q=$('pags').children[i].getBoundingClientRect();C.style.left=Math.min(innerWidth-C.offsetWidth-8,Math.max(8,q.left+q.width/2-C.offsetWidth/2))-m.left+'px'};
export const aPag=q=>{if(q===st.p)return;RUTA.elige();st.sure=false;if(dos()){voltea(st.k,q);return}const h=st.p<0&&!quieto()?(limpiar(),giro(st.k)):null;ir(st.k,q,true);if(h)abrir(h)};
// selector de mes
export const mpanel=(ab,foco)=>{if($('mesp').hidden===!ab)return;$('mesp').hidden=!ab;$('mesb').ariaExpanded=ab;if(ab)$('est').children[st.k].focus({preventScroll:true});else if(foco)$('mesb').focus()};
// scroll sobre la hoja: el aro recorre las categorías. Enter, o un clic sin mover el mouse, elige la del aro. Si se mueve el mouse el aro queda donde estaba, y el clic elige la opción señalada
export let rx=0;
export let ry=0;
export const sinAro=()=>{$('ops').classList.remove('rueda','con','va');$('ops').querySelector('.foco')?.classList.remove('foco')};
export const aro=(s,e)=>{const F=[...$('ops').children],en=F.findIndex(b=>b.classList.contains('foco')),i=en<0?F.findIndex(b=>b.classList.contains('ele')):en,n=i<0?(s>0?0:F.length-1):Math.max(0,Math.min(F.length-1,i+s));rx=e.clientX;ry=e.clientY;$('ops').classList.add('rueda');F.forEach((b,x)=>b.classList.toggle('foco',x===n));F[n].focus({preventScroll:true});const O=$('ops');O.classList.toggle('va',en>=0);O.style.setProperty('--ay',F[n].offsetTop-1+'px');O.style.setProperty('--ah',F[n].offsetHeight+2+'px');O.classList.add('con')};
export const rpanel=(ab,foco)=>{if($('rap').hidden===!ab)return;$('rap').hidden=!ab;$('rab').ariaExpanded=ab;if(ab){rachas();$('rap').focus({preventScroll:true})}else if(foco)$('rab').focus()};
/* "Lo hice ayer": un solo día de margen, y solo si ese día no tenía dibujos */
export const puedeAyer=(h,s,hoy)=>h&&(h.ay?h.at+864e5<=Date.now()&&dia(h.at)===hoy-1:dia(h.at)===hoy&&!s.has(hoy-1));

export function inicia(){
$('mnu').onclick=()=>menu($('menu').hidden,true);
$('cambiar').onclick=()=>{menu(false);$('file').click()};
addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!$('mbox').contains(e.target))menu(false)});
$('mbox').onkeydown=e=>{if($('menu').hidden)return;if(e.key==='Escape')menu(false,true);if(/^Arrow/.test(e.key)){e.preventDefault();e.stopPropagation();const L=[$('cambiar'),$('cdia'),$('revi'),$('ayer'),$('listo')].filter(b=>!b.hidden);L[(L.indexOf(document.activeElement)+1)%L.length].focus()}if(e.key==='Tab')menu(false)};
const NOIA={red:'No hay conexión. Probá de nuevo.',limite:'Llegaste al máximo de revisiones de hoy.',foto:'La foto todavía no está guardada en tu cuenta. Probá en un rato.'};
$('revi').onclick=async()=>{const{k,p}=st,foto=D[k].done[p]?.photo,x=idea(k,p);if(!foto||!x)return;
  if(!st.ia){st.ia=true;draw();return}
  const consigna=`${TOP[x.i][0]}: ${x.t}. ${$('idea').textContent}`;menu(false,true);say('Revisando el dibujo…');
  let t;try{const r=await NU.revisar(foto,consigna);t=`${r.cumple?'Tiene que ver con la consigna.':'No parece tener que ver con la consigna.'} Se ve: ${r.se_ve}`}catch(e){t=NOIA[e.d?.error||(e.c==='red'&&'red')]||'No se pudo revisar el dibujo. Probá más tarde.'}
  if(st.k===k&&st.p===p&&D[k].done[p]?.photo===foto)say(t)};
$('listo').onclick=async()=>{const{k,p}=st,h=D[k].done[p],before=ten(),antes=foto0();
  if(h&&h.photo&&!st.sure){st.sure=true;draw();return}
  st.sure=false;menu(false,true);
  const ok=await save(k,d=>{if(h){if(d.pick[p]==null)d.pick[p]=5;delete d.done[p]}else d.done[p]={at:Date.now()}});
  if(!ok)return;if(h){if(h.photo&&G.assets)G.assets.delete(h.photo).catch(()=>{});say('Desmarcada.');return}
  say(before<365&&ten()===365?'Completaste los doce cuadernos.':count(k)===DIAS(k)?'Cuaderno completado.':G.mem?'Página marcada, pero acá no se guarda.':'Página marcada.');cierre(k,p,antes)};
addEventListener('resize',()=>$('libro').style.minHeight='');
$('hoyb').onclick=()=>{const H=hoyP();if(H){RUTA.elige();if(dos())voltea(H[0],H[1]);else ir(H[0],H[1],true);$('sig').focus({preventScroll:true})}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&st.k!=null&&!busy)draw()});
// pasar de página con el dedo: la hoja lo sigue y, si no llega, vuelve
{const L=$('libro');let g=null,comer=false;
const hay=d=>d<0?!(st.k===0&&st.p<0):!(st.k===11&&st.p===31);
L.addEventListener('pointerdown',e=>{comer=false;if(e.pointerType==='mouse')return;if(!e.isPrimary||(window.visualViewport?.scale||1)>1.05){if(g?.fijo)suelta(true);g=null;return}g={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,dx:0,fijo:false}});
L.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.fijo){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)<Math.abs(dy)*1.3){g=null;return}g.fijo=true;g.x=e.clientX;limpiar();try{L.setPointerCapture(g.id)}catch(_){}return}
  g.dx=dx;const r=hay(dx>0?-1:1)?dx:dx*.22;L.style.transform=`translateX(${r}px) rotate(${r/90}deg)`});
const suelta=anula=>{if(!g)return;const{dx,fijo,t}=g,v=Math.abs(dx)/Math.max(1,performance.now()-t),d=dx>0?-1:1,de=L.style.transform||'none';g=null;if(!fijo)return;comer=true;setTimeout(()=>comer=false,350);
  L.style.transform='';const pasa=!anula&&hay(d)&&(Math.abs(dx)>L.offsetWidth*.22||v>.45&&Math.abs(dx)>24);
  if(!pasa){if(!quieto())L.animate([{transform:de},{transform:'none'}],{duration:260,easing:CURVA});return}
  if(quieto()){paso(d);return}
  const tapa=st.p<0&&d>0||st.p===0&&d<0;if(tapa){L.animate([{transform:de},{transform:'none'}],{duration:300,easing:CURVA});paso(d);return}
  const w=innerWidth*.9*-d,entra=()=>{paso(d);L.animate([{transform:`translateX(${-w*.5}px) rotate(${d*2}deg)`,opacity:0},{transform:'none',opacity:1}],{duration:280,easing:CURVA})};
  const a=L.animate([{transform:de,opacity:1},{transform:`translateX(${w*.75}px) rotate(${-d*4}deg)`,opacity:0}],{duration:130,easing:'ease-in'});a.finished.then(entra,()=>{})};
L.addEventListener('pointerup',e=>{if(g&&e.pointerId===g.id)suelta(false)});L.addEventListener('pointercancel',e=>{if(g&&e.pointerId===g.id)suelta(true)});
L.addEventListener('click',e=>{if(comer){comer=false;e.preventDefault();e.stopPropagation()}},true)}
}

export function inicia2(){
$('ant').onclick=()=>{paso(-1);if(st.p<0)$('sig').focus({preventScroll:true})};
$('sig').onclick=()=>paso(1);
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||!enApp()||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowLeft')paso(-1);if(e.key==='ArrowRight')paso(1)});
// sortea entre las seis con consigna: el tema libre no se sortea, y no repite la que acabás de dejar
$('azar').onclick=()=>{
  if(!G.ready||busy)return;say('');limpiar();
  const{k,p}=st,F=[...$('ops').children],op=[0,1,2,3,4,5].filter(i=>i!==(D[k].pick[p]??st.dejada)),i=op[Math.floor(Math.random()*op.length)];
  if(quieto()){elegir(k,p,i,F[FILA[i]]);return}
  // recorre las filas, frena y cae en la elegida
  const n=12+FILA[i];let j=0;
  const paso=()=>{F.forEach((b,x)=>b.classList.toggle('luz',x===j%6));if(j===n){sorteo=setTimeout(()=>elegir(k,p,i,F[FILA[i]]),260);return}j++;sorteo=setTimeout(paso,38+150*(j/n)**4)};
  paso();
};
$('volver').onclick=()=>{
  const{k,p}=st,i=D[k].pick[p],y=FILA[i];if(!G.ready||busy)return;st.dejada=i;say('');limpiar();
  const tec=document.activeElement===$('volver'),saca=()=>{save(k,d=>{delete d.pick[p]});if(tec)$('ops').children[y].focus({preventScroll:true})};if(quieto()){saca();return}
  const I=$('idea'),t0=caja(I),f0=letra(I),c0=caja($('tema').querySelector('.chip')),sale=detalles().map(e=>copia(e,true)),titulo=copia(I,true),icono=copia($('tema').querySelector('.chip'));
  saca();$('libro').append(...sale,titulo,icono);
  const filas=[...$('ops').children],fila=filas[y],ch=fila.querySelector('.chip'),t=fila.querySelector('b');ocultos=[ch];ch.style.visibility='hidden';
  sale.reverse().forEach((e,j)=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14px)'}],{duration:130,delay:j*20,easing:'ease-in',fill:'both'}));
  icono.animate([{transform:'none'},{transform:mover(c0,caja(ch),1)}],VUELO);
  titulo.animate([{transformOrigin:'0 0',transform:'none'},{transformOrigin:'0 0',transform:mover(t0,caja(t),letra(t)/f0)}],VUELO).finished.then(()=>{if(fantasmas.includes(titulo))limpiar()},()=>{});
  titulo.animate([{opacity:1},{opacity:0}],{duration:100,delay:370,fill:'forwards'});
  fila.querySelector('span').animate([{opacity:0},{opacity:1}],{duration:100,delay:370,fill:'backwards'});
  filas.forEach((b,j)=>{if(j!==y)b.animate([{opacity:0,transform:`translateY(${j<y?-10:10}px)`},{opacity:1,transform:'none'}],{duration:220,delay:230+Math.abs(j-y)*18,easing:CURVA,fill:'backwards'})});
  fila.animate([{borderTopColor:'transparent'},{borderTopColor:getComputedStyle(fila).borderTopColor}],{duration:160,delay:300,fill:'backwards'});
  [$('regla'),$('azar')].forEach(e=>e.animate([{opacity:0},{opacity:1}],{duration:200,delay:260,fill:'backwards'}));
};
$('pags').onclick=e=>{const b=e.target.closest('button');if(b){const q=+b.dataset.p,a=st.p;st.sure=false;if(q===a)return;RUTA.elige();if(dos()){voltea(st.k,q);return}const h=a<0&&!quieto()?(limpiar(),giro(st.k)):null;ir(st.k,q,true);if(h)abrir(h)}};
$('pags').addEventListener('pointermove',e=>{const b=e.target.closest('button');if(b&&e.pointerType==='mouse')cartel(+b.dataset.p)});
$('pags').addEventListener('pointerleave',()=>cartel());
$('pags').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))cartel(+e.target.dataset.p)});
$('pags').addEventListener('focusout',()=>cartel());
$('resb').onclick=()=>aPag(DIAS(st.k));
$('rder').onclick=e=>{const b=e.target.closest('button');if(b)aPag(+b.dataset.p)};
$('rlam').onclick=()=>lamina('mes',st.k);
$('mesb').onclick=()=>mpanel($('mesp').hidden);
addEventListener('pointerdown',e=>{if(!$('mesm').contains(e.target))mpanel(false)});
$('mesm').addEventListener('keydown',e=>{if(e.key==='Escape')return mpanel(false,true);const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-(innerWidth<680?4:6),ArrowDown:innerWidth<680?4:6}[e.key],i=[...$('est').children].indexOf(document.activeElement);if(d&&i>=0){e.preventDefault();e.stopPropagation();$('est').children[i+d]?.focus()}});
addEventListener('pointermove',e=>{if($('ops').classList.contains('rueda')&&Math.hypot(e.clientX-rx,e.clientY-ry)>5)$('ops').classList.remove('rueda')});
$('ops').addEventListener('focusin',e=>{if(!e.target.classList.contains('foco'))sinAro()});
$('ops').addEventListener('click',e=>{const b=$('ops').classList.contains('rueda')&&$('ops').querySelector('.foco');if(b&&e.detail&&!b.contains(e.target)){e.stopPropagation();e.preventDefault();sinAro();b.click()}else sinAro()},true);
$('ops').addEventListener('pointerdown',e=>{if($('ops').classList.contains('rueda'))e.preventDefault()});
$('ops').addEventListener('mousedown',e=>{if($('ops').classList.contains('rueda'))e.preventDefault()});
// rueda o trackpad: sobre los días pasa páginas, sobre la hoja recorre las categorías, sobre los cuadernos cambia de mes. En los bordes, y si la pantalla no entra entera, la página se desplaza normal
{let ac=0,ult=0,paso1=0,prev=0,zona='';
addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||document.querySelector('dialog[open]')||!dos()||scrollY>4||$('fondo').getBoundingClientRect().bottom>innerHeight+20)return;
  const t=e.target,z=t.closest?.('#mesb')?'mes':esRes(st.k,st.p)&&t.closest?.('#libro')?'hoja':t.closest?.('#izq')?(st.p<0||!G.ready||D[st.k].done[st.p]||$('ops').querySelector('.luz')?'':'ops'):t.closest?.('#libro,#lado')?'hoja':'';if(!z)return;
  const d=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?33:e.deltaMode===2?400:1),s=Math.sign(d);if(!d)return;
  if(z!=='ops'&&(z==='mes'?s<0?st.k===0:st.k===11:s<0?st.k===0&&st.p<0:st.k===11&&st.p===31)){if(s<0)e.preventDefault();return}
  e.preventDefault();const h=performance.now();if(h-ult>160||s!==Math.sign(prev)||z!==zona){ac=0;prev=0}
  // la inercia del trackpad llega en pasos cada vez más chicos: cuenta menos
  ac+=d*(Math.abs(d)>=Math.abs(prev)*.98?1:z==='mes'?.8:.6);ult=h;prev=d;zona=z;
  const u=z==='hoja'?30:26,seguido=h-paso1<380;if(Math.abs(ac)<u||h-paso1<(z==='hoja'?40:z==='ops'?55:75))return;ac=Math.abs(d)>=100?0:Math.max(-u,Math.min(u,ac-s*u));paso1=h;
  if(z==='hoja'){cartel();paso(s,seguido)}else if(z==='ops')aro(s,e);else{cartel();const k=st.k+s;st.sure=false;voltea(k,libre(k),seguido)}
},{passive:false})}
$('rab').onclick=()=>rpanel($('rap').hidden);
addEventListener('pointerdown',e=>{if(!$('ram').contains(e.target))rpanel(false)});
$('ram').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')rpanel(false,true)});
$('est').onclick=e=>{const b=e.target.closest('button');if(b){mpanel(false,true);st.sure=false;const k=+b.dataset.k;RUTA.elige();if(dos()){voltea(k,libre(k),false,k===st.k&&st.p<0);return}ir(k,libre(k),true);if(!quieto())abrir(giro(k),260)}};
}

export function inicia3(){
$('ayer').onclick=async()=>{const{k,p}=st,h=D[k].done[p];if(!h)return;const v=h.ay;menu(false,true);if(await save(k,d=>{const e=d.done[p];if(v){e.at+=864e5;delete e.ay}else{e.at-=864e5;e.ay=1}}))say(v?'Cuenta para hoy.':'Cuenta para ayer.')};
}
