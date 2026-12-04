/* Eduardo Argenta — portfólio 2026 */
(() => {
  const doc = document;
  const root = doc.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* intro */
  window.addEventListener('load', () => root.classList.add('loaded'), { once: true });
  requestAnimationFrame(() => setTimeout(() => root.classList.add('loaded'), 60));

  /* clock — horário de Seberi/RS */
  const clock = doc.getElementById('clock');
  const tick = () => {
    const now = new Date().toLocaleTimeString('pt-BR', {
      timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit'
    });
    if (clock) clock.textContent = now + ' BRT';
  };
  tick();
  setInterval(tick, 20000);

  /* scroll progress */
  const bar = doc.getElementById('bar');
  const onScroll = () => {
    const h = doc.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? window.scrollY / h : 0;
    if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* reveal on scroll */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

    doc.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    doc.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  /* floating preview do índice */
  const preview = doc.getElementById('preview');
  const previewImg = doc.getElementById('previewImg');
  const list = doc.getElementById('indexList');
  const fine = !window.matchMedia('(pointer: coarse)').matches;

  if (preview && list && fine) {
    let px = 0, py = 0, cx = 0, cy = 0, visible = false, raf = null;

    const place = () => {
      cx += (px - cx) * 0.18;
      cy += (py - cy) * 0.18;
      const w = preview.offsetWidth || 380;
      const h = preview.offsetHeight || 240;
      let left = cx + 34;
      let top = cy - h * 0.55;
      if (left + w + 20 > window.innerWidth) left = cx - w - 34;
      top = Math.max(14, Math.min(top, window.innerHeight - h - 14));
      preview.style.left = left + 'px';
      preview.style.top = top + 'px';
      if (visible) raf = requestAnimationFrame(place);
    };

    const show = (row) => {
      const img = row && row.dataset.img;
      if (!img) { hide(); return; }
      if (previewImg.getAttribute('src') !== img) previewImg.src = img;
      preview.classList.toggle('portrait', row.dataset.shape === 'portrait');
      preview.classList.add('on');
      visible = true;
      if (!raf) raf = requestAnimationFrame(place);
    };
    const hide = () => {
      visible = false;
      preview.classList.remove('on');
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    };

    list.addEventListener('mouseenter', () => {}, true);
    list.querySelectorAll('.idx').forEach((row) => {
      row.addEventListener('mouseenter', () => show(row));
      row.addEventListener('mousemove', (e) => { px = e.clientX; py = e.clientY; });
      row.addEventListener('mouseleave', hide);
      row.addEventListener('focus', () => show(row));
      row.addEventListener('blur', hide);
    });
  }

  /* cursor */
  if (fine && !reduce) {
    const cursor = doc.querySelector('.cursor');
    const dot = doc.querySelector('.cursor-dot');
    const ring = doc.querySelector('.cursor-ring');
    if (cursor && dot && ring) {
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my;
      doc.addEventListener('mousemove', (e) => {
        if (!root.classList.contains('has-cursor')) root.classList.add('has-cursor');
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
      }, { passive: true });
      const loop = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      };
      loop();
      doc.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', () => root.classList.add('cursor-hot'));
        el.addEventListener('mouseleave', () => root.classList.remove('cursor-hot'));
      });
    }
  }

  /* âncoras internas sem salto brusco no mobile */
  doc.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = doc.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
