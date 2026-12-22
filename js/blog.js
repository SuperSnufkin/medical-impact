/* Blog dentro de la página: las notas se leen aquí mismo, con el texto y las fotos que están publicados en WordPress.
   Newsletter: se envía sin salir de la página. */
{
  const $ = (s, c = document) => c.querySelector(s), nodo = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const mov = window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 'https://medical-impact.org/', B = window.MI_BASE || '', API = window.MI_REST ? [window.MI_REST] : [W + 'wp-json/wp/v2/', 'https://realmedicalimpact.azurewebsites.net/wp-json/wp/v2/'];
  const BASE = [
    { s: 'salud-mental-en-estudiantes-de-medicina-en-mexico-acciones-de-apoyo-desde-medical-impact', t: 'Salud mental en estudiantes de medicina en México: acciones de apoyo desde Medical Impact', f: '18 de octubre de 2025', i: 'estudiantes', r: 'La carrera exige mucho. Qué dicen los estudios sobre la ansiedad y la depresión de quienes la cursan, y cómo podemos acompañarles.' },
    { s: 'adultos-mayores-indigenas-retos-y-necesidades-en-salud', t: 'Adultos mayores indígenas: retos y necesidades en salud', f: '18 de octubre de 2025', i: 'mayores' },
    { s: 'detecta-y-previene-el-paludismo-lo-que-debes-saber-sobre-esta-enfermedad-causada-por-mosquitos', t: 'Detecta y previene el paludismo: lo que debes saber sobre esta enfermedad causada por mosquitos', f: '15 de abril de 2025', i: 'paludismo' },
    { s: 'salud-para-todos-una-promesa-aun-incumplida', t: 'Salud para todos: una promesa aún incumplida', f: '11 de abril de 2025' },
    { s: 'entendiendo-las-enfermedades-congenitas-que-son-y-como-se-diagnostican-desde-el-nacimiento', t: 'Entendiendo las enfermedades congénitas: qué son y cómo se diagnostican desde el nacimiento', f: '17 de marzo de 2025' },
    { s: '8-de-marzo-dia-de-la-mujer', t: 'La larga lucha de las mujeres por la igualdad de oportunidades cada 8 de marzo', f: '8 de marzo de 2025' },
    { s: 'enfermedades-tropicales-desatendidas-el-esfuerzo-global-para-erradicar-las-etd', t: 'Enfermedades tropicales desatendidas: el esfuerzo global para erradicarlas', f: '3 de marzo de 2025' },
    { s: 'en-la-lucha-contra-el-cancer-la-atencion-centrada-en-la-persona-es-la-respuesta', t: 'En la lucha contra el cáncer, la atención centrada en la persona es la respuesta', f: '24 de febrero de 2025' },
    { s: 'un-mundo-preparado-clave-para-la-prevencion-y-control-de-epidemias', t: 'Un mundo preparado es un mundo prevenido para el control de epidemias', f: '7 de febrero de 2025' },
  ].map((n) => ({ ...n, u: W + n.s + '/', i: n.i ? B + 'img/blog/' + n.i + '.jpg' : '' }));
  const conocida = Object.fromEntries(BASE.map((n) => [n.s, n]));
  let notas = window.MI_BLOG && window.MI_BLOG.length ? window.MI_BLOG : BASE, pagina = 1;

  /* lectura desde WordPress */
  const texto = (h) => (new DOMParser().parseFromString(h || '', 'text/html').body.textContent || '').trim();
  const fecha = (d) => { const [a, m, x] = d.slice(0, 10).split('-').map(Number); return new Date(a, m - 1, x).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }); };
  /* si la primera dirección tarda más de 2.5 s, se consulta también la segunda; después se usa la que respondió */
  let buena = '';
  async function pedir(q) {
    const una = async (b, espera) => {
      if (espera) await new Promise((r) => setTimeout(r, espera));
      const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
      try { const r = await fetch(b + 'posts' + (b.includes('?') ? '&' : '?') + q, { signal: c.signal, credentials: 'omit' }); if (r.status === 400) return { j: [], host: new URL(b).origin }; if (!r.ok) throw 0; const j = await r.json(); buena = b; return { j, host: new URL(b).origin }; } finally { clearTimeout(t); }
    };
    const orden = buena ? [buena, ...API.filter((b) => b !== buena)] : API;
    try { return await Promise.any(orden.map((b, i) => una(b, i * 2500))); } catch (e) { return null; }
  }
  const CAMPOS = '&_embed=wp:featuredmedia&_fields=date,slug,link,title,excerpt,_links.wp:featuredmedia,_embedded.wp:featuredmedia';
  const armar = ({ j, host }) => j.map((p) => {
    const m = p._embedded && p._embedded['wp:featuredmedia'] && p._embedded['wp:featuredmedia'][0], z = m && m.media_details && m.media_details.sizes || {}, g = m && ((/png/.test(m.mime_type) ? z.medium_large : z.large) || z.medium_large || m), k = conocida[p.slug] || {};
    let r = k.r || texto(p.excerpt && p.excerpt.rendered).replace(/^Autor:.*?(?=Introducción)/, '').replace(/^Introducción\s+/, ''); if (!k.r && r) { const w = r.split(/\s+/); r = w.slice(0, 26).join(' ') + (w.length > 26 ? '…' : ''); }
    return { s: p.slug, t: k.t || texto(p.title.rendered), f: fecha(p.date), u: W + p.slug + '/', i: g && g.source_url ? new URL(g.source_url, host).href : k.i || '', r };
  });

  /* lista */
  const caja = $('#entradas'), resto = $('#masnotas'), otras = $('#otras');
  const enlace = (n, c) => { const a = nodo('a', c); a.href = n.u; a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); abrir(n.s, true); }); return a; };
  const fila = (n) => { const l = nodo('li'), a = enlace(n, ''); a.append(nodo('em', '', n.f), nodo('strong', '', n.t)); l.append(a); resto.append(l); };
  function pintar() {
    caja.replaceChildren(); resto.replaceChildren();
    notas.forEach((n, i) => {
      if (i > 2) return fila(n);
      const a = enlace(n, 'nota-b'), m = nodo('span', 'mini'); if (n.i) { const g = nodo('img'); g.src = n.i; g.alt = ''; g.loading = 'lazy'; m.append(g); }
      a.append(m, nodo('em', '', n.f), nodo('strong', '', n.t)); if (!i && n.r) a.append(nodo('span', 'resumen', n.r)); caja.append(a);
    });
  }
  pintar();
  new IntersectionObserver(async (e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    if (!window.MI_BLOG) { const r = await pedir('per_page=9' + CAMPOS); if (!r || !r.j.length) return; notas = armar(r); pintar(); }
    otras.hidden = notas.length < 9; if (window.ScrollTrigger) ScrollTrigger.refresh();
  }, { rootMargin: '1600px 0px' }).observe($('#blog'));
  otras.onclick = async () => {
    otras.disabled = true; otras.textContent = 'Cargando notas'; const r = await pedir('per_page=9&page=' + (pagina + 1) + CAMPOS); otras.disabled = false; otras.textContent = 'Cargar más notas';
    if (!r) { otras.textContent = 'No se pudieron cargar. Intentar de nuevo'; return; }
    pagina++; const n = armar(r).filter((x) => !notas.some((y) => y.s === x.s)); notas = notas.concat(n); n.forEach(fila); otras.hidden = r.j.length < 9; if (window.ScrollTrigger) ScrollTrigger.refresh();
  };

  /* solo pasan títulos, párrafos, listas, fotos y enlaces: el diseño es el de este sitio */
  function limpiar(html, host) {
    const d = new DOMParser().parseFromString(html, 'text/html'), f = document.createDocumentFragment(), IN = { A: 1, STRONG: 1, B: 1, EM: 1, I: 1, BR: 1, SUP: 1, SUB: 1 };
    const abs = (u) => { try { const x = new URL(u, host); return /^(https?|mailto|tel):$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } };
    const foto = (g) => { const u = abs(g.getAttribute('src') || ''); if (!/^http/.test(u)) return null; const i = nodo('img'); i.src = u; i.alt = g.getAttribute('alt') || ''; i.loading = 'lazy'; return i; };
    const linea = (de, a) => de.childNodes.forEach((n) => {
      if (n.nodeType === 3) return a.append(n.textContent.replace(/\u00a0/g, ' ')); if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|FORM)$/.test(n.tagName)) return;
      if (n.tagName === 'IMG') { const i = foto(n); if (i) f.append(i); return; } if (!IN[n.tagName]) return linea(n, a);
      if (n.tagName === 'BR') { if (a.textContent.trim()) a.append(nodo('br')); return; }
      const e = nodo(n.tagName.toLowerCase()); if (n.tagName === 'A') { const u = abs(n.getAttribute('href') || ''); if (u) { e.href = u; e.target = '_blank'; e.rel = 'noopener'; } } linea(n, e); if (e.textContent.trim()) a.append(e);
    });
    d.body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,ul,ol,blockquote,img').forEach((n) => {
      if (n.parentElement.closest('p,ul,ol,blockquote,h1,h2,h3,h4,h5,h6')) return;
      if (n.tagName === 'IMG') { const i = foto(n); if (i) f.append(i); return; }
      let e; if (/^H/.test(n.tagName)) e = nodo(/[12]/.test(n.tagName) ? 'h3' : 'h4'); else e = nodo(n.tagName.toLowerCase());
      if (/^[UO]L$/.test(n.tagName)) [...n.children].forEach((l) => { const x = nodo('li'); linea(l, x); if (x.textContent.trim()) e.append(x); }); else linea(n, e);
      if (e.textContent.trim()) f.append(e);
    });
    return f;
  }

  /* lector */
  const le = $('#lector'), lt = $('.ltexto', le), li = $('.lfoto', le), PRE = '#nota-', guardadas = {}; let actual = '', vuelta = null, propia = false;
  async function abrir(s, empujar) {
    const n = notas.find((x) => x.s === s) || conocida[s] || { s, t: '', f: '', u: W + s + '/', i: '' }; actual = s;
    if (!le.open) { vuelta = document.activeElement; le.showModal(); document.documentElement.style.overflow = 'hidden'; }
    if (empujar) { if (propia) history.replaceState({ nota: s }, '', PRE + s); else { history.pushState({ nota: s }, '', PRE + s); propia = true; } }
    le.scrollTop = 0; $('#ltitulo').textContent = n.t; $('.lfecha').textContent = n.f; li.hidden = !n.i; if (n.i) li.src = n.i;
    const k = notas.findIndex((x) => x.s === s); $('.lant').disabled = k < 1; $('.lsig').disabled = k < 0 || k >= notas.length - 1;
    lt.replaceChildren(nodo('p', 'lcarga', 'Cargando la nota'));
    if (mov) gsap.fromTo([$('.lfecha'), $('#ltitulo'), li], { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
    const r = guardadas[s] || await pedir('slug=' + encodeURIComponent(s) + '&_fields=date,slug,title,content'); if (actual !== s || !le.open) return;
    const p = r && r.j[0], c = p && p.content && !p.content.protected && limpiar(p.content.rendered, r.host);
    if (!c || !c.textContent.trim()) { const e = nodo('p', '', 'No pudimos cargar el texto en este momento. '), a = nodo('a', '', 'Leer la nota en medical-impact.org'); a.href = n.u; a.target = '_blank'; a.rel = 'noopener'; e.append(a); lt.replaceChildren(e); return; }
    guardadas[s] = r; if (!n.t) { $('#ltitulo').textContent = texto(p.title.rendered); $('.lfecha').textContent = fecha(p.date); }
    const pri = c.querySelector('img'); if (pri && li.src && !li.hidden) { const id = (u) => u.split('/').pop().replace(/-\d+x\d+(?=\.\w+$)|-scaled(?=\.\w+$)/, ''); c.querySelectorAll('img').forEach((x) => { if (id(x.src) === id(li.src)) x.remove(); }); }
    lt.replaceChildren(c); if (mov) gsap.from(lt, { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
  }
  const cierra = () => { if (!le.open) return; le.close(); };
  le.addEventListener('close', () => { document.documentElement.style.overflow = ''; actual = ''; if (location.hash.startsWith(PRE)) { if (propia) { propia = false; history.back(); } else history.replaceState(null, '', location.pathname + location.search); } if (vuelta) vuelta.focus({ preventScroll: true }); });
  addEventListener('popstate', () => { const h = location.hash; if (h.startsWith(PRE)) abrir(decodeURIComponent(h.slice(PRE.length)), false); else { propia = false; cierra(); } });
  $('.ltop button').onclick = cierra; const paso = (d) => { const k = notas.findIndex((x) => x.s === actual) + d; if (notas[k]) abrir(notas[k].s, true); }; $('.lant').onclick = () => paso(-1); $('.lsig').onclick = () => paso(1);
  $('.lpie .boton').onclick = (e) => { e.preventDefault(); cierra(); setTimeout(() => { $('#newsletter').scrollIntoView({ block: 'center' }); $('#nlcorreo').focus({ preventScroll: true }); }, 120); };
  le.addEventListener('scroll', () => $('.ltop span').style.setProperty('--p', le.scrollTop / Math.max(1, le.scrollHeight - le.clientHeight)), { passive: true });
  if (location.hash.startsWith(PRE)) abrir(decodeURIComponent(location.hash.slice(PRE.length)), false);

  /* newsletter: MI_NEWS es la dirección del formulario de Mailchimp (…list-manage.com/subscribe/post?u=…&id=…) */
  const LISTA = window.MI_NEWS || '', fo = $('#newsletter'), co = $('#nlcorreo'), av = $('#nlaviso'), bo = $('button', fo);
  const di = (m, mal) => { av.textContent = m; av.classList.toggle('mal', !!mal); };
  fo.addEventListener('submit', (e) => {
    e.preventDefault(); const v = co.value.trim(); co.value = v;
    if (!v || !co.checkValidity()) { co.setAttribute('aria-invalid', 'true'); di('Escribe un correo completo, por ejemplo nombre@correo.com.', true); co.focus(); return; }
    co.removeAttribute('aria-invalid');
    if (!/^https:\/\/[\w.-]+\.list-manage\.com\/subscribe\/post\?/.test(LISTA)) { location.href = 'mailto:contact@medical-impact.org?subject=' + encodeURIComponent('Quiero suscribirme al newsletter') + '&body=' + encodeURIComponent('Hola, quiero recibir el newsletter de Medical Impact en este correo: ' + v); di('Preparamos un mensaje en tu aplicación de correo. Envíalo para pedir tu suscripción.'); return; }
    bo.disabled = true; di('Enviando'); const cb = 'miNews' + Date.now(), sc = nodo('script'); let ya = false;
    const fin = (m, mal) => { if (ya) return; ya = true; clearTimeout(t); window[cb] = () => {}; sc.remove(); bo.disabled = false; di(m, mal); };
    const t = setTimeout(() => fin('No hubo respuesta. Revisa tu conexión e inténtalo de nuevo.', true), 12000);
    window[cb] = (r) => { const m = texto(r && r.msg); if (r && r.result === 'success') { fo.reset(); fin('Listo. Revisa tu correo: si te llega un mensaje de confirmación, ábrelo para terminar.'); } else fin(/already subscribed|ya est[áa] suscrit/i.test(m) ? 'Ese correo ya está suscrito.' : /too many|recent/i.test(m) ? 'Hubo muchos intentos con ese correo. Prueba de nuevo en unos minutos.' : 'No se pudo completar la suscripción. Revisa el correo e inténtalo de nuevo.', true); };
    sc.onerror = () => fin('No se pudo conectar. Inténtalo de nuevo.', true); sc.src = LISTA.replace('/post?', '/post-json?') + '&EMAIL=' + encodeURIComponent(v) + '&c=' + cb; document.head.append(sc);
  });

  if (mov) gsap.from('#entradas', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: '#entradas', start: 'top 85%' } });
}
