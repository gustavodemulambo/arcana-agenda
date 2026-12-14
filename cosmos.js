// Arcana Agenda - Fundo de universo: estrelas que se movem devagar e formam constelações
(() => {
  const cv = document.createElement('canvas'); cv.id = 'cosmos'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
  const ctx = cv.getContext('2d'), parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Modo escuro: vídeo do céu místico (leve, sem som, em loop). Modo claro: estrelas desenhadas.
  const vd = document.createElement('video'); vd.id = 'ceu-video'; vd.muted = true; vd.loop = true; vd.playsInline = true; vd.setAttribute('aria-hidden', 'true'); vd.poster = 'ceu.jpg'; vd.preload = parado ? 'none' : 'auto';
  vd.innerHTML = '<source src="ceu.webm" type="video/webm"><source src="ceu.mp4" type="video/mp4">'; if (!parado) vd.autoplay = true; document.body.prepend(vd);
  const escuro = () => !document.body.classList.contains('claro');
  document.addEventListener('visibilitychange', () => { if (parado) return; document.hidden || !escuro() ? vd.pause() : vd.play().catch(() => {}); });
  new MutationObserver(() => { if (!parado) escuro() ? vd.play().catch(() => {}) : vd.pause(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  let L, A, est = [], ult = 0;
  function montar() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5); L = innerWidth; A = innerHeight;
    cv.width = L * dpr; cv.height = A * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(160, Math.round(L * A / 9000));
    est = Array.from({ length: n }, () => ({ x: Math.random() * L, y: Math.random() * A, r: Math.random() * 1.8 + .5, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, f: Math.random() * 6.28 }));
  }
  function desenhar(t) {
    const claro = document.body.classList.contains('claro'), cor = claro ? '90,54,208' : '233,204,126', corE = claro ? '60,40,120' : '255,248,230';
    ctx.clearRect(0, 0, L, A);
    // linhas das constelações entre estrelas próximas
    for (let i = 0; i < est.length; i++) for (let j = i + 1; j < est.length; j++) {
      const a = est[i], b = est[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
      if (d2 < 13000) { ctx.strokeStyle = `rgba(${cor},${(1 - d2 / 13000) * (claro ? .35 : .55)})`; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    for (const s of est) { const brilho = .45 + .55 * Math.sin(t / 900 + s.f) ** 2; ctx.fillStyle = `rgba(${corE},${brilho * (claro ? .55 : .9)})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill(); }
  }
  function passo(t) {
    requestAnimationFrame(passo); if (document.hidden || escuro() || t - ult < 33) return; ult = t; // ~30 quadros por segundo
    for (const s of est) { s.x += s.vx; s.y += s.vy; if (s.x < -10) s.x = L + 10; if (s.x > L + 10) s.x = -10; if (s.y < -10) s.y = A + 10; if (s.y > A + 10) s.y = -10; }
    desenhar(t);
  }
  montar(); addEventListener('resize', () => { montar(); if (parado) desenhar(0); });
  if (parado) { desenhar(0); new MutationObserver(() => desenhar(0)).observe(document.body, { attributes: true, attributeFilter: ['class'] }); } else requestAnimationFrame(passo);
})();
