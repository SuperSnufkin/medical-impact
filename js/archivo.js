/* Informes, reportes de brigada y blog. Los documentos viven en medical-impact.org */
{
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const W = 'https://medical-impact.org/', U = W + 'wp-content/uploads/', B = window.MI_BASE || '';
  const mov = window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* [lugar, año, fecha, título, sitio, archivo] */
  const R = [
    ['mx', 2026, 'Agosto 2025 a febrero 2026', 'México Vacunado, con AXA', 'Chiapas y Oaxaca', '2026/04/Mexico-Vacunado-AXA_compressed.pdf'],
    ['mx', 2026, 'Enero 2025 a febrero 2026', 'México Vacunado, con Sanofi', 'México', '2026/04/Mexico-Vacunado-Sanofi_compressed.pdf'],
    ['mx', 2026, 'Julio 2025 y febrero 2026', 'Brigadas en comunidad muxe', 'Oaxaca', '2026/04/Reporte-brigadas-en-comunidad-Muxe-junio-2025-y-febrero-2026_compressed.pdf'],
    ['mx', 2025, 'Septiembre 2025', 'Brigada de atención en Mazapil', 'Zacatecas', '2025/11/Zacatecas-Septiembre-2025-Newmont-Medical-IMPACT.pdf'],
    ['mx', 2025, '2025', 'Respuesta al huracán Erick', 'Oaxaca', '2025/05/Reporte%20Erick%20-%20Septiembre%202025.pdf'],
    ['mx', 2025, 'Agosto 2025', 'Brigada San Cristóbal', 'Chiapas', '2025/05/Reporte%20San%20Crist%C3%B3bal%2C%20Chiapas.pdf'],
    ['mx', 2025, 'Julio 2025', 'Salud y prevención por la primera infancia', 'Veracruz y Puebla', '2025/05/Reporte%20Salud%20y%20Prevenci%C3%B3n%20por%20la%20Primera%20Infancia%20%28SAPPI%29%20Julio.pdf'],
    ['mx', 2025, 'Julio 2025', 'Brigada en comunidad muxe', 'Juchitán, Oaxaca', '2025/05/Reporte-brigada-en-comunidad-Muxe.pdf'],
    ['mx', 2025, 'Junio 2025', 'Diagnóstico a comunidades de Tequila', 'Veracruz', '2025/05/Diagn%C3%B3stico%20comunitario%20en%20Tequila%2C%20Veracruz%202025.pdf'],
    ['mx', 2025, '2025', 'Prevención y diagnóstico temprano de VIH, reporte final', 'Ciudad de México', '2025/05/Reporte%20Gilead%202025.pdf'],
    ['mx', 2025, '2024 a 2025', 'Respuesta al huracán John', 'Guerrero y Oaxaca', '2025/05/Reporte%20John.pdf'],
    ['mx', 2025, '2025', 'Segunda brigada multidisciplinaria, con Pro Mujer y Starbucks', 'México', '2025/05/_Pro%20Mujer%20Salud_Reporte%20Starbuks.pdf'],
    ['mx', 2025, 'Marzo 2025', 'Brigada Valle de Bravo', 'Estado de México', '2025/05/Informe%20-%20Brigada%20Valle%20de%20Bravo.pdf'],
    ['mx', 2025, 'Marzo 2025', 'Brigada Chiapas, con Pro Mujer', 'Chiapas', '2025/05/Reporte%20Chiapas%20-%20MARZO%202025%20-%20PROMUJER.pdf'],
    ['mx', 2025, 'Febrero 2025', 'Brigada Veracruz, informe preliminar', 'Veracruz', '2025/05/Informe%20Brigada%20Veracruz%20Febrero.pdf'],
    ['mx', 2025, '31 de enero a 5 de febrero de 2025', 'Brigada Veracruz', 'Veracruz', '2025/05/Informe%20Brigada%20Veracruz%20Enero-Febrero.pdf'],
    ['mx', 2024, '18 a 23 de noviembre de 2024', 'Brigada Tehuacán', 'Puebla', '2025/02/Informe-Brigada-Tehuacan-Puebla_compressed.pdf'],
    ['mx', 2024, 'Noviembre 2023 a noviembre 2024', 'Health Outreach Brigades, con Haleon', 'México', '2025/05/Reporte-Haleon-Medical-IMPACT.pdf'],
    ['mx', 2024, 'Enero a noviembre 2024', 'Health Outreach Brigades, con Haleon', 'México', '2025/02/Reporte-Haleon-FInaL_compressed.pdf'],
    ['mx', 2024, 'Octubre 2024', 'Brigada Akumal', 'Quintana Roo', '2025/03/Brigada-Akumal-2_compressed.pdf'],
    ['mx', 2024, 'Febrero a octubre 2024', 'Prevención y diagnóstico temprano de VIH', 'Ciudad de México', '2025/02/ZEROING-NOVIEMBRE-Intermedio_compressed.pdf'],
    ['mx', 2024, 'Febrero a septiembre 2024', 'Prevención y diagnóstico temprano de VIH', 'Ciudad de México', '2025/02/Zeroing-Primer-cuarto_compressed.pdf'],
    ['mx', 2024, '25 a 27 de agosto de 2024', 'Respuesta de emergencia en Chalco', 'Estado de México', '2025/03/Respuesta-de-Emergencia-Chalco-1_compressed.pdf'],
    ['mx', 2024, 'Agosto 2024', 'Health Outreach Brigades, con Haleon', 'México', '2025/03/Reporte-Haleon-Agosto-INTERMEDIO-3_compressed.pdf'],
    ['mx', 2024, '2024', 'The Bone Clinic', 'México', '2024/09/Reporte_The_Bone_Clinic-compressed.pdf'],
    ['mx', 2024, 'Junio y julio 2024', 'Vacunación', 'México', '2024/09/Vacunacion_Jun-Jul_2024-compressed.pdf'],
    ['mx', 2024, '5 a 12 de julio de 2024', 'Brigada Oaxaca, informe preliminar', 'Oaxaca', '2024/09/Oaxaca_2024_1_compressed.pdf'],
    ['mx', 2024, '26 de abril de 2024', 'Brigada Chimalhuacán, con Fundación Escala', 'Estado de México', '2024/09/Informe_Chimalhuacan_Abril-comprimido.pdf'],
    ['mx', 2024, '24 de abril de 2024', 'Brigada Valle de Chalco, con CTR', 'Estado de México', '2025/02/Informe-Brigada-Valle-de-Chalco_compressed.pdf'],
    ['mx', 2024, 'Marzo 2024', 'Brigada Chiapas, con Pro Mujer', 'Chiapas', '2024/04/Reporte_Pro_Mujer_compressed.pdf'],
    ['mx', 2024, 'Publicado en 2024', 'Respuesta al huracán Otis, reporte de 6 meses', 'Guerrero', '2024/04/Reporte_OTIS_a_6_meses_compressed.pdf'],
    ['mx', 2024, 'Publicado en 2024', 'Dermatitis atópica', 'México', '2024/09/Reporte_Dermatitis_Atopica_compressed.pdf'],
    ['mx', 2024, 'Publicado en 2024', 'México Vacunado, reporte final', 'México', '2024/02/Reporte-Vacunacion-.pdf'],
    ['mx', 2023, 'Septiembre 2023', 'Brigada Puebla, fase II', 'Puebla', '2024/02/Reporte-Puebla-Septiembre-2023.pdf'],
    ['mx', 2023, 'Septiembre 2023', 'Brigada Tehuacán, reporte preliminar', 'Puebla', '2023/12/PRELIMINAR-TEHUACAN-SEP-2023-2.pdf'],
    ['mx', 2023, 'Septiembre 2023', 'Brigada Coxcatlán, reporte preliminar', 'Puebla', '2023/12/PRELIMINAR-ZINA-COXCATLAN-SEP-2023-1.pdf'],
    ['mx', 2023, 'Agosto 2023', 'Brigada Chiapas, reporte preliminar', 'Chiapas', '2023/12/PRELIMINAR-CHIAPAS-AGOSTO-20231-2.pdf'],
    ['mx', 2023, 'Julio 2023', 'Brigada Yucatán', 'Yucatán', '2024/02/REPORTE-YUCATAN-JUL23.pdf'],
    ['mx', 2023, 'Julio 2023', 'Brigada Yucatán, reporte preliminar', 'Yucatán', '2024/01/PRELIMINAR-YUCATAN-JULIO-2023-actualizado_20230814_202418_0000-1.pdf'],
    ['mx', 2023, '2023', 'Brigada Tenancingo', 'Tenancingo', '2024/02/REPORTE-TENANCINGO-2023-1.pdf'],
    ['mx', 2023, 'Junio 2023', 'Brigada Tenancingo, reporte preliminar', 'Tenancingo', '2023/12/REPORTE-PRELIMINAR-TENANCINGO-MAYO-2023-1-1.pdf'],
    ['mx', 2023, 'Junio 2023', 'Centro Preventivo y de Readaptación Social Ecatepec', 'Estado de México', '2024/02/Reporte-Ecatepec-Cana.pdf'],
    ['mx', 2023, '21 de abril de 2023', 'Deportivo Santa Cruz Meyehualco, con CTR', 'Iztapalapa, Ciudad de México', '2023/11/Utopia-Meyehualco-21042023.pdf'],
    ['mx', 2023, '29 de marzo de 2023', 'Brigada de salud sexual, Universidad La Salle', 'Ciudad de México', '2023/11/La-Salle-290323-.pdf'],
    ['mx', 2023, '9 de marzo de 2023', 'Poliforo Vida Digna', 'Iztacalco, Ciudad de México', '2023/11/Poliforo-vida-digna-09032023.pdf'],
    ['mx', 2023, 'Marzo 2023', 'Brigada Marquelia, reporte preliminar', 'Guerrero', '2023/12/Reporte-preliminar-Marquelia-Marzo-2023.pdf'],
    ['mx', 2023, 'Febrero 2023', 'Brigada Puebla, fase I', 'Puebla', '2024/02/Reporte-Puebla-Febrero-2023_20240116_134311_0000.pdf'],
    ['mx', 2023, 'Febrero 2023', 'Brigada Puebla, con Fundación Sanfer', 'Puebla', '2023/11/Reporte-Puebla-Febrero-2023.pdf'],
    ['mx', 2023, '16 de febrero de 2023', 'Brigada en Alcaldía Iztacalco', 'Ciudad de México', '2023/11/Alcaldia-Iztacalco-160223.pdf'],
    ['mx', 2023, 'Enero 2023', 'Brigada Gustavo A. Madero', 'Ciudad de México', '2023/11/Gustavo-A.-Madero-200123.pdf'],
    ['mx', 2022, '2022', 'Vacuna de la gente contra covid-19, con Oxfam', 'México', '2023/11/Reporte-OXFAM_compressed.pdf'],
    ['mx', 2022, 'Noviembre 2022', 'Brigada Oaxaca, reporte preliminar', 'Oaxaca', '2023/11/Oaxaca_noviembre2022.pdf'],
    ['mx', 2022, 'Octubre 2022', 'Brigada Chiapas, reporte preliminar', 'Chiapas', '2023/11/Chiapas_octubre2022.pdf'],
    ['mx', 2022, 'Agosto 2022', 'Brigada Yucatán, fase V', 'Yucatán', '2023/11/yucatan_agosto2022_compressed.pdf'],
    ['mx', 2022, 'Julio 2022', 'Brigada Yucatán, fase IV', 'Yucatán', '2023/11/YUCATAN-JULIO.pdf'],
    ['mx', 2022, 'Junio 2022', 'Brigada Puebla, fase II', 'Puebla', '2023/11/Reporte-Puebla-2.pdf'],
    ['mx', 2022, 'Mayo 2022', 'Brigada Yucatán', 'Yucatán', '2023/11/YUCATAN-MAYO.pdf'],
    ['mx', 2022, 'Abril 2022', 'Brigada Puebla, fase I', 'Puebla', '2023/11/ReportePueblaFASE1.pdf'],
    ['mx', 2022, 'Marzo 2022', 'Brigada Yucatán', 'Yucatán', '2023/11/YUCATAN-MARZO.pdf'],
    ['mx', 2022, 'Febrero 2022', 'Jornada Naucalpan', 'Estado de México', '2023/11/Jornada-naucalpan-.pdf'],
    ['mx', 2022, 'Enero 2022', 'Brigada Yucatán', 'Yucatán', '2023/11/REPORTE-YUCATAN-ENERO-2022.pdf'],
    ['mx', 2022, 'Enero 2022', 'Sexual Health For All, reporte final en inglés', 'México', '2023/11/Sexual-Health-For-All-Reporte-final-ingles-_FINAL_compressed.pdf'],
    ['co', 2025, 'Noviembre 2025', 'Caracterización de los casos de vasculitis, 2013 a 2025', 'Colombia', '2026/01/251106-Caracterizacion-ptes-vasculitis-Colombia.pdf'],
    ['co', 2025, 'Octubre 2025', 'Detección temprana del cáncer de mama', 'Bogotá', '2026/01/Informe-Brigs-PyP-Ca_Mama-Oct-2025.pdf'],
    ['co', 2025, '22 y 23 de agosto de 2025', 'Brigadas sociales en Líbano', 'Tolima', '2026/01/Informe-Brigs-Libano-ago-2025.pdf'],
    ['co', 2024, '4 y 5 de octubre de 2024', 'Brigadas sociales en Ibagué y Cajamarca', 'Tolima', '2024/11/Informe-Brigs-La-Miel-y-La-Ciudadela-oct-2024-comprimido.pdf'],
    ['co', 2024, 'Mayo 2024', 'Brigadas en Barranquilla y Cartagena', 'Colombia', '2024/06/Informe-Brigs-Bq-y-Ctg-mayo-vf.pdf'],
  ];
  const SL = [[2026, 'Publicado en abril de 2026', '2026/04/Reporte-Mensual-Sierra-Leona.pdf'], [2025, 'Noviembre 2025', '2025/12/MISL-NOVEMBER.pdf'], [2025, 'Septiembre 2025', '2025/11/MISL-MONTHLY-REPORT-SEPTEMBER-2025.pdf'], [2025, 'Agosto 2025', '2025/11/MISL-AUGUST-2025-RESULTS-REPORT.pdf'], [2025, 'Julio 2025', '2025/11/MISL-JULY-ACTIVITY-2025-REPORT.pdf'], [2025, 'Junio 2025', '2025/11/MISL-JUNE-RESULT-REPORT-2025.pdf'], [2025, 'Mayo 2025', '2025/11/MISL-MAY-RESULTS-REPORT-2025.pdf'], [2025, 'Abril 2025', '2025/11/MISL-Servise-delivery-project-Report-Abril-2025.pdf'], [2025, 'Marzo 2025', '2025/11/MISL-Service-delivery-project-Report-Marzo-2025.pdf'], [2025, 'Febrero 2025', '2025/11/MISL-Service-delivery-project-Report-February-2025.pdf'], [2025, 'Enero 2025', '2025/11/MISL-Monthly-Results-Report-January-2025.pdf'], [2024, 'Diciembre 2024', '2025/02/MISL-DECEMBER-2024-MONTHLY-RESULT-REPORT-1_compressed.pdf'], [2024, 'Noviembre 2024', '2025/02/MISL-MONTHLY-RESULT-REPORT-NOVEMBER-2024_compressed.pdf'], [2024, 'Octubre 2024', '2024/11/OCTOBER_MONTHLY_REPORT.pdf'], [2024, 'Septiembre 2024', '2024/11/MISL_SEPTEMBER_MOTHLY_RESULTS_REPORT_2024_2.pdf'], [2024, 'Agosto 2024', '2024/09/MISL_AUGUST_MONTHLY_RESULT_REPORT_2024.pdf'], [2024, 'Julio 2024', '2024/08/MISL-MONTHLY-RESULTS-REPORT-JULY-2024-.pdf'], [2024, 'Junio 2024', '2024/07/MISL-Monthly-Result-Report-June-2024.pdf'], [2024, 'Mayo 2024', '2024/08/MISL-May-2024-Results-Report.pdf'], [2024, 'Abril 2024', '2024/05/MISL-MONTHLY-RESULTS-REPORT-APRIL-2024.pdf'], [2024, 'Marzo 2024', '2024/04/MISL-RESULTS-REPORTS-MARCH-2024.pdf'], [2024, 'Febrero 2024', '2024/05/MISL-MONTHLY-REPORT-FEBRUARY-2024.pdf'], [2024, 'Enero 2024', '2024/02/MISL-MONTHLY-REPORT-JANUARY-2024.pdf.pdf'], [2023, '2023', '2024/02/MISL-MONTHLY-RESULTS-REPORT-2023.pdf_20240129_142053_0000.pdf']];
  for (const [a, f, p] of SL) R.push(['sl', a, f, 'Reporte de resultados, en inglés', 'Sierra Leona', p]);
  R.sort((a, b) => b[1] - a[1]);

  /* informes anuales */
  const A = [[2025, '2026/04/Informe-anual-de-resultados-2025_compressed.pdf', '2026/04/Annual-Results-Report-2025_compressed.pdf'], [2024, '2025/03/Informe-anual-de-resultados-2024-_-Medical-IMPACT_compressed.pdf', '2025/05/Annual-results-report-pliego.pdf'], [2023, '2024/04/Informe-anual-de-resultados-2023-Medical-IMPACT.pdf', '2024/05/annual-results-report-2023-comprimido.pdf'], [2022, '2024/01/Medical-Impact-Resultados-2022_compressed.pdf', '2023/12/Annual-Report-Medical-Impact-2022_compressed-1.pdf'], [2021, '2023/12/RESULTADOS-2021-1.pdf', '2023/12/Annual-Results-Report-2021.pdf'], [2020, '2023/12/MEDIMP_Resultados-2020-esp.pdf', '2023/12/MEDIMP_Resultados-2020-eng.pdf'], [2019, null, '2023/12/4_MEDIMP_MEMORIA-Y-BALANCE-2019.pdf']];
  const nuevo = 'target="_blank" rel="noopener"';
  $('#estante').innerHTML = A.map(([y, es, en]) => `<li><a class="tapa" href="${U + (es || en)}" ${nuevo}><img src="${B}img/inf/a${y - 2000}.jpg" alt="Portada del informe anual ${y}" width="495" height="642" loading="lazy"></a><strong>${y}</strong><span>${es ? `<a href="${U + es}" ${nuevo} aria-label="Informe ${y} en español">Español</a>` : ''}<a href="${U + en}" ${nuevo} aria-label="Informe ${y} en inglés">Inglés</a></span></li>`).join('');

  /* reportes: filtro por país y año */
  const lista = $('#reportes'), anio = $('#anio'), mas = $('#masrep'), cuenta = $('#cuenta'); let pais = '', todo = false; const TOPE = 8;
  $$('[data-p]').forEach((b) => (b.onclick = () => { pais = b.dataset.p; todo = false; $$('[data-p]').forEach((c) => c.setAttribute('aria-pressed', c === b)); pinta(true); }));
  anio.innerHTML = '<option value="">Todos los años</option>' + [...new Set(R.map((r) => r[1]))].map((y) => `<option>${y}</option>`).join('');
  anio.onchange = () => { todo = false; pinta(true); };
  mas.onclick = () => { todo = !todo; pinta(todo); if (!todo) $('#archivo').scrollIntoView({ block: 'start' }); };
  function pinta(anima) {
    const l = R.filter((r) => (!pais || r[0] === pais) && (!anio.value || r[1] === +anio.value)), v = todo ? l : l.slice(0, TOPE);
    lista.innerHTML = v.map(([, , f, t, s, p]) => `<li><a href="${U + p}" ${nuevo}><em>${f}</em><strong>${t}</strong><span>${s}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v13M6 11l6 6 6-6M5 21h14"/></svg></a></li>`).join('') || '<li class="nada">No hay reportes de ese país en ese año. Prueba con otro año.</li>';
    cuenta.textContent = l.length === 1 ? '1 reporte' : l.length + ' reportes'; mas.hidden = l.length <= TOPE; mas.textContent = todo ? 'Mostrar menos' : 'Ver los ' + l.length + ' reportes';
    if (anima && mov) gsap.from($$('li', lista).slice(todo ? TOPE : 0, 30), { y: 18, opacity: 0, duration: 0.5, stagger: 0.03, ease: 'power3.out', clearProps: 'all' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  pinta(false);

  /* blog: en WordPress llegan las entradas más recientes; fuera de él se usa esta lista */
  const N = window.MI_BLOG && window.MI_BLOG.length ? window.MI_BLOG : [
    { t: 'Salud mental en estudiantes de medicina en México: acciones de apoyo desde Medical Impact', f: '18 de octubre de 2025', u: 'salud-mental-en-estudiantes-de-medicina-en-mexico-acciones-de-apoyo-desde-medical-impact/', i: 'estudiantes', r: 'La carrera exige mucho. Qué dicen los estudios sobre la ansiedad y la depresión de quienes la cursan, y cómo podemos acompañarles.' },
    { t: 'Adultos mayores indígenas: retos y necesidades en salud', f: '18 de octubre de 2025', u: 'adultos-mayores-indigenas-retos-y-necesidades-en-salud/', i: 'mayores' },
    { t: 'Detecta y previene el paludismo: lo que debes saber sobre esta enfermedad causada por mosquitos', f: '15 de abril de 2025', u: 'detecta-y-previene-el-paludismo-lo-que-debes-saber-sobre-esta-enfermedad-causada-por-mosquitos/', i: 'paludismo' },
    { t: 'Salud para todos: una promesa aún incumplida', f: '11 de abril de 2025', u: 'salud-para-todos-una-promesa-aun-incumplida/' },
    { t: 'Entendiendo las enfermedades congénitas: qué son y cómo se diagnostican desde el nacimiento', f: '17 de marzo de 2025', u: 'entendiendo-las-enfermedades-congenitas-que-son-y-como-se-diagnostican-desde-el-nacimiento/' },
    { t: 'La larga lucha de las mujeres por la igualdad de oportunidades cada 8 de marzo', f: '8 de marzo de 2025', u: '8-de-marzo-dia-de-la-mujer/' },
    { t: 'Enfermedades tropicales desatendidas: el esfuerzo global para erradicarlas', f: '3 de marzo de 2025', u: 'enfermedades-tropicales-desatendidas-el-esfuerzo-global-para-erradicar-las-etd/' },
    { t: 'En la lucha contra el cáncer, la atención centrada en la persona es la respuesta', f: '24 de febrero de 2025', u: 'en-la-lucha-contra-el-cancer-la-atencion-centrada-en-la-persona-es-la-respuesta/' },
    { t: 'Un mundo preparado es un mundo prevenido para el control de epidemias', f: '7 de febrero de 2025', u: 'un-mundo-preparado-clave-para-la-prevencion-y-control-de-epidemias/' },
  ].map((n) => ({ ...n, u: W + n.u, i: n.i ? B + 'img/blog/' + n.i + '.jpg' : '' }));
  const nodo = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const caja = $('#entradas'), resto = $('#masnotas');
  N.forEach((n, i) => {
    const a = nodo('a', i < 3 ? 'nota-b' : ''); a.href = n.u;
    if (i < 3) { const m = nodo('span', 'mini'); if (n.i) { const g = nodo('img'); g.src = n.i; g.alt = ''; g.loading = 'lazy'; m.append(g); } a.append(m, nodo('em', '', n.f), nodo('strong', '', n.t)); if (i === 0 && n.r) a.append(nodo('span', 'resumen', n.r)); caja.append(a); }
    else { const l = nodo('li'); a.append(nodo('em', '', n.f), nodo('strong', '', n.t)); l.append(a); resto.append(l); }
  });

  if (mov) {
    gsap.from('#estante li', { yPercent: 22, rotate: 3, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'power4.out', clearProps: 'all', scrollTrigger: { trigger: '#estante', start: 'top 82%' } });
    gsap.from('#entradas .mini', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, stagger: 0.12, ease: 'power4.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: '#entradas', start: 'top 80%' } });
  }
}
