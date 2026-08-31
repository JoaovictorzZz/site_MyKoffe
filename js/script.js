const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 60); }, { passive:true });

  const layers = document.querySelectorAll('.parallax-layer');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function updateParallax(){
    if(reduced) return;
    layers.forEach(el=>{
      const speed = parseFloat(el.dataset.speed) || 0.2;
      const rect = el.parentElement.getBoundingClientRect();
      el.style.transform = `translate3d(0, ${rect.top * speed}px, 0)`;
    });
  }
  window.addEventListener('scroll', () => window.requestAnimationFrame(updateParallax), { passive:true });
  updateParallax();

  const bigTypes = document.querySelectorAll('.cat-bigtype');
  function updateBigType(){
    if(reduced) return;
    bigTypes.forEach(el=>{
      const rect = el.parentElement.getBoundingClientRect();
      const vh = window.innerHeight;
      let progress = (vh - rect.top) / (vh + rect.height);
      progress = Math.min(Math.max(progress,0),1);
      const scale = 0.88 + progress * 0.3;
      const shift = progress * Math.min(window.innerWidth * 0.7, 640);
      const opacity = 0.09 + Math.sin(progress * Math.PI) * 0.28;
      el.style.transform = `translateX(${shift}px) scale(${scale})`;
      el.style.opacity = opacity.toFixed(2);
    });
  }
  window.addEventListener('scroll', () => window.requestAnimationFrame(updateBigType), { passive:true });
  updateBigType();

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); } });
  }, { threshold:0.16 });
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el=>io.observe(el));

  document.querySelectorAll('.hotspot').forEach(hs=>{
    hs.addEventListener('click', ()=>{
      const wasActive = hs.classList.contains('active');
      document.querySelectorAll('.hotspot.active').forEach(o=>o.classList.remove('active'));
      if(!wasActive) hs.classList.add('active');
    });
  });