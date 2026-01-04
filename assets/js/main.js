(function(){
  // Mobile menu
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('[data-toggle="menu"]');
  if(toggle && nav){
    toggle.addEventListener('click', ()=> nav.classList.toggle('open'));
  }

  // Active nav link based on pathname
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('on');
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Simple filters for Gallery + Marine Life (data-tag)
  function setupChips(rootSel, itemSel){
    const root = document.querySelector(rootSel);
    if(!root) return;
    const chips = root.querySelectorAll('[data-filter]');
    const items = root.querySelectorAll(itemSel);
    chips.forEach(ch=>{
      ch.addEventListener('click', ()=>{
        chips.forEach(x=>x.classList.remove('active'));
        ch.classList.add('active');
        const tag = ch.dataset.filter;
        items.forEach(it=>{
          const itag = it.dataset.tag || 'all';
          const show = (tag === 'all') || (itag.split(' ').includes(tag));
          it.style.display = show ? '' : 'none';
        });
      });
    });
  }
  setupChips('[data-page="gallery"]', '.tile');
  setupChips('[data-page="life"]', '.card.species');

  // Search filter for Explore cards
  const search = document.querySelector('[data-search]');
  if(search){
    const targets = document.querySelectorAll('[data-search-item]');
    search.addEventListener('input', ()=>{
      const q = search.value.trim().toLowerCase();
      targets.forEach(t=>{
        const text = (t.dataset.searchItem || t.textContent).toLowerCase();
        t.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  // Contact: fake submit
  const form = document.querySelector('form[data-contact]');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const old = btn.textContent;
      btn.textContent = 'Sent ✓';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = old; btn.disabled = false; form.reset(); }, 2200);
    });
  }

  // Bubbles generator
  document.querySelectorAll('.bubbles').forEach(layer=>{
    const count = Number(layer.dataset.count || 18);
    for(let i=0;i<count;i++){
      const b = document.createElement('span');
      const size = 8 + Math.random()*18;
      b.style.width = b.style.height = size+'px';
      b.style.left = (Math.random()*100)+'%';
      b.style.animationDuration = (10 + Math.random()*14)+'s';
      b.style.animationDelay = (-Math.random()*14)+'s';
      b.style.opacity = (0.15 + Math.random()*0.5).toFixed(2);
      layer.appendChild(b);
    }
  });
})();