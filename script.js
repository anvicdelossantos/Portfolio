document.addEventListener('DOMContentLoaded', () => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const root = document.documentElement;

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Scroll reveal (staggered within siblings) ---------- */
  $$('.cert-grid, .contact-info, .hero-cta, .glance').forEach(g =>
    $$('.reveal', g).forEach((el, i) => el.style.setProperty('--d', `${i * 0.12}s`)));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Typing effect ---------- */
  const typed = $('#typed');
  const words = ['smart vision systems.', 'clean user interfaces.', 'games that surprise.', 'real-world solutions.'];
  if (reduced) typed.textContent = words[0];
  else {
    let w = 0, c = 0, del = false;
    (function tick() {
      const word = words[w];
      typed.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    })();
  }

  /* ---------- Scroll progress, header, back-to-top ---------- */
  const bar = $('#progress'), header = $('#site-header'), topBtn = $('#back-to-top');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    header.classList.toggle('hidden', y > lastY && y > 120);
    topBtn.classList.toggle('show', y > 600);
    lastY = Math.max(y, 0);
  }, { passive: true });
  topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Active nav link ---------- */
  const links = $$('.nav-links a');
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'certifications', 'projects', 'contact'].forEach(id => spy.observe(document.getElementById(id)));

  /* ---------- Cursor-driven effects (hover devices only) ---------- */
  if (canHover && !reduced) {
    const glow = $('#glow'), hud = $('#hud'), frame = $('.frame');
    addEventListener('mousemove', e => {
      glow.style.opacity = 1;
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
    frame.addEventListener('mousemove', e => {
      const r = frame.getBoundingClientRect();
      hud.textContent = `x:${String(Math.round(e.clientX - r.left)).padStart(3, '0')} y:${String(Math.round(e.clientY - r.top)).padStart(3, '0')}`;
    });

    // Magnetic buttons
    $$('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      btn.addEventListener('mouseleave', () => btn.style.transform = '');
    });
  }

  /* ---------- Animated background: neural network ---------- */
  const cv = $('#bg'), ctx = cv.getContext('2d');
  const TEAL = '45,212,191';
  const rnd = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, nodes = [], raf = 0, mx = -999, my = -999;

  const build = () => {
    nodes = Array.from({ length: Math.min(85, Math.floor(W * H / 16000)) }, () =>
      ({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-.25, .25), vy: rnd(-.25, .25) }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reduced) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; }
      for (let k = i + 1; k < nodes.length; k++) {
        const b = nodes[k], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 140) { ctx.strokeStyle = `rgba(${TEAL},${.16 * (1 - d / 140)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const dm = Math.hypot(a.x - mx, a.y - my);
      if (dm < 180) { ctx.strokeStyle = `rgba(${TEAL},${.4 * (1 - dm / 180)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke(); }
      ctx.fillStyle = `rgba(${TEAL},.5)`; ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.283); ctx.fill();
    }
  };
  const loop = () => { draw(); raf = requestAnimationFrame(loop); };
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    build();
    if (reduced) draw();
  };
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduced) loop();
  });
  resize();
  if (!reduced) loop();

  /* ---------- Lightbox gallery ---------- */
  const modal = $('#image-modal'), mImg = $('#modal-image'), mCap = $('#modal-caption');
  let group = [], idx = 0;
  const show = i => {
    idx = (i + group.length) % group.length;
    mImg.src = group[idx].src;
    mCap.textContent = `${group[idx].alt} · ${idx + 1}/${group.length}`;
  };
  const close = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
  $$('.image-grid img, .cert-grid img').forEach(img => img.addEventListener('click', () => {
    group = $$('img', img.closest('.image-grid, .cert-grid'));
    show(group.indexOf(img));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }));
  $('.close').addEventListener('click', close);
  $('.prev').addEventListener('click', () => show(idx - 1));
  $('.next').addEventListener('click', () => show(idx + 1));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
});
