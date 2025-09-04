export function setupLightbox(){
  const overlay = Object.assign(document.createElement('div'), { className:'lb', role:'dialog', 'aria-modal':'true' });
  overlay.innerHTML = '<img alt=""><button aria-label="閉じる">×</button>';
  document.body.appendChild(overlay);
  const imgEl = overlay.querySelector('img');
  const close = overlay.querySelector('button');

  document.addEventListener('click', (e)=>{
    const t = e.target;
    if(t && t.matches('img[data-zoom]')){
      imgEl.src = t.getAttribute('data-zoom') || t.src;
      overlay.classList.add('on');
    }
    if(t===overlay || t===close){ overlay.classList.remove('on'); }
  });
}
document.addEventListener('DOMContentLoaded', setupLightbox);
