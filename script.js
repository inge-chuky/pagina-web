'use strict';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const banner = new bootstrap.Carousel(document.getElementById('banner'), {interval:6000, ride:reducedMotion ? false : 'carousel', pause:'hover'});
const pausa = document.getElementById('pausa');
let paused = reducedMotion;
function actualizarPausa(){pausa.textContent = paused ? 'Reanudar carrusel' : 'Pausar carrusel';pausa.setAttribute('aria-pressed',String(paused));}
actualizarPausa();
pausa.addEventListener('click',()=>{paused=!paused; paused ? banner.pause() : banner.cycle();actualizarPausa();});
const noticias = document.getElementById('noticias');
for(const [id,direction] of [['anterior',-1],['siguiente',1]]) document.getElementById(id).addEventListener('click',()=>noticias.scrollBy({left:direction*noticias.clientWidth,behavior:reducedMotion?'instant':'smooth'}));
const normalize = text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
function buscar(){
  const term=normalize(document.getElementById('consulta').value.trim());
  let count=0;
  document.querySelectorAll('.noticia').forEach(card=>{card.hidden=!normalize(card.dataset.titulo).includes(term);if(!card.hidden)count++;});
  document.getElementById('resultado').textContent=term ? (count ? `${count} noticia${count===1?'':'s'} encontrada${count===1?'':'s'}.`:'No se encontraron noticias. Prueba con otra palabra.') : '';
  noticias.scrollLeft=0;
}
document.getElementById('buscar').addEventListener('submit',event=>{event.preventDefault();buscar();document.getElementById('comunicacion').scrollIntoView({behavior:reducedMotion?'instant':'smooth'});});
document.getElementById('consulta').addEventListener('input',buscar);
let fontSize=16;
document.querySelectorAll('[data-texto]').forEach(button=>button.addEventListener('click',()=>{const change=Number(button.dataset.texto);fontSize=change===0?16:Math.max(14,Math.min(22,fontSize+change));document.documentElement.style.setProperty('--tamano',`${fontSize}px`);}));
document.getElementById('contraste').addEventListener('click',event=>{const on=document.body.classList.toggle('alto-contraste');event.currentTarget.setAttribute('aria-pressed',String(on));});
// Bootstrap 5 no abre submenús anidados de forma nativa.
document.querySelectorAll('.dropdown-menu [data-bs-toggle="dropdown"]').forEach(button=>{
  button.removeAttribute('data-bs-toggle');
  button.addEventListener('click',event=>{event.stopPropagation();const sub=button.nextElementSibling;if(!sub)return;const open=sub.classList.toggle('show');button.setAttribute('aria-expanded',String(open));});
});
document.querySelectorAll('.nav-item.dropdown').forEach(item=>item.addEventListener('hidden.bs.dropdown',()=>{item.querySelectorAll('.dropdown-menu.show').forEach(sub=>sub.classList.remove('show'));item.querySelectorAll('[aria-expanded="true"]').forEach(button=>button.setAttribute('aria-expanded','false'));}));
