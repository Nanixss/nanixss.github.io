/* Nanixss · déco de Noël de la page d'accueil : branches de sapin, guirlande, bonnet sur le logo et neige légère.
   Tout s'enlève seul le 27/12/2026 à minuit (heure de Paris). Images : noel-sapin.webp et noel-bonnet.webp (rendus 3D maison).
   Neige et scintillement coupés si le visiteur a demandé moins d'animations. */
(() => {
  const END = Date.UTC(2026, 11, 26, 23, 0, 0); // 27/12/2026 00:00 à Paris
  if (Date.now() >= END) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const css = `
  .xm-deco{position:absolute;top:0;left:0;right:0;z-index:0;pointer-events:none}
  .xm-c{position:absolute;top:0;width:clamp(150px,44vw,350px);aspect-ratio:653/534}
  .xm-c img{display:block;width:100%;height:100%;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}
  .xm-g{left:0}
  .xm-d{right:0;transform:scaleX(-1)}
  .xm-l{position:absolute;width:7%;aspect-ratio:1;margin:-3.5% 0 0 -3.5%;border-radius:50%;background:radial-gradient(circle,#FFF6DF 0 12%,#FFCB78 22%,rgba(255,178,78,.45) 40%,rgba(255,160,60,0) 70%);animation:xmTw 3.2s ease-in-out infinite}
  @keyframes xmTw{0%,100%{opacity:1}50%{opacity:.3}}
  .xm-logo{position:relative;display:block;margin-top:36px}
  .xm-logo .logo{display:block}
  .xm-hat{position:absolute;left:8px;top:-59px;width:128px;transform:rotate(10deg);transform-origin:45% 90%;filter:drop-shadow(0 9px 9px rgba(0,0,0,.5));animation:xmHat .7s cubic-bezier(.2,1.25,.4,1) both}
  @keyframes xmHat{from{opacity:0;transform:translateY(-34px) rotate(-6deg)}}
  .xm-neige{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
  @media (prefers-reduced-motion: reduce){.xm-l,.xm-hat{animation:none}}`;

  // petites lumières posées sur les branches (en % de l'image)
  const LUM = [[17, 8], [37, 9], [58, 11], [67, 8], [9, 31], [18, 38], [56, 39], [8, 57], [33, 50], [22, 90]];
  const undo = [];

  function coin(cls, decal) {
    const c = document.createElement('div');
    c.className = 'xm-c ' + cls;
    c.innerHTML = '<img src="/noel-sapin.webp" alt="" width="653" height="534">'
      + LUM.map(([x, y], i) => `<span class="xm-l" style="left:${x}%;top:${y}%;animation-delay:-${((i * 1.37 + decal) % 3.2).toFixed(2)}s"></span>`).join('');
    return c;
  }

  function neige() {
    const cv = document.createElement('canvas');
    cv.className = 'xm-neige'; cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv); undo.push(() => cv.remove());
    const x = cv.getContext('2d'); let W, H, f = [], last = performance.now(), stop = false;
    undo.push(() => { stop = true; });
    const taille = () => {
      const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(64, Math.max(26, W * H / 11500)));
      while (f.length < n) { const z = Math.random(); f.push({ x: Math.random() * W, y: Math.random() * H, r: .9 + z * 2.1, v: 14 + z * 30, a: .22 + z * .45, p: Math.random() * 6.3, s: .4 + Math.random() * .7 }); }
      f.length = n;
    };
    taille(); addEventListener('resize', taille);
    (function pas(now) {
      if (stop) return;
      const dt = Math.min((now - last) / 1000, .05); last = now;
      x.clearRect(0, 0, W, H); x.fillStyle = '#EAFBFF';
      for (const o of f) {
        o.p += dt * o.s; o.y += o.v * dt; o.x += Math.sin(o.p) * 9 * dt;
        if (o.y > H + 4) { o.y = -4; o.x = Math.random() * W; }
        x.globalAlpha = o.a; x.beginPath(); x.arc(o.x, o.y, o.r, 0, 6.2832); x.fill();
      }
      requestAnimationFrame(pas);
    })(last);
  }

  function on() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); undo.push(() => st.remove());
    const d = document.createElement('div'); d.className = 'xm-deco'; d.setAttribute('aria-hidden', 'true');
    d.append(coin('xm-g', 0), coin('xm-d', 1.1)); document.body.prepend(d); undo.push(() => d.remove());
    const logo = document.querySelector('main.wrap > .logo');
    if (logo) {
      const w = document.createElement('div'); w.className = 'xm-logo'; logo.before(w); w.append(logo);
      const h = document.createElement('img'); h.className = 'xm-hat'; h.src = '/noel-bonnet.webp'; h.alt = ''; h.width = 420; h.height = 316; h.style.height = 'auto'; w.append(h);
      undo.push(() => { w.before(logo); w.remove(); });
    }
    if (!calme) neige();
    const left = END - Date.now();
    if (left < 2 ** 31) setTimeout(() => { while (undo.length) { try { undo.pop()(); } catch (e) {} } }, left);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', on); else on();
})();
