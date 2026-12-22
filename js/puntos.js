/* Cifras hechas con puntos: tantos puntos como dice el número. Huyen del cursor y se reacomodan al cambiar de dato. */
window.Puntos = (() => {
  const cv = document.getElementById('puntos'), cx = cv.getContext('2d');
  const MAX = 60000, X = new Float32Array(MAX), Y = new Float32Array(MAX), U = new Float32Array(MAX), V = new Float32Array(MAX), A = new Float32Array(MAX), B = new Float32Array(MAX), R = new Float32Array(MAX);
  let s = 11; for (let i = 0; i < MAX; i++) { s = (s * 16807) % 2147483647; R[i] = s / 2147483647; }
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0, H = 0, D = 1, img, buf, n = 0, z = 2, valor = 24587, raf = 0, calma = 0, mx = -1e4, my = -1e4, listo = false, visible = false;
  function meta(num) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }), t = num.toLocaleString('en-US'), dos = W / D < 560;
    const filas = dos ? [t.slice(0, t.indexOf(',') + 1), t.slice(t.indexOf(',') + 1)] : [t], alto = H / filas.length;
    g.textAlign = 'center'; g.font = "800 100px 'Hanken Grotesk', Arial, sans-serif";
    const an = Math.max(...filas.map((f) => g.measureText(f).width)), fs = Math.min((W * 0.92 / an) * 100, alto / (dos ? 0.84 : 0.92));
    g.font = '800 ' + fs + "px 'Hanken Grotesk', Arial, sans-serif";
    filas.forEach((f, i) => g.fillText(f, W / 2, alto * (i + 0.5) + fs * 0.33));
    const a = g.getImageData(0, 0, W, H).data; let area = 0; for (let i = 3; i < a.length; i += 4) if (a[i] > 120) area++;
    let p = Math.sqrt(area / num), pts = [];
    for (let k = 0; k < 40; k++) { pts = []; let r = 0; for (let y = 0; y < H; y += p * 0.92, r++) for (let x = (r & 1) * p * 0.5; x < W; x += p) if (a[((y | 0) * W + (x | 0)) * 4 + 3] > 120) pts.push(x, y); if (pts.length / 2 >= num) break; p *= 0.985; }
    const total = pts.length / 2, q = [];
    for (let i = 0; i < num; i++) { const j = Math.floor((i * total) / num); q.push([pts[j * 2], pts[j * 2 + 1]]); }
    q.sort((u, v) => u[0] - v[0]);
    return { q, p };
  }
  function medir() {
    D = Math.min(devicePixelRatio || 1, cv.clientWidth < 700 ? 2 : 1.5);
    const w = Math.round(cv.clientWidth * D), h = Math.round(cv.clientHeight * D); if (!w || !h) return;
    W = cv.width = w; H = cv.height = h; img = cx.createImageData(W, H); buf = new Uint32Array(img.data.buffer); ir(valor, true);
  }
  function ir(num, seco) {
    valor = num; if (!W) return;
    const { q, p } = meta(num), antes = n; n = num; z = Math.max(1, Math.ceil(p * 0.56));
    for (let i = 0; i < n; i++) {
      A[i] = q[i][0]; B[i] = q[i][1];
      if (seco && (listo || quieto.matches)) { X[i] = A[i]; Y[i] = B[i]; U[i] = V[i] = 0; }
      else if (seco) { X[i] = W * R[i]; Y[i] = H * (0.5 + (R[(i * 7) % MAX] - 0.5) * 1.6); }
      else { if (i >= antes) { const j = antes ? (i * 13) % antes : i; X[i] = X[j]; Y[i] = Y[j]; } const a = R[i] * 6.283, f = 16 * D * R[(i * 3) % MAX]; U[i] = Math.cos(a) * f; V[i] = Math.sin(a) * f; }
    }
    if (!seco) { const o = Array.from({ length: n }, (_, i) => i).sort((a, b) => X[a] - X[b]), x = o.map((i) => X[i]), y = o.map((i) => Y[i]); for (let i = 0; i < n; i++) { X[i] = x[i]; Y[i] = y[i]; } }
    mover();
  }
  function cuadro() {
    raf = 0; if (!buf) return;
    let e = 0; const rr = 62 * D, r2 = rr * rr, estatico = quieto.matches || !listo && !visible;
    buf.fill(0xffffffff);
    for (let i = 0; i < n; i++) {
      if (quieto.matches) { X[i] = A[i]; Y[i] = B[i]; }
      else if (visible) {
        const k = 0.018 + R[i] * 0.03, dx = X[i] - mx, dy = Y[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < r2) { const d = Math.sqrt(d2) + 0.01, f = (1 - d / rr) * 3.4 * D; U[i] += (dx / d) * f; V[i] += (dy / d) * f; }
        U[i] = (U[i] + (A[i] - X[i]) * k) * 0.84; V[i] = (V[i] + (B[i] - Y[i]) * k) * 0.84; X[i] += U[i]; Y[i] += V[i];
        e += Math.abs(U[i]) + Math.abs(V[i]);
      }
      const x = X[i] | 0, y = Y[i] | 0; if (x < 0 || y < 0 || x + z >= W || y + z >= H) continue;
      for (let b = 0; b < z; b++) { let o = (y + b) * W + x; for (let a = 0; a < z; a++) buf[o++] = 0xff1e10c8; }
    }
    cx.putImageData(img, 0, 0);
    if (!visible) return; listo = true;
    calma = e / n < 0.02 ? calma + 1 : 0; if (calma < 12 && !estatico) mover();
  }
  const mover = () => { calma = Math.min(calma, 2); if (!raf) raf = requestAnimationFrame(cuadro); };
  cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) * D; my = (e.clientY - r.top) * D; calma = 0; mover(); });
  for (const t of ['pointerleave', 'pointercancel', 'pointerup']) cv.addEventListener(t, (e) => { if (t !== 'pointerup' || e.pointerType !== 'mouse') { mx = my = -1e4; calma = 0; mover(); } });
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) { calma = 0; mover(); } }, { threshold: 0.25 }).observe(cv);
  let ancho = 0; new ResizeObserver(() => { if (cv.clientWidth !== ancho) { ancho = cv.clientWidth; medir(); } }).observe(cv);
  document.fonts.load("800 100px 'Hanken Grotesk'", '0123456789,').then(medir);
  return { ir };
})();
