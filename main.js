
document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-btn');
  const links=document.querySelector('.nav-links');
  if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
});
