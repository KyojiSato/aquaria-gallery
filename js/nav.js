document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    nav?.classList.toggle('on');
  });
});
