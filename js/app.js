/* Movimiento general del sitio. Sin movimiento (o sin GSAP) todo queda visible y utilizable. */
{
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, mov = window.gsap && window.ScrollTrigger && !quieto;
  const num = (n) => n.toLocaleString('en-US'), NS = 'http://www.w3.org/2000/svg';

  /* menú */
  const menu = $('#menu'), ab = $('#abrir'), cab = $('#cabecera');
  const abrir = (si) => { if (si) cab.classList.remove('fuera'); menu.classList.toggle('abierto', si); ab.setAttribute('aria-expanded', si); ab.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú'); document.documentElement.style.overflow = si ? 'hidden' : ''; };
  ab.onclick = () => abrir(!menu.classList.contains('abierto')); addEventListener('keydown', (e) => e.key === 'Escape' && abrir(false));
  let lenis = null; if (mov && window.Lenis && matchMedia('(pointer: fine)').matches) { lenis = new Lenis({ lerp: 0.1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const d = $(a.getAttribute('href')); if (!d) return; e.preventDefault(); abrir(false); const y = d.id === 'inicio' ? 0 : d.getBoundingClientRect().top + scrollY + (d.querySelector(':scope .cruce') && !d.matches('#nosotros') ? d.querySelector('.cruce').offsetHeight * 0.55 : 0) - 70; lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' }); history.replaceState(null, '', a.getAttribute('href')); }));
  let antes = 0; addEventListener('scroll', () => { const y = scrollY; cab.classList.toggle('baja', y > 20); if (Math.abs(y - antes) > 6) { cab.classList.toggle('fuera', y > antes && y > 500 && !menu.classList.contains('abierto')); antes = y; } }, { passive: true });
  const vis = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$('#menu a').forEach((a) => a.classList.toggle('aqui', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main>section[id],footer').forEach((s) => vis.observe(s));

  /* paneles de servicios */
  const pan = $$('.panel'), abre = (p) => pan.forEach((q) => { q.classList.toggle('abierto', q === p); q.setAttribute('aria-expanded', q === p); });
  pan.forEach((p) => { p.onclick = () => abre(p); p.onfocus = () => abre(p); p.onpointerenter = (e) => e.pointerType === 'mouse' && abre(p); });

  /* resultados */
  const RES = [[24587, 'personas beneficiadas de manera directa en México durante 2025', 'una persona'], [17119, 'personas beneficiadas de manera directa en México durante 2024', 'una persona'], [30457, 'personas beneficiadas de manera directa en México durante 2023', 'una persona'], [21700, 'beneficiarios, y más, en Sierra Leona entre 2024 y 2025', 'una persona']];
  $$('[data-r]').forEach((b) => (b.onclick = () => { const [n, t, u] = RES[b.dataset.r]; $$('[data-r]').forEach((c) => c.setAttribute('aria-pressed', c === b)); Puntos.ir(n); const l = $('#leyenda'); l.innerHTML = '<strong></strong> '; l.firstChild.textContent = num(n); l.append(t); $('#unidad').textContent = u; $('#puntos').setAttribute('aria-label', num(n) + ' puntos rojos forman la cifra'); }));
  const BAR = [['Personas desparasitadas', 20644], ['Medicamentos y vitaminas', 15226], ['Dosis de vacunas', 14610], ['Auxiliares diagnósticos', 10024], ['Consultas multidisciplinarias', 8675], ['Pruebas rápidas de ITS', 5450]];
  $('#barras').innerHTML = BAR.map(([t, n]) => `<li><span>${t}</span><div><i style="width:${(n / 20644) * 78}%"></i><b data-n="${n}">${num(n)}</b></div></li>`).join('');

  /* mapas */
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  const EST = ["Ciudad de México", "Estado de México", "Morelos", "Guerrero", "Puebla", "Tlaxcala", "Hidalgo", "Querétaro", "Guanajuato", "Veracruz", "Oaxaca", "Chiapas", "Yucatán", "Quintana Roo", "Jalisco", "San Luis Potosí", "Zacatecas", "Tamaulipas", "Coahuila"];
  const PAI = [['Colombia', 372, 398, 322, 330], ['Guatemala', 281, 357, 262, 330], ['Cuba', 344, 317, 288, 290], ['Haití', 384, 336, 310, 270], ['Sierra Leona', 728, 398, 490, 190], ['Kenia', 1018, 446, 660, 90], ['Nueva York, ONU', 376, 190, 290, 210]];
  const mx = $('#mx'), mu = $('#mundo'), M = window.MAPA, lug = $('#lugares');
  el('path', { d: M.otros }, mx); const est = EST.map((n, i) => el('path', { d: M.e[i], class: 'si' }, mx)), tx = el('text', { 'text-anchor': 'middle', 'font-size': 34 }, mx);
  el('path', { d: M.mundo, class: 'tierra' }, mu); const arc = PAI.map(([, x, y, a, b]) => el('path', { d: `M231 333Q${a} ${b} ${x} ${y}`, class: 'arco', pathLength: 1 }, mu)), fin = PAI.map(([, x, y]) => el('circle', { cx: x, cy: y, r: 6 }, mu)); el('circle', { cx: 231, cy: 333, r: 8 }, mu); const tw = el('text', { 'text-anchor': 'middle', 'font-size': 26 }, mu);
  const letra = () => { const w = mx.clientWidth || 1200; tx.setAttribute('font-size', Math.max(34, 18 * 1200 / w)); tw.setAttribute('font-size', Math.max(26, 17 * 1120 / w)); }; letra(); addEventListener('resize', letra);
  let modo = 'mx', turno = 0, tocado = false;
  const marca = (i) => { const l = modo === 'mx' ? est : arc; l.forEach((e, j) => e.classList.toggle('on', j === i)); $$('button', lug).forEach((e, j) => e.classList.toggle('on', j === i)); if (modo === 'mx') { const c = M.c[i]; tx.textContent = EST[i]; tx.setAttribute('x', Math.min(1040, c[0])); tx.setAttribute('y', c[1] - 40); } else { tw.textContent = PAI[i][0]; tw.setAttribute('x', PAI[i][1]); tw.setAttribute('y', PAI[i][2] + (i === 6 ? -18 : 36)); } };
  const llenar = () => { lug.classList.toggle('dos', modo === 'mx'); lug.innerHTML = (modo === 'mx' ? EST : PAI.map((p) => p[0])).map((n) => `<li><button>${n}</button></li>`).join(''); $$('button', lug).forEach((b, i) => { b.onclick = b.onpointerenter = b.onfocus = () => { tocado = true; marca(i); }; }); turno = 0; marca(0); };
  est.forEach((e, i) => { e.onpointerenter = e.onclick = () => { tocado = true; marca(i); }; }); llenar();
  $$('[data-m]').forEach((b) => (b.onclick = () => { modo = b.dataset.m; tocado = false; $$('[data-m]').forEach((c) => c.setAttribute('aria-pressed', c === b)); mx.classList.toggle('oculto', modo !== 'mx'); mu.classList.toggle('oculto', modo === 'mx'); llenar(); if (mov && modo !== 'mx') { gsap.fromTo(arc, { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, stagger: 0.12, ease: 'power2.inOut', onComplete: () => arc.forEach((a) => (a.style.strokeDasharray = 'none')) }); gsap.fromTo(fin, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, stagger: 0.12, delay: 1, ease: 'back.out(3)' }); } }));
  if (mov) { let ve = false; new IntersectionObserver((e) => (ve = e[0].isIntersecting), { threshold: 0.4 }).observe($('.mapas')); setInterval(() => { if (ve && !tocado && !document.hidden) { turno = (turno + 1) % (modo === 'mx' ? EST : PAI).length; marca(turno); } }, 1500); }

  /* testimonios */
  const VOZ = [['Con Medical Impact he logrado muchísimo en mi vida laboral y como persona, como humano.', 'Litsy Montes de Oca, nutrióloga voluntaria'], ['Tengo la convicción nuevamente que tiene sentido trabajar en la psicología.', 'Valeria Tascón, psicóloga voluntaria'], ['Es una buena experiencia para conocer gente, hay tantas cosas que hacen aquí, son increíbles.', 'Bruce Taylor, médico'], ['Estoy feliz de poder participar con Medical Impact y conocer toda la labor que hacen.', 'Irma Yolanda Kukamal, participante en brigada']];
  let vz = 0; const q = $('blockquote'), qa = $('.cita p');
  const voz = (d) => { vz = (vz + d + VOZ.length) % VOZ.length; const [t, a] = VOZ[vz]; q.innerHTML = ''; ('“' + t + '”').split(' ').forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; s.style.display = 'inline-block'; q.append(s, ' '); }); qa.textContent = a; if (mov) { gsap.fromTo(q.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.028, ease: 'power3.out' }); gsap.fromTo(qa, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.5 }); } };
  voz(0); $('.mover .ant').onclick = () => voz(-1); $('.mover .sig').onclick = () => voz(1);

  /* donativo */
  let latido = null; const mo = $('#monto'), don = () => { const v = +mo.value; $('#mes').textContent = '$' + num(v); $('#anual').textContent = 'MXN al mes, $' + num(v * 12) + ' al año'; mo.style.setProperty('--v', ((v - 30) / 970) * 100 + '%'); $('#corazon').style.setProperty('--lleno', 0.12 + 0.88 * ((v - 30) / 970)); if (latido) latido.timeScale(1 + (v - 30) / 970); }; mo.oninput = don; don();

  /* hilo de vida: baja por los márgenes y late al cruzar de lado */
  const hilo = $('#hilo'), hb = $('.base', hilo), hv = $('.vivo', hilo), hc = $('circle', hilo); let largo = 0, tabla = [];
  function trazar() {
    const m = $('main'), W = m.clientWidth, t0 = m.getBoundingClientRect().top, Y = (e) => e.getBoundingClientRect().top - t0, g = Math.max(9, parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || Math.min(W * 0.025, 40)), r = Math.min(28, g * 1.4), am = Math.min(74, W * 0.09);
    let x = g, y = Y($('.ventana')) + $('.ventana').offsetHeight, d = `M${x} ${y}`;
    $$('.cruce').forEach((c) => { const nx = c.dataset.lado === 'der' ? W - g : g, s = Math.sign(nx - x) || 1, cy = Y(c) + c.offsetHeight / 2, mid = W / 2, u = am / 74; if (nx === x) return;
      d += `V${cy - r}Q${x} ${cy} ${x + s * r} ${cy}H${mid - s * 130 * u}l${s * 26 * u} ${-20 * u}l${s * 24 * u} ${20 * u}h${s * 18 * u}l${s * 20 * u} ${-am}l${s * 34 * u} ${am * 1.6}l${s * 24 * u} ${-am * 0.6}h${s * 26 * u}l${s * 26 * u} ${-24 * u}l${s * 26 * u} ${24 * u}H${nx - s * r}Q${nx} ${cy} ${nx} ${cy + r}`; x = nx; });
    d += `V${Y($('#inspira'))}`; const h = Y($('#inspira'));
    hilo.setAttribute('width', W); hilo.setAttribute('height', h); hilo.style.height = h + 'px'; hb.setAttribute('d', d); hv.setAttribute('d', d); largo = hv.getTotalLength(); tabla = []; let my = -1; for (let i = 0; i <= 500; i++) { const p = hv.getPointAtLength((largo * i) / 500); my = Math.max(my + 0.01, p.y); tabla.push(my); }
    hv.style.strokeDasharray = largo; pintar();
  }
  let pos = 0; const pintar = () => { hv.style.strokeDashoffset = largo * (1 - pos); const p = hv.getPointAtLength(largo * pos); hc.setAttribute('cx', p.x); hc.setAttribute('cy', p.y); };
  if (mov) gsap.ticker.add(() => { if (!largo) return; const y = innerHeight * 0.62 - $('main').getBoundingClientRect().top; let i = 0, j = 500; while (i < j) { const k = (i + j) >> 1; tabla[k] < y ? (i = k + 1) : (j = k); } const o = i / 500; if (Math.abs(o - pos) > 0.00005) { pos += (o - pos) * 0.09; pintar(); } }); else pos = 1;
  let ha = 0; new ResizeObserver(() => { const h = $('main').offsetHeight + innerWidth; if (h !== ha) { ha = h; trazar(); } }).observe($('main'));

  if (mov) {
    gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
    const v = $('.ventana'), vi = $('img', v), vp = $('p', v);
    gsap.timeline({ defaults: { ease: 'power4.out' } }).from('#inicio .ln>*', { yPercent: 115, duration: 1.4, stagger: 0.14 }, 0.1).from('.entrada>*', { y: 30, opacity: 0, duration: 1, stagger: 0.12 }, 0.7).from(v, { clipPath: 'inset(100% 12% 0% 12%)', duration: 1.6, ease: 'power3.inOut' }, 0.35).add(() => gsap.timeline({ scrollTrigger: { trigger: v, start: 'top 92%', end: 'top 8%', scrub: 0.6 } }).fromTo(v, { clipPath: 'inset(0% 12% 0% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }));
    gsap.set(v, { clipPath: 'inset(0% 12% 0% 12%)' });
    gsap.fromTo(vi, { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: v, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(vp, { y: 90, opacity: 0, ease: 'none', scrollTrigger: { trigger: v, start: 'top 45%', end: 'top 5%', scrub: true } });
    const mf = $('.manifiesto'); mf.innerHTML = [...mf.childNodes].map((n) => n.nodeType === 3 ? n.textContent.trim().split(' ').map((w) => `<span>${w}</span>`).join(' ') : n.outerHTML).join(' ');
    $$('.foto', mf).forEach((f) => gsap.from(f, { width: 0, ease: 'none', scrollTrigger: { trigger: mf, start: () => `top+=${f.offsetTop - mf.offsetTop} 88%`, end: '+=260', scrub: true } }));
    $$('.lado').forEach((f) => { gsap.from(f, { clipPath: f.closest('#unete') ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: f, start: 'top 80%' } }); gsap.fromTo($('img', f), { yPercent: 0 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }); });
    gsap.fromTo($$('span', mf), { color: '#d9dce0' }, { color: '#2b3139', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: mf, start: 'top 78%', end: 'bottom 45%', scrub: true } });
    for (const [s, d] of [['.marco img', -13], ['#inspira img', -15], ['#voces figure img', -10]]) gsap.fromTo(s, { yPercent: 0 }, { yPercent: d, ease: 'none', scrollTrigger: { trigger: $(s).parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.marco', { clipPath: 'inset(0 100% 0 0)', duration: 1.5, ease: 'power4.inOut', scrollTrigger: { trigger: '.marco', start: 'top 75%' } });
    gsap.from('.panel', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, stagger: 0.12, ease: 'power4.inOut', scrollTrigger: { trigger: '.paneles', start: 'top 75%' } });
    $$('.historia h2,#servicios h2,#resultados h2,#alcance h2,#equipo h2,#unete h2,#empresas h2,.como,.desglose h3,footer h2').forEach((h) => gsap.from(h, { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
    gsap.from('#donar .ln>*', { yPercent: 115, duration: 1.3, stagger: 0.12, ease: 'power4.out', scrollTrigger: { trigger: '#donar', start: 'top 65%' } });
    gsap.from('#barras i', { scaleX: 0, duration: 1.4, stagger: 0.09, ease: 'power4.out', scrollTrigger: { trigger: '#barras', start: 'top 82%' } });
    $$('.hechos b').forEach((b) => { const o = { n: 0 }; gsap.to(o, { n: +b.dataset.n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '.hechos', start: 'top 85%' }, onUpdate: () => (b.textContent = num(Math.round(o.n))) }); });
    $$('#barras b').forEach((b, i) => { const o = { n: 0 }; gsap.to(o, { n: +b.dataset.n, duration: 1.6, delay: i * 0.09, ease: 'power3.out', scrollTrigger: { trigger: '#barras', start: 'top 82%' }, onUpdate: () => (b.textContent = num(Math.round(o.n))) }); });
    /* un día de brigada: el sol cruza el cielo y cada foto se abre desde él */
    const jo = $('#jornada'), sol = $('.cielo i'), ci = $('.cielo'), es = $('.escena'), fo = $$('#jornada li img'), te = $$('#jornada li div'), arco = $('.cielo path'); jo.classList.add('viva');
    const tono = gsap.utils.interpolate(['#ffeede', '#fff8f2', '#ffffff', '#fff6ef', '#ffe3d8']), K = fo.length - 1;
    const dia = (p) => {
      const w = ci.clientWidth, h = ci.clientHeight, x = p * w, y = h * (1 - 3.9 * p * (1 - p)); sol.style.transform = `translate(${x}px,${y}px)`; es.style.setProperty('--cielo', tono(p));
      const f = Math.min(1, Math.max(0, (p - 0.03) / 0.9)) * K, sx = ci.offsetLeft + x, sy = ci.offsetTop + y;
      fo.forEach((im, i) => { const u = i ? Math.min(1, Math.max(0, (f - i + 0.72) / 0.6)) : 1, e = u * u * (3 - 2 * u), l = sx - im.offsetLeft, t = sy - im.offsetTop; im.style.visibility = u > 0 ? 'visible' : 'hidden'; im.style.clipPath = i && u < 1 ? `circle(${e * Math.hypot(Math.max(l, im.offsetWidth - l), im.offsetHeight - t) * 1.02}px at ${l}px ${t}px)` : 'none'; });
      te.forEach((d, i) => { const a = i ? Math.min(1, Math.max(0, (f - i + 0.42) / 0.24)) : 1, b = i < K ? Math.min(1, Math.max(0, (f - i - 0.36) / 0.2)) : 0; d.style.opacity = a * (1 - b); d.style.transform = `translateY(${(1 - a) * 44 - b * 44}px)`; });
    };
    const reloj = { p: 0 }; gsap.to(reloj, { p: 1, ease: 'none', onUpdate: () => dia(reloj.p), scrollTrigger: { trigger: jo, start: 'top top', end: 'bottom bottom', scrub: 0.5, onRefresh: () => dia(reloj.p) } }); dia(0); fo.forEach((f) => (f.loading = 'eager'));
    /* la línea de vida termina en un corazón */
    const cg = $('#corazon g'); gsap.set(cg, { svgOrigin: '1060 130' }); gsap.set(['#corazon .lat', '#corazon .con'], { strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set('#corazon .rel', { opacity: 0 }); latido = gsap.timeline({ repeat: -1, paused: true }).to(cg, { scale: 1.09, duration: 0.14, ease: 'power2.out' }).to(cg, { scale: 1, duration: 0.2 }).to(cg, { scale: 1.06, duration: 0.14 }).to(cg, { scale: 1, duration: 0.35 }).to({}, { duration: 0.75 });
    gsap.timeline({ scrollTrigger: { trigger: '#corazon', start: 'top 78%', toggleActions: 'play none none none' } }).to('#corazon .lat', { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }).to('#corazon .con', { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, '-=0.15').to('#corazon .rel', { opacity: 1, duration: 0.7 }).add(() => latido.play());
    ScrollTrigger.create({ trigger: '#donar', onToggle: (s) => { if (latido.time() > 0) s.isActive ? latido.play() : latido.pause(); } });
    $$('.pasos').forEach((ps) => { const li = $$('li', ps); ScrollTrigger.create({ trigger: ps, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: (s) => { ps.style.setProperty('--av', s.progress); li.forEach((l, i) => l.classList.toggle('ya', s.progress >= i / 3.6)); } }); });
    if (matchMedia('(pointer: fine)').matches) $$('.boton').forEach((b) => { b.onpointermove = (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.5 }); }; b.onpointerleave = () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.45)' }); });
    addEventListener('load', () => ScrollTrigger.refresh()); document.fonts.ready.then(() => ScrollTrigger.refresh());
  } else $$('.pasos li').forEach((l) => l.classList.add('ya'));
}
