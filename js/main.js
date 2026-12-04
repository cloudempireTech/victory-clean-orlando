document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  const toggleBtn = document.querySelector('.hamburger-btn');
  const drawer = document.querySelector('.mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
  const video = document.querySelector('.hero-video');
  const videoBtn = document.querySelector('.video-control-btn');
  if (video && videoBtn) {
    videoBtn.addEventListener('click', () => {
      if (video.paused) { video.play(); videoBtn.innerHTML = '&#10074;&#10074;'; }
      else { video.pause(); videoBtn.innerHTML = '&#9658;'; }
    });
  }
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    glideEls.forEach(el => obs.observe(el));
  } else { glideEls.forEach(el => el.classList.add('in-view')); }

  document.querySelectorAll('.stat-counter').forEach(el => {
    const target = parseInt(el.dataset.target || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { el.textContent = target + suffix; clearInterval(t); }
      else { el.textContent = cur + suffix; }
    }, 28);
  });

  const typeEl = document.querySelector('.dynamic-typewriter');
  if (typeEl) {
    let phrases = ['Mobile Snow-Foam Hand Wash', 'Interior Steam & Leather Care', 'Ceramic & UV Paint Protection'];
    try { if (typeEl.dataset.phrases) phrases = JSON.parse(typeEl.dataset.phrases); } catch (e) {}
    let p = 0, c = 0, del = false;
    const tick = () => {
      const ph = phrases[p];
      if (!del) {
        c++; typeEl.textContent = ph.slice(0, c);
        if (c === ph.length) { del = true; setTimeout(tick, 1800); return; }
        setTimeout(tick, 55);
      } else {
        c--; typeEl.textContent = ph.slice(0, c);
        if (c === 0) { del = false; p = (p + 1) % phrases.length; setTimeout(tick, 280); return; }
        setTimeout(tick, 32);
      }
    };
    tick();
  }

  const filterBtns = document.querySelectorAll('.filter-pill');
  const filterCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        filterCards.forEach(card => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
          if (show) card.classList.add('in-view');
        });
      });
    });
  }

  const detailForm = document.getElementById('detailForm');
  if (detailForm) {
    detailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value.trim() || 'Driver';
      const phone = document.getElementById('clientPhone')?.value.trim() || '';
      const vehicle = document.getElementById('clientVehicle')?.value || 'SUV / Crossover';
      const pkg = document.getElementById('clientPkg')?.value || 'Full Interior + Exterior Detail';
      const area = document.getElementById('clientArea')?.value.trim() || 'Orlando / Sanford';
      const msg = encodeURIComponent(`Hi Victory Clean LLC,\nName: ${name}\nPhone: ${phone}\nVehicle Type: ${vehicle}\nService: ${pkg}\nDriveway/Office Location: ${area}`);
      window.open(`https://wa.me/17542751073?text=${msg}`, '_blank', 'noopener');
    });
  }
});
