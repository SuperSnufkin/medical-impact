/* Entrevistas, podcast y redes. Cada video es un enlace normal a YouTube; aquí se abre dentro del sitio. */
{
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const mov = window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches, fino = matchMedia('(pointer: fine)').matches;

  /* visor: la miniatura crece hasta convertirse en el reproductor */
  const vi = $('#visor'), ma = $('.marcov', vi), cu = $('.cuadro', vi), im = $('img', ma), sin = $('.sin', vi); let origen = null;
  const poner = (id) => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = 'Video de YouTube'; cu.replaceChildren(f); };
  document.addEventListener('securitypolicyviolation', (e) => { if (/frame|child/.test(e.effectiveDirective || e.violatedDirective) && vi.open) { cu.replaceChildren(); sin.hidden = false; } });
  const ver = (a) => {
    origen = a; const mi = $('.mini img', a); ma.classList.toggle('alto', 'v' in a.dataset); im.hidden = !mi; if (mi) im.src = mi.currentSrc || mi.src; sin.hidden = true; $('.barra strong', vi).textContent = a.dataset.t || ''; $('.barra a', vi).href = a.href; vi.showModal(); document.documentElement.style.overflow = 'hidden';
    if (mov && mi) { const o = mi.parentElement.getBoundingClientRect(), d = ma.getBoundingClientRect(); gsap.fromTo(ma, { x: o.left + o.width / 2 - d.left - d.width / 2, y: o.top + o.height / 2 - d.top - d.height / 2, scaleX: o.width / d.width, scaleY: o.height / d.height }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.75, ease: 'power4.inOut', clearProps: 'transform', onComplete: () => vi.open && poner(a.dataset.yt) }); gsap.fromTo('.barra', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.5 }); } else poner(a.dataset.yt);
  };
  $$('a[data-yt]').forEach((a) => a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || !vi.showModal) return; e.preventDefault(); if (!arrastro) ver(a); }));
  vi.addEventListener('close', () => { cu.replaceChildren(); document.documentElement.style.overflow = ''; origen && origen.focus({ preventScroll: true }); });
  $('.barra button', vi).onclick = () => vi.close(); vi.onclick = (e) => e.target === vi && vi.close();

  /* riel de entrevistas: se arrastra, se desliza o se avanza con las flechas */
  const ri = $('.riel'), [an, si] = $$('.flechas button'), av = $('.avance b'); let arrastro = false;
  const paso = () => $('.video', ri).offsetWidth + parseFloat(getComputedStyle(ri).columnGap), mover = (d) => ri.scrollBy({ left: d * paso() * Math.max(1, Math.floor(innerWidth / paso()) - 1), behavior: mov ? 'smooth' : 'auto' });
  an.onclick = () => mover(-1); si.onclick = () => mover(1);
  const est = () => { const t = ri.scrollWidth - ri.clientWidth, p = ri.clientWidth / ri.scrollWidth; an.disabled = ri.scrollLeft < 4; si.disabled = ri.scrollLeft > t - 4; av.style.transform = `scaleX(${Math.min(1, p + (1 - p) * (t > 0 ? ri.scrollLeft / t : 1))})`; };
  ri.addEventListener('scroll', est, { passive: true }); addEventListener('resize', est); est();
  let x0 = null, s0 = 0; ri.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { x0 = e.clientX; s0 = ri.scrollLeft; arrastro = false; } }); ri.addEventListener('dragstart', (e) => e.preventDefault());
  addEventListener('pointermove', (e) => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 6) { arrastro = true; ri.classList.add('agarrado'); } if (arrastro) ri.scrollLeft = s0 - d; });
  addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; ri.classList.remove('agarrado'); setTimeout(() => (arrastro = false), 60); });

  /* podcast: la onda cambia con cada episodio y responde al cursor */
  const on = $('#onda'), cx = on.getContext('2d'), N = 120; let W = 0, H = 0, meta = [], act = new Array(N).fill(0.04), px = -1e4, fz = 0, vis = false;
  const forma = (k) => { let s = k * 7919 + 17; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), a = 2 + r() * 3, b = 5 + r() * 6, f = r() * 6; return Array.from({ length: N }, (_, i) => { const u = i / N; return 0.05 + Math.pow(Math.sin(Math.PI * u), 0.7) * (0.16 + 0.84 * Math.pow(Math.abs(Math.sin(u * a * 3 + f) * Math.cos(u * b * 2.3 + f)), 1.1)) * (0.45 + 0.55 * r()); }); };
  const talla = () => { const d = Math.min(2, devicePixelRatio || 1); W = on.clientWidth; H = on.clientHeight; on.width = W * d; on.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); if (!vis || !mov) dibujar(0); };
  function dibujar(t) { cx.clearRect(0, 0, W, H); const w = W / N, g = Math.max(2, w * 0.42); cx.lineCap = 'round'; cx.lineWidth = g; for (let i = 0; i < N; i++) { const x = (i + 0.5) * w, c = Math.exp(-(((x - px) / 110) ** 2)) * fz; act[i] += (meta[i] - act[i]) * (mov ? 0.07 : 1); const h = Math.max(1, Math.min(H * 0.48 - g, H * 0.42 * act[i] * (mov ? 0.86 + 0.14 * Math.sin(t * 2.1 + i * 0.55) : 1) + c * H * 0.2)); cx.strokeStyle = c > 0.35 ? '#c8101e' : `rgba(200,16,30,${0.38 + 0.62 * Math.min(1, act[i] * 1.5)})`; cx.beginPath(); cx.moveTo(x, H / 2 - h); cx.lineTo(x, H / 2 + h); cx.stroke(); } }
  const ah = $('.ahora'), va = $('.video', ah), ep = $$('.episodios button');
  const elegir = (i) => { const b = ep[i], t = $('strong', b).textContent, s = $('span', b).textContent; ep.forEach((c) => c.setAttribute('aria-pressed', c === b)); meta = forma(i + 3); const g = $('.mini img', va), ant = g.src;
    va.dataset.yt = b.dataset.yt; va.dataset.t = s + ', ' + t; va.href = 'https://www.youtube.com/watch?v=' + b.dataset.yt; g.src = b.dataset.img; $('h3', ah).textContent = t; $('.serie', ah).textContent = s + ', ' + $('small', b).textContent; $('.res', ah).textContent = b.dataset.d; $('.boton', ah).href = b.dataset.sp;
    if (mov) { $$('.capa', va).forEach((c) => c.remove()); const c = new Image(); c.className = 'capa'; c.alt = ''; c.src = ant; c.style.cssText = 'position:absolute;inset:0'; g.after(c); gsap.to(c, { clipPath: 'inset(0 0 0 100%)', startAt: { clipPath: 'inset(0 0 0 0%)' }, duration: 0.9, ease: 'power4.inOut', onComplete: () => c.remove() }); gsap.fromTo($$('h3,.serie,.res', ah), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out' }); } else dibujar(0); };
  ep.forEach((b, i) => (b.onclick = () => elegir(i))); meta = forma(3); new ResizeObserver(talla).observe(on);
  on.onpointermove = (e) => { px = e.clientX - on.getBoundingClientRect().left; if (mov) gsap.to({ v: fz }, { v: 1, duration: 0.3, onUpdate() { fz = this.targets()[0].v; } }); }; on.onpointerleave = () => { if (mov) gsap.to({ v: fz }, { v: 0, duration: 0.8, onUpdate() { fz = this.targets()[0].v; } }); };
  if (mov) { new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(on); gsap.ticker.add((t) => vis && !document.hidden && dibujar(t)); }

  /* redes: una foto acompaña al cursor */
  const as = $('#asoma'); if (fino && mov) { const qx = gsap.quickTo(as, 'x', { duration: 0.6, ease: 'power3' }), qy = gsap.quickTo(as, 'y', { duration: 0.6, ease: 'power3' }); $$('.canales a').forEach((a) => { a.onpointerenter = () => { $('img', as).src = a.dataset.img; as.classList.add('si'); }; a.onpointerleave = () => as.classList.remove('si'); }); $('.canales').onpointermove = (e) => { qx(Math.min(innerWidth - 150, e.clientX + 60)); qy(e.clientY); }; }

  if (mov) {
    $$('#entrevistas h2,#podcast h2,#redes h2').forEach((h) => gsap.from(h, { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
    for (const s of ['.riel', '.vividos', '.recientes', '.ahora']) gsap.from($$('.mini', $(s)), { clipPath: 'inset(100% 0 0 0)', duration: 1.3, stagger: 0.1, ease: 'power4.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: s, start: 'top 80%' } });
    gsap.from('.canales li', { y: 50, opacity: 0, duration: 1, stagger: 0.07, ease: 'power4.out', scrollTrigger: { trigger: '.canales', start: 'top 85%' } });
    ScrollTrigger.sort(); ScrollTrigger.refresh();
  }
}
