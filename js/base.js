// Lo mínimo que usa todo: elementos, íconos, días del mes
import {TOP} from './ideas.js';

// lo que más de un módulo reasigna: un import no se puede reasignar, una propiedad sí
export const G={col:null,assets:null,mem:false,ready:false,eraDos:null,rMemo:null};
export const $=i=>document.getElementById(i);
export const ic=n=>{const N='http://www.w3.org/2000/svg',g=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');g.setAttribute('class','ic');g.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+n);g.append(u);return g};
export const chip=i=>{const c=document.createElement('i');c.className='chip';c.style.background=TOP[i][1];c.append(ic(TOP[i][2]));return c};
export const DIAS=k=>new Date(2027,k+1,0).getDate();
export const enApp=()=>document.documentElement.classList.contains('app');
