/* Voluntariado para empresas: la solicitud se arma como una frase y se envía por correo. */
{
  const f = document.getElementById('corporativo'), $ = (i) => document.getElementById(i), aviso = $('aviso'), listo = $('listo'), exps = [...f.querySelectorAll('.exp')];
  const CORREO = 'contact@medical-impact.org', mov = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('gente').innerHTML = Array.from({ length: 84 }, (_, i) => '<i style="--i:' + i + '"></i>').join('');
  const gente = () => { const n = +$('personas').value; [...$('gente').children].forEach((e, i) => e.classList.toggle('si', i < n)); $('gente').setAttribute('aria-label', 'Equipo de ' + $('personas').selectedOptions[0].text); };
  $('personas').onchange = gente; gente();
  const trazo = (e, d = 0) => mov && gsap.fromTo(e.querySelectorAll('path'), { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.18, delay: d, ease: 'power2.inOut', overwrite: true });
  exps.forEach((e) => { e.onpointerenter = (v) => v.pointerType === 'mouse' && trazo(e); e.querySelector('input').onchange = () => trazo(e); });
  if (mov) { const o = new IntersectionObserver((s) => { if (s[0].isIntersecting) { o.disconnect(); exps.forEach((e, i) => trazo(e, i * 0.18)); gsap.from(exps, { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power4.out', clearProps: 'transform,opacity' }); } }, { threshold: 0.15 }); o.observe(f.querySelector('.exps')); }
  f.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); aviso.textContent = ''; listo.hidden = true; });
  f.onsubmit = (e) => {
    e.preventDefault();
    const mal = ['empresa', 'nombre', 'correo'].map($).filter((c) => { const b = !c.value.trim() || !c.checkValidity(); c.toggleAttribute('aria-invalid', b); b && c.setAttribute('aria-invalid', 'true'); return b; });
    if (mal.length) { aviso.textContent = mal.length === 1 && mal[0].id === 'correo' && mal[0].value ? 'Revisa tu correo: parece incompleto.' : 'Falta completar: ' + mal.map((c) => ({ empresa: 'empresa', nombre: 'tu nombre', correo: 'correo corporativo' })[c.id]).join(', ') + '.'; mal[0].focus(); return; }
    const x = exps.map((c) => c.querySelector('input')).filter((c) => c.checked).map((c) => c.value), v = (i) => $(i).value.trim();
    const t = ['Hola, equipo de Medical Impact:', '', 'Queremos organizar un voluntariado corporativo.', '', 'Empresa: ' + v('empresa'), 'Equipo: ' + $('personas').selectedOptions[0].text, 'Experiencias: ' + (x.join(', ') || 'Aún por definir'), 'Fecha aproximada: ' + (v('fecha') || 'Aún por definir'), ...(v('notas') ? ['Sobre el equipo: ' + v('notas')] : []), '', v('nombre'), v('correo')].join('\n');
    listo.querySelector('pre').textContent = t; const a = listo.querySelector('a'); a.href = 'mailto:' + CORREO + '?subject=' + encodeURIComponent('Voluntariado corporativo: ' + v('empresa')) + '&body=' + encodeURIComponent(t); listo.hidden = false;
    if (mov) gsap.from(listo, { y: 40, opacity: 0, duration: 0.8, ease: 'power4.out' }); listo.scrollIntoView({ block: 'center', behavior: mov ? 'smooth' : 'auto' }); a.focus({ preventScroll: true });
  };
  listo.querySelector('button').onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(listo.querySelector('pre').textContent); b.textContent = 'Copiado'; } catch { getSelection().selectAllChildren(listo.querySelector('pre')); b.textContent = 'Texto seleccionado, cópialo'; } setTimeout(() => (b.textContent = 'Copiar mensaje'), 2500); };
}
