/* =====================================================================
   ORGANIGRAMA. EDITA AQUÍ a las personas: [tratamiento, nombre, apellidos, cargo, foto]
   La foto es el nombre del archivo en /equipo (sin extensión). Vacío = iniciales.
   ===================================================================== */
const EQUIPO = {
  centro: ['Dr.', 'Giorgio Alberto', 'Franyuti Kelly', 'Dirección Ejecutiva', 'giorgio'],
  consejo: ['', 'Consejo', 'Directivo', 'Órgano de gobierno', ''],
  medica: { titulo: 'Dirección Médica', lider: ['Dra.', 'Areli Yazmín', 'Pérez Olmos', 'Dirección Médica', 'areli'], personas: [
    ['', 'Maricruz', 'González Martínez', 'Asistente de Dirección Médica', 'maricruz'],
    ['L.E.', 'Gabriel', 'Sánchez Sánchez', 'Coordinación de operaciones y voluntariado', 'gabriel'],
    ['L.E.', 'Jaquelin', 'Domínguez López', 'Coordinación de operaciones y voluntariado', 'jaquelin'],
    ['Psic.', 'Fabiola', 'Beltrán Florín', 'Coordinación de Educación continua en salud', 'fabiola'],
    ['Nut.', 'Laura Elena', 'Salmeron Ciron', 'VIH-M POX Sexual Health for All', 'lauras'],
    ['Dra.', 'Diana Jimena', 'Cárdenas López', 'Salud sexual y reproductiva', 'diana'],
    ['Lic.', 'Axel', 'Hernández Mata', 'Fisioterapia', 'axel'],
    ['', 'Carlos Eduardo', 'Barrios Trinidad', 'Odontólogo', 'carlos'],
    ['Dr.', 'Roberto', 'Castellanos Guadarrama', 'Médico brigadista', 'roberto'],
    ['Dra.', 'Montserrat', 'Sibaja Figueroa', 'Médica brigadista', 'montserrat'],
    ['Dra.', 'Brenda', 'Paredes Lorencez', 'Médica brigadista', 'brendap'],
    ['Dra.', 'Candy Suggey', 'Aparicio Vérez', 'Médica brigadista', 'candy'],
    ['Dra.', 'Katherine', 'Anguiano Barrales', 'Médica brigadista', 'katherine'],
    ['Dra.', 'Wetsaida', 'Barthold', 'Médica brigadista', 'wetsaida'],
    ['Dr.', 'Jairo Enrique', 'Montuy de la Cruz', 'Médico brigadista', 'jairo'],
    ['', 'Brenda Esther', 'Bravo Velasco', 'Coordinación de Almacén', ''],
    ['', 'Mónica Adriana', 'Arteaga Campos', 'Auxiliar de Almacén', ''] ] },
  desarrollo: { titulo: 'Desarrollo y Vinculación', lider: ['Mtr.', 'José Alberto', 'Cernicchiaro Guadarrama', 'Dirección de Desarrollo y Vinculación', 'jose'], personas: [
    ['C.P.', 'Mónica', 'Razo Martínez', 'Coordinación de contabilidad y análisis financiero', 'monicar'],
    ['Dr.', 'Enrique Israel', 'Monroy Jiménez', 'Monitoreo y Evaluación', 'enrique'],
    ['Lic.', 'Sergio Antonio', 'Gomar Hernández', 'Recursos Humanos y Legal', 'sergio'],
    ['Dr.', 'José Armando', 'Acoltzi Paredes', 'Diplomacia de la Ciencia', 'armando'],
    ['Dr.', 'Rodrigo Ignacio', 'Martínez Hernández', 'Oficial de Diplomacia de la Ciencia', 'rodrigo'],
    ['Lic.', 'Bonnie Sue', 'Balcázar Arriaga', 'Coordinación de alianzas estratégicas', 'bonnie'],
    ['Mtr.', 'Gonzalo', 'Aguilar Soria', 'Coordinación de Proyectos en Salud Global y Voluntariado', 'gonzaloa'],
    ['Lic.', 'Laura Adriana', 'Nava Reyna', 'Coordinación de Alianzas Estratégicas de Alto Impacto', ''] ] },
  comunicacion: { titulo: 'Comunicación Social', lider: ['LSP.', 'Mariana', 'Paniagua Zavala', 'Coordinación de Comunicación Social', 'mariana'], personas: [
    ['Lic.', 'Gonzalo Enrique', 'Pólito Cuellar', 'Oficial de Imagen Institucional', 'polito'],
    ['Lic.', 'Israel', 'Gaspar Bistrain', 'Creativo Visual y Audiovisual Institucional', 'israel'],
    ['', 'Samuel', 'Mejía Cabrera', 'Gestión de producción audiovisual y Comunidad digital', 'samuel'] ] },
};
{
  const caja = document.getElementById('organigrama'), svg = caja.querySelector('svg'), capa = document.getElementById('nodos'), dedo = document.getElementById('puntero'), ficha = document.getElementById('ficha');
  const bot = document.getElementById('recorrido'), areas = [...document.querySelectorAll('#areas [data-a]')], quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const AR = ['medica', 'desarrollo', 'comunicacion'], N = [];
  const mk = (p, area, rol, padre) => {
    const [tr, no, ap, ca, fo] = p, b = document.createElement('button'), r = document.createElement('div'), ini = no[0] + ap[0];
    b.className = 'nodo'; b.setAttribute('aria-label', [tr, no, ap].join(' ').trim() + ', ' + ca); b.innerHTML = '<span class="cara">' + (fo ? '<img src="' + (window.MI_BASE || '') + 'equipo/' + fo + '-m.jpg" alt="" draggable="false">' : ini) + '</span>';
    r.className = 'rotulo' + (rol !== 'persona' ? ' gran' : ''); r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<b></b><span></span>';
    const n = { p, area, rol, padre, b, r, x: 0, y: 0, s: 0, o: 0, t: 0, tx: 0, ty: 0, ts: 0, to: 0, tt: 0, ret: 0, f: Math.random() * 6.28, pulso: Math.random() };
    capa.append(b, r); b.onclick = () => { parar(); tocar(n); };
    if (padre) { n.li = document.createElementNS('http://www.w3.org/2000/svg', 'path'); n.pu = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); svg.append(n.li, n.pu); }
    N.push(n); return n;
  };
  const giorgio = mk(EQUIPO.centro, 'raiz', 'centro'); mk(EQUIPO.consejo, 'raiz', 'consejo', giorgio);
  for (const a of AR) { const l = mk(EQUIPO[a].lider, a, 'lider', giorgio); EQUIPO[a].personas.forEach((p) => mk(p, a, 'persona', l)); }
  const de = (a) => N.filter((n) => n.area === a && n.rol === 'persona'), lider = (a) => N.find((n) => n.area === a && n.rol === 'lider');
  let W = 0, H = 0, foco = 'raiz', activo = false, dentro = false, raf = 0, auto = !quieto.matches, reloj = 0, elegido = null, movil = false;

  /* Brigada de ejemplo: se forma en círculo, con una persona por especialidad y médicos al azar. */
  const nom = (f) => N.find((n) => n.p[4] === f), azar = (l, k) => [...l].sort(() => Math.random() - 0.5).slice(0, k), centro = document.getElementById('centro'); let ronda = [];
  function formar() {
    const med = azar(N.filter((n) => /brigadista/.test(n.p[3])), 4), [co] = azar([nom('gabriel'), nom('jaquelin')], 1), [cm] = azar([nom('israel'), nom('polito'), nom('samuel')], 1);
    ronda = [[co, 'Coordinación'], [med[0], 'Medicina'], [nom('fabiola'), 'Psicología'], [med[1], 'Medicina'], [nom('lauras'), 'Nutrición'], [nom('axel'), 'Fisioterapia'], [cm, 'Comunicación'], [med[2], 'Medicina'], [nom('carlos'), 'Odontología'], [nom('diana'), 'Salud sexual'], [med[3], 'Medicina'], [nom('brendae') || N.find((n) => n.p[1] === 'Brenda Esther'), 'Almacén']];
  }
  const rotular = (n, corto) => { const b = n.r.firstChild, s = n.r.lastChild; if (n.rol !== 'persona' && foco === 'raiz') { b.textContent = n.rol === 'lider' ? EQUIPO[n.area].titulo : n.p[1] + ' ' + n.p[2]; s.textContent = n.rol === 'lider' ? [n.p[0], n.p[1].split(' ')[0], n.p[2].split(' ')[0]].join(' ') : n.p[3]; }
    else if (corto) { b.textContent = n.p[1].split(' ')[0]; s.textContent = n.p[2].split(' ')[0]; } else { b.textContent = n.p[1] + ' ' + n.p[2]; s.textContent = n.p[3]; } };
  const poner = (n, x, y, s, o, t, ret) => { n.tx = x; n.ty = y; n.ts = s; n.to = o; n.tt = t; n.ret = ret || 0; n.b.tabIndex = o > 0.5 ? 0 : -1; n.b.style.pointerEvents = o > 0.5 ? 'auto' : 'none'; };

  const n0 = (n, w) => { n.r.style.width = w + 'px'; n.r.style.marginLeft = -w / 2 + 'px'; };
  function acomodar(a) {
    foco = a; areas.forEach((b) => b.setAttribute('aria-pressed', b.dataset.a === a));
    const cx = W / 2, cy = H / 2; centro.classList.toggle('ver', a === 'brigada'); N.forEach((n) => (n.enl = null)); N.forEach((n) => { n.r.style.width = n.r.style.marginLeft = ''; });
    if (a === 'brigada') {
      formar(); const en = ronda.map((r) => r[0]), rx = movil ? W * 0.375 : Math.min(W * 0.36, 500), ry = movil ? H * 0.385 : H * 0.355;
      N.filter((n) => !en.includes(n)).forEach((n) => { const g = Math.atan2(n.ty - cy, n.tx - cx) || 0; poner(n, cx + Math.cos(g) * W * 0.7, cy + Math.sin(g) * H * 0.75, 0.2, 0, 0); });
      ronda.forEach(([n, rol], i) => { const g = (i / ronda.length) * 6.2832 - 1.5708; n.enl = ronda[(i + 1) % ronda.length][0]; n0(n, movil ? 88 : 170); n.r.firstChild.textContent = movil ? n.p[1].split(' ')[0] : n.p[1].split(' ')[0] + ' ' + n.p[2].split(' ')[0]; n.r.lastChild.textContent = rol; poner(n, cx + Math.cos(g) * rx, cy + Math.sin(g) * ry - 22, movil ? 0.6 : 0.88, 1, 1, i * 110); });
    } else if (a === 'raiz') {
      const consejo = N[1]; N.slice(0, 2).forEach((n) => rotular(n));
      if (movil) { n0(consejo, 110); n0(giorgio, 190); }
      poner(giorgio, movil ? W * 0.38 : cx, movil ? 92 : cy - 10, movil ? 1.3 : 1.6, 1, 1); poner(consejo, movil ? W * 0.82 : cx, movil ? 78 : H * 0.12, movil ? 0.6 : 0.72, 1, 1, 100);
      const L = movil ? { medica: [0.245, 0.4], desarrollo: [0.755, 0.4], comunicacion: [0.755, 0.745] } : { medica: [0.27, 0.42], desarrollo: [0.73, 0.42], comunicacion: [0.5, 0.79] };
      AR.forEach((k, i) => {
        const l = lider(k), q = de(k), [u, v] = L[k]; rotular(l); if (movil) { n0(l, 160); l.r.lastChild.textContent = ''; } poner(l, W * u, H * v, movil ? 0.74 : 1.12, 1, 1, 150 + i * 160);
        q.forEach((n, j) => {
          let x, y; const m = q.length;
          if (movil) { { const c = k === 'comunicacion' ? 3 : 4, f = Math.floor(j / c); x = W * u + ((j % c) - (c - 1) / 2) * W * 0.112; y = H * v + 113 + f * W * 0.115; } }
          else if (k === 'comunicacion') { x = W * u + (j - 1) * 190 + (j === 1 ? 0 : 0); y = H * v + (j === 1 ? 0 : -10); if (j === 1) { x = W * u + 300; } if (j === 2) x = W * u + 200; if (j === 0) x = W * u - 200; y = H * v + (j === 1 ? 40 : 10); }
          else { const d = k === 'medica' ? -1 : 1, f = m > 9 ? (j < 7 ? 0 : 1) : 0, cu = m > 9 ? (f ? 10 : 7) : m, jj = f ? j - 7 : j, an = ((jj + 0.5) / cu - 0.5) * (f ? 3.3 : 3.0), ra = f ? 1.62 : 1; x = W * u + d * Math.cos(an) * Math.min(W * 0.135, 190) * ra; y = H * v + Math.sin(an) * H * 0.235 * ra * (f ? 0.93 : 1); }
          poner(n, x, y, movil ? 0.37 : 0.56, 1, 0, 500 + i * 160 + j * 45);
        });
      });
    } else {
      const l = lider(a), q = de(a), otros = N.filter((n) => n.area !== a);
      otros.forEach((n) => { const g = Math.atan2(n.ty - cy, n.tx - cx) || 0; poner(n, cx + Math.cos(g) * W * 0.75, cy + Math.sin(g) * H * 0.75, 0.2, 0, 0); });
      rotular(l); const co = movil ? 4 : q.length > 9 ? 6 : Math.min(4, q.length), fi = Math.ceil(q.length / co);
      const x0 = movil ? W * 0.02 : W * 0.29, x1 = movil ? W * 0.98 : W * 0.975, y0 = movil ? 232 : H * 0.03, y1 = H - 8, dx = (x1 - x0) / co, dy = Math.min((y1 - y0) / fi, movil ? (fi > 2 ? 122 : 170) : 300), top = (y0 + y1 - dy * fi) / 2;
      poner(l, movil ? cx : W * 0.145, movil ? 80 : cy - 30, movil ? 1.15 : 1.9, 1, 1);
      const s = movil ? (fi > 2 ? 0.58 : 0.74) : q.length > 9 ? Math.min(1, (dy - 74) / 125) : 1.3;
      q.forEach((n, j) => { const f = Math.floor(j / co), en = Math.min(co, q.length - f * co); rotular(n, movil); const an = Math.min(movil ? 88 : 230, dx - 12); n0(n, an); poner(n, x0 + dx * ((j % co) + 0.5 + (co - en) / 2), (movil ? y0 : top) + dy * f + (movil ? 38 : dy / 2 - 34), s, 1, 1, 180 + j * 55); });
    }
    const ya = performance.now(); N.forEach((n) => { n.desde = ya + n.ret; if (quieto.matches) { n.x = n.tx; n.y = n.ty; n.s = n.ts; n.o = n.to; n.t = n.tt; } });
    correr();
  }
  function cuadro(t) {
    raf = 0;
    for (const n of N) {
      if (activo && t >= n.desde && !quieto.matches) { const k = 0.085; n.x += (n.tx - n.x) * k; n.y += (n.ty - n.y) * k; n.s += (n.ts - n.s) * k; n.o += (n.to - n.o) * k; n.t += (n.tt - n.t) * 0.07; }
      const v = quieto.matches || !auto && !dentro ? 0 : 1, am = movil ? 2.5 : 5; n.fx = n.x + v * Math.sin(t / 1500 + n.f) * am; n.fy = n.y + v * Math.cos(t / 1900 + n.f * 1.7) * am;
      n.b.style.transform = 'translate(' + n.fx.toFixed(1) + 'px,' + n.fy.toFixed(1) + 'px) scale(' + n.s.toFixed(3) + ')'; n.b.style.opacity = n.o.toFixed(2); n.b.style.visibility = n.o < 0.02 ? 'hidden' : 'visible';
      n.r.style.transform = 'translate(' + n.fx.toFixed(1) + 'px,' + (n.fy + 50 * n.s + 9).toFixed(1) + 'px)'; n.r.style.opacity = (n.t * n.o).toFixed(2);
    }
    for (const n of N) if (n.padre) {
      const a = n.enl || n.padre, mx = (a.fx + n.fx) / 2, my = (a.fy + n.fy) / 2, hor = !n.enl && foco !== 'raiz' && !movil && n.rol === 'persona';
      const c = hor ? [mx, a.fy, mx, n.fy] : [mx + (n.fy - a.fy) * 0.08, my - (n.fx - a.fx) * 0.08, mx + (n.fy - a.fy) * 0.08, my - (n.fx - a.fx) * 0.08];
      n.li.setAttribute('d', 'M' + a.fx + ' ' + a.fy + 'C' + c + ' ' + n.fx + ' ' + n.fy); const o = Math.min(a.o, n.o); n.li.style.opacity = o;
      n.pulso = (n.pulso + (quieto.matches ? 0 : 0.0042)) % 1.6; const u = Math.min(1, n.pulso), w = 1 - u; const px = w * w * w * a.fx + 3 * w * w * u * c[0] + 3 * w * u * u * c[2] + u * u * u * n.fx, py = w * w * w * a.fy + 3 * w * w * u * c[1] + 3 * w * u * u * c[3] + u * u * u * n.fy;
      n.pu.setAttribute('cx', px); n.pu.setAttribute('cy', py); n.pu.setAttribute('r', n.rol === 'persona' ? 2.6 : 4); n.pu.style.opacity = n.pulso < 1 && !quieto.matches ? o : 0;
    }
    if (dentro && !quieto.matches) correr();
  }
  const correr = () => { if (!raf) raf = requestAnimationFrame(cuadro); };

  function tocar(n) {
    if (foco === 'raiz' && n.area !== 'raiz') { acomodar(n.area); return; }
    if (n.rol === 'consejo') { abrir(n); return; }
    abrir(n);
  }
  const lista = () => foco === 'raiz' ? N.slice(0, 2) : foco === 'brigada' ? ronda.map((r) => r[0]) : [lider(foco), ...de(foco)];
  function abrir(n) {
    elegido = n; const [tr, no, ap, ca, fo] = n.p, im = ficha.querySelector('img'), h = ficha.querySelector('h3'), en = ficha.querySelector('a');
    ficha.hidden = false; im.style.display = fo ? '' : 'none'; if (fo) { im.src = (window.MI_BASE || '') + 'equipo/' + fo + '.jpg'; im.alt = 'Retrato de ' + no + ' ' + ap; } ficha.querySelector('.foto span').textContent = fo ? '' : no[0] + ap[0];
    h.textContent = (tr ? tr + ' ' : '') + no + ' '; const b = document.createElement('b'); b.textContent = ap; h.append(b);
    ficha.querySelector('p').textContent = ca; ficha.querySelector('small').textContent = n.area === 'raiz' ? 'Medical Impact' : EQUIPO[n.area].titulo;
    en.hidden = n !== giorgio; if (n === giorgio) { en.href = 'mailto:giorgio.franyuti@medical-impact.org'; en.textContent = 'giorgio.franyuti@medical-impact.org'; }
    if (!quieto.matches && window.gsap) { gsap.fromTo(ficha.querySelector('.foto'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.9, ease: 'power4.out' }); gsap.fromTo(im, { scale: 1.25 }, { scale: 1, duration: 1.3, ease: 'power3.out' }); gsap.fromTo(ficha.querySelectorAll('.datos>*'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.12, ease: 'power3.out' }); }
  }
  const cerrar = () => { if (!ficha.hidden) { ficha.hidden = true; elegido && elegido.b.focus({ preventScroll: true }); } };
  const paso = (d) => { parar(); const l = lista(), i = l.indexOf(elegido); abrir(l[(i + d + l.length) % l.length]); };
  ficha.querySelector('.cerrar').onclick = cerrar; ficha.querySelector('.ant').onclick = () => paso(-1); ficha.querySelector('.sig').onclick = () => paso(1);
  ficha.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowRight') paso(1); if (e.key === 'ArrowLeft') paso(-1); });
  areas.forEach((b) => (b.onclick = () => { parar(); ficha.hidden = true; acomodar(b.dataset.a); }));

  /* Recorrido automático: un puntero muestra que el organigrama se puede tocar. */
  const espera = (ms) => new Promise((r) => { reloj = setTimeout(r, ms); });
  let vuelta = 0;
  async function recorrer() {
    const v = ++vuelta, sigue = () => auto && dentro && v === vuelta; await espera(3400);
    while (sigue()) for (const a of AR) {
      const n = lider(a), g = window.gsap; if (!sigue()) return;
      if (g) { g.fromTo(dedo, { x: W * 0.5, y: H * 0.95, opacity: 0, scale: 1 }, { x: n.tx, y: n.ty, opacity: 1, duration: 1.1, ease: 'power3.inOut' }); await espera(1150); if (!sigue()) break; n.b.classList.add('toque'); g.to(dedo, { scale: 2.6, opacity: 0, duration: 0.5, ease: 'power2.out' }); }
      await espera(260); n.b.classList.remove('toque'); if (!sigue()) break; acomodar(a); await espera(5200); if (!sigue()) break; if (a === 'comunicacion') { acomodar('brigada'); await espera(6500); if (!sigue()) break; } acomodar('raiz'); await espera(3200); if (!sigue()) break;
    }
  }
  document.getElementById('otra').onclick = () => { parar(); ficha.hidden = true; acomodar('brigada'); };
  const pintar = () => { bot.setAttribute('aria-pressed', auto); bot.lastChild.textContent = auto ? 'Pausar recorrido' : 'Ver recorrido'; };
  function parar() { if (!auto) return; auto = false; vuelta++; clearTimeout(reloj); window.gsap && gsap.killTweensOf(dedo); dedo.style.opacity = 0; N.forEach((n) => n.b.classList.remove('toque')); pintar(); }
  bot.onclick = () => { if (auto) parar(); else { auto = true; pintar(); ficha.hidden = true; acomodar('raiz'); recorrer(); } };
  function medir() { W = caja.clientWidth; H = caja.clientHeight; movil = W < 760; if (!activo) N.forEach((n) => { n.x = W / 2; n.y = H / 2; }); acomodar(foco); }
  let ancho = 0; new ResizeObserver(() => { if (caja.clientWidth !== ancho) { ancho = caja.clientWidth; medir(); if (activo) N.forEach((n) => (n.desde = 0)); } }).observe(caja);
  new IntersectionObserver((e) => {
    dentro = e[0].isIntersecting;
    if (dentro) { if (!activo) { activo = true; acomodar(foco); } correr(); if (auto) recorrer(); } else { vuelta++; clearTimeout(reloj); }
  }, { threshold: 0.3 }).observe(caja);
  if (quieto.matches) { activo = true; } pintar();
}
