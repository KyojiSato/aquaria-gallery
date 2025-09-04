export function setupFilters(){
  const cat = document.getElementById('filter-cat');
  const q = document.getElementById('filter-q');
  const cards = [...document.querySelectorAll('[data-card]')];

  function match(el){
    const catOk = !cat?.value || el.dataset.cat===cat.value;
    const words = (q?.value||'').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const tag = (el.dataset.tag||'').toLowerCase();
    const qOk = words.every(w => tag.includes(w));
    return catOk && qOk;
  }
  function run(){
    cards.forEach(el => { el.style.display = match(el) ? '' : 'none'; });
  }
  cat?.addEventListener('change', run);
  q?.addEventListener('input', run);
  run();
}
document.addEventListener('DOMContentLoaded', setupFilters);
