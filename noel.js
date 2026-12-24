/* Nanixss · Noël 2026 (code NOEL26, -20 % les 24 et 25 décembre)
   Tout s'allume et s'éteint seul, même page ouverte : le 25/12/2026 à 23:59:59 (heure de Paris), le bandeau et la carte
   disparaissent, les prix d'origine reviennent et les liens Stripe perdent le code. Stripe coupe le code à la même seconde.
   Dans les pages (mêmes repères que bf.js) :
   data-bf="nouveau prix" (ancien prix barré + nouveau, + « 1er mois » si data-bf-first),
   data-bf-replace="ancien=nouveau;…" (remplacement dans le texte), data-bf-note (étiquette sous le prix),
   data-bf-swap="ancien|nouveau|first" (prix dans une phrase, traduite ou non). */
(() => {
  const START = Date.UTC(2026, 11, 23, 23, 0, 0);  // 24/12/2026 00:00 à Paris
  const END = Date.UTC(2026, 11, 25, 22, 59, 59);  // 25/12/2026 23:59:59 à Paris
  const CODE = 'NOEL26';
  // liens de paiement concernés par le code (Elite, Starter, Formation Starter, Formation Avancée)
  const LINKS = ['28EfZigv15TG06mbtN8g001', 'bJecN6gv15TG2eubtN8g002', 'dRm14o4Mj81OcT88hB8g006', 'dRmeVe92z0zmcT80P98g005'];
  if (Date.now() < START || Date.now() >= END) return;

  const NB = '\u00A0';
  const T = {
    fr: { t: 'Noël au Hub', c: `Noël : -20${NB}% sur le bot et les formations`, d: `-20${NB}% sur le bot (1er mois) et les formations avec le code`, end: 'Fin dans', copy: 'Copier le code', ok: 'Copié !', first: '1er mois', then: 'puis', mo: '/mois', j: 'j',
      big: `-20${NB}% sur tout`, sub: `Jusqu'au 25 décembre à 23h59`, auto: 'Déjà rempli au paiement', aide: `Code ${CODE} déjà rempli. Si le prix n'a pas baissé au paiement, touche «${NB}Ajouter un code promotionnel${NB}».`, elite: 'Bot Vinted Elite', eliteS: 'le 1er mois', form: 'Formations', dès: 'dès', av: 'Avancée à' },
    en: { t: 'Christmas at the Hub', c: 'Christmas: 20% off the bot and the courses', d: '20% off the bot (first month) and the courses with code', end: 'Ends in', copy: 'Copy the code', ok: 'Copied!', first: 'first month', then: 'then', mo: '/month', j: 'd',
      big: '20% off everything', sub: 'Until 25 December, 11:59 pm (Paris)', auto: 'Already filled in at checkout', aide: `Code ${CODE} is already filled in. If the price hasn't dropped at checkout, tap “Add code”.`, elite: 'Vinted bot Elite', eliteS: 'first month', form: 'Courses', dès: 'from', av: 'Advanced:' },
    es: { t: 'Navidad en el Hub', c: `Navidad: -20${NB}% en el bot y las formaciones`, d: `-20${NB}% en el bot (1.er mes) y las formaciones con el código`, end: 'Termina en', copy: 'Copiar el código', ok: '¡Copiado!', first: '1.er mes', then: 'luego', mo: '/mes', j: 'd',
      big: `-20${NB}% en todo`, sub: 'Hasta el 25 de diciembre a las 23:59', auto: 'Ya aplicado en el pago', aide: `El código ${CODE} ya está puesto. Si el precio no ha bajado al pagar, toca el botón para añadir un código.`, elite: 'Bot Vinted Elite', eliteS: '1.er mes', form: 'Formaciones', dès: 'desde', av: 'Avanzada:' },
    it: { t: 'Natale nel Hub', c: `Natale: -20${NB}% sul bot e sui corsi`, d: `-20${NB}% sul bot (1° mese) e sui corsi con il codice`, end: 'Finisce tra', copy: 'Copia il codice', ok: 'Copiato!', first: '1° mese', then: 'poi', mo: '/mese', j: 'g',
      big: `-20${NB}% su tutto`, sub: 'Fino al 25 dicembre alle 23:59', auto: 'Già inserito al pagamento', aide: `Il codice ${CODE} è già inserito. Se al pagamento il prezzo non è sceso, tocca il pulsante per aggiungere un codice.`, elite: 'Bot Vinted Elite', eliteS: '1° mese', form: 'Corsi', dès: 'da', av: 'Avanzato:' },
  };
  const lang = (document.documentElement.lang || 'fr').slice(0, 2);
  const L = T[lang] || T.fr;
  const eur = (n) => (lang === 'en' ? `€${n.replace(',', '.')}` : `${n}${NB}€`);
  const loc = (p) => p.replace(/^\s*([\d.,]+)\s*€\s*$/, (m, n) => eur(n)); // « 19,99 € » → « €19.99 » en anglais

  const css = `
  .nl-bar{position:relative;z-index:30;background:#04131A;color:#fff;border-bottom:1px solid rgba(3,210,182,.45);font:500 13.5px/1.35 Poppins,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
  .nl-bar .nl-in{max-width:1100px;margin:0 auto;padding:9px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 14px;text-align:center}
  .nl-bar .nl-t{font-weight:800;color:#03EBCA}
  .nl-bar .nl-c{display:none}
  @media (max-width:700px){.nl-bar .nl-l{display:none}.nl-bar .nl-c{display:block;width:100%;font-weight:700}.nl-bar .nl-in{padding:8px 12px 9px;gap:6px 12px}.nl-bar .nl-code{padding:4px 11px}}
  .nl-code{all:unset;box-sizing:border-box;cursor:pointer;font-weight:700;letter-spacing:.06em;color:#04131A;background:#03D2B6;border-radius:9px;padding:6px 12px;text-align:center}
  .nl-code:hover{background:#03EBCA}
  .nl-code:focus-visible,.nl-card a:focus-visible{outline:2px solid #fff;outline-offset:2px}
  .nl-end{color:#A9CCD0;font-variant-numeric:tabular-nums}
  .nl-end b{color:#fff;font-weight:600}
  .price .bf-old{display:block;font-size:.5em;line-height:1.1;margin-bottom:2px}
  @media (max-width:480px){.btn-price .bf-old{display:none}}
  .bf-old{opacity:.55;font-weight:500;font-size:.72em;margin-right:.35em;text-decoration-thickness:2px}
  .bf-tag{display:inline-block;margin-top:6px;font:700 11.5px/1 Poppins,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#04131A;background:#03D2B6;border-radius:7px;padding:5px 8px}
  p.nl-aide,.final p.nl-aide{margin:12px 0 0;max-width:36em;font-size:13px;line-height:1.45;font-weight:500;color:#A9CFCB}
  .final p.nl-aide{margin-inline:auto}
  .nl-card{width:100%;margin:26px 0 -14px;border-radius:24px;overflow:hidden;background:#062229;border:1.5px solid rgba(3,210,182,.6);box-shadow:0 14px 44px rgba(0,0,0,.45)}
  .nl-photo{position:relative;aspect-ratio:16/10;background:#04131A url(/noel26.webp) center/cover}
  .nl-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,19,26,.72) 0,rgba(4,19,26,.38) 46%,rgba(4,19,26,0) 66%),linear-gradient(0deg,#062229 0,rgba(6,34,41,0) 34%)}
  .nl-txt{position:absolute;z-index:1;left:18px;top:18px;right:36%}
  .nl-kick{font-size:13px;font-weight:600;color:#DFF7F4}
  .nl-big{margin-top:4px;font-size:clamp(30px,9.4vw,42px);line-height:1.02;font-weight:800;letter-spacing:-.03em;color:#fff;text-wrap:balance}
  .nl-sub{margin-top:9px;font-size:13px;line-height:1.35;font-weight:500;color:#DFF7F4}
  .nl-body{padding:6px 14px 14px}
  .nl-row{display:flex;align-items:center;gap:12px}
  .nl-row .nl-code{flex:0 0 auto;font-size:19px;letter-spacing:.04em;padding:11px 16px;border-radius:13px;min-width:126px}
  .nl-info{font-size:12.5px;line-height:1.45;color:#A9CCD0}
  .nl-info .nl-end{display:block;font-size:14px}
  .nl-info .nl-end,.nl-go small{white-space:nowrap}
  @media (max-width:430px){.nl-row{gap:10px}.nl-row .nl-code{font-size:18px;padding:11px 12px;min-width:110px}.nl-info .nl-end{font-size:13px;letter-spacing:-.01em}}
  @media (max-width:389px){.nl-row .nl-code{font-size:17px;min-width:102px}.nl-info .nl-end{font-size:12.5px}.nl-go a{padding:11px 11px}}
  .nl-go{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
  .nl-go a{display:block;padding:12px 13px;border-radius:15px;text-decoration:none;color:#fff;background:rgba(3,210,182,.10);border:1.5px solid rgba(3,210,182,.34);transition:border-color .2s,transform .15s}
  .nl-go a:hover{border-color:#03D2B6}.nl-go a:active{transform:scale(.985)}
  .nl-go b{display:block;font-size:14px;font-weight:700;line-height:1.25}
  .nl-go .nl-p{display:block;margin-top:5px;font-size:23px;line-height:1.2;font-weight:800;letter-spacing:-.02em;white-space:nowrap;color:#03EBCA}
  .nl-go i{font-style:normal;font-size:14px;font-weight:600;letter-spacing:0;color:#A9CCD0}
  .nl-go s{margin-right:5px;opacity:.8}
  .nl-go small{display:block;margin-top:1px;font-size:12px;color:#A9CCD0}
  @media (max-width:430px){.plan .paypal{font-size:12px;padding-left:9px;padding-right:9px}}
  @media (max-width:389px){.nl-go small{font-size:11.5px;letter-spacing:-.01em}}`;

  const undo = [];
  let timer;

  function fmt(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    const p = (n) => String(n).padStart(2, '0');
    return (d ? `${d}${NB}${L.j} ` : '') + `${p(h)}${NB}h ${p(m)}${NB}min ${p(sec)}${NB}s`;
  }

  function copier(btn) {
    btn.addEventListener('click', () => {
      const done = () => { btn.textContent = L.ok; setTimeout(() => { btn.textContent = CODE; }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(CODE).then(done, done); else done();
    });
  }

  function bandeau() {
    const bar = document.createElement('div');
    bar.className = 'nl-bar'; bar.setAttribute('data-i18n-skip', ''); bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', L.t);
    bar.innerHTML = `<div class="nl-in"><span class="nl-t nl-l">${L.t}</span><span class="nl-l">${L.d}</span><span class="nl-t nl-c">${L.c}</span>`
      + `<button class="nl-code" type="button" title="${L.copy}" data-k="code-noel">${CODE}</button>`
      + `<span class="nl-end">${L.end} <b></b></span></div>`;
    document.body.prepend(bar); undo.push(() => bar.remove());
    copier(bar.querySelector('.nl-code'));
  }

  function carte(links) {
    const c = document.createElement('div');
    c.className = 'nl-card'; c.setAttribute('data-i18n-skip', ''); c.setAttribute('role', 'region'); c.setAttribute('aria-label', L.t);
    c.innerHTML = `<div class="nl-photo"><div class="nl-txt"><div class="nl-kick">${L.t}</div><div class="nl-big">${L.big}</div><div class="nl-sub">${L.sub}</div></div></div>`
      + `<div class="nl-body"><div class="nl-row"><button class="nl-code" type="button" title="${L.copy}" data-k="code-noel">${CODE}</button>`
      + `<div class="nl-info"><span class="nl-end">${L.end} <b></b></span>${L.auto}</div></div>`
      + `<div class="nl-go"><a href="elite/" data-k="noel-elite"><b>${L.elite}</b><span class="nl-p">${eur('19,99')}</span><small><s>${eur('24,99')}</s>${L.eliteS}</small></a>`
      + `<a href="formation/" data-k="noel-formation"><b>${L.form}</b><span class="nl-p"><i>${L.dès}</i> ${eur('39,99')}</span><small>${L.av} ${eur('319,92')}</small></a></div></div>`;
    links.before(c); undo.push(() => c.remove()); // avant la liste, pas dedans : la traduction du site prend la liste d'un bloc
    copier(c.querySelector('.nl-code'));
  }

  function on() {
    const style = document.createElement('style');
    style.textContent = css; document.head.appendChild(style); undo.push(() => style.remove());

    // page de liens (bio TikTok) : grande carte en premier ; autres pages : bandeau en haut
    const links = document.querySelector('main.wrap > .links');
    if (links) carte(links); else bandeau();

    document.querySelectorAll('[data-bf]').forEach((el) => {
      const html = el.innerHTML;
      el.innerHTML = `<s class="bf-old">${loc(html.replace(/&nbsp;/g, NB))}</s>${loc(el.dataset.bf)}` + (el.hasAttribute('data-bf-first') ? ` ${L.first}` : '');
      el.setAttribute('data-i18n-skip', '');
      undo.push(() => { el.innerHTML = html; el.removeAttribute('data-i18n-skip'); });
    });
    document.querySelectorAll('[data-bf-replace]').forEach((el) => {
      const html = el.innerHTML;
      let out = html;
      el.dataset.bfReplace.split(';').forEach((pair) => { const [a, b] = pair.split('='); out = out.split(a).join(b); });
      el.innerHTML = out; el.setAttribute('data-i18n-skip', '');
      undo.push(() => { el.innerHTML = html; el.removeAttribute('data-i18n-skip'); });
    });
    document.querySelectorAll('[data-bf-note]').forEach((el) => {
      // abonnements : « Soit 0,83 € par jour » (calculé sur le prix normal) laisse la place au prix des mois suivants
      const day = el.nextElementSibling, old = el.querySelector('.bf-old');
      if (!el.dataset.bfNote && old && day && day.classList.contains('per-day')) {
        const text = day.innerHTML;
        day.textContent = `${L.then} ${loc(old.textContent)}${L.mo}`; day.setAttribute('data-i18n-skip', '');
        undo.push(() => { day.innerHTML = text; day.removeAttribute('data-i18n-skip'); });
      }
      const tag = document.createElement('div');
      tag.innerHTML = `<span class="bf-tag" data-i18n-skip>${el.dataset.bfNote || `-20 % · ${L.first}`}</span>`;
      el.after(tag); undo.push(() => tag.remove());
    });
    document.querySelectorAll('[data-bf-swap]').forEach((el) => {
      const [oldP, newP, first] = el.dataset.bfSwap.split('|');
      const num = oldP.replace(/[.,]/, '[.,]');
      const re = new RegExp(`(€\\s?${num}|${num}(?:&nbsp;|\\s)?€)(\\/[^\\s<·]+)?`);
      const html = el.innerHTML;
      const out = html.replace(re, (m) => {
        const dot = /\d\.\d/.test(m);
        const n = dot ? newP.replace(',', '.') : newP;
        const price = m.trim().startsWith('€') ? `€${n}` : `${n}&nbsp;€`;
        return `<s class="bf-old">${m}</s> ${price}` + (first ? ` ${L.first}` : '');
      });
      if (out === html) return;
      el.innerHTML = out; el.setAttribute('data-i18n-skip', '');
      undo.push(() => { el.innerHTML = html; el.removeAttribute('data-i18n-skip'); });
    });
    // le code est déjà rempli sur la page de paiement
    document.querySelectorAll('a[href*="buy.stripe.com/"]').forEach((a) => {
      if (!LINKS.some((id) => a.href.includes(id))) return;
      const href = a.getAttribute('href');
      const u = new URL(a.href); u.searchParams.set('prefilled_promo_code', CODE);
      a.setAttribute('href', u.toString());
      undo.push(() => a.setAttribute('href', href));
    });

    // Stripe applique le code tout seul, mais pas à tous les coups (vu le 24/12) : on dit quoi faire à côté de chaque bouton
    document.querySelectorAll('.ctas,.plan,.xd-foot').forEach((box) => {
      const a = box.querySelector(':scope > a[href*="prefilled_promo_code"]'); if (!a) return;
      const p = document.createElement('p');
      p.className = 'nl-aide'; p.setAttribute('data-i18n-skip', ''); p.textContent = L.aide;
      (box.classList.contains('plan') ? a : box).after(p); undo.push(() => p.remove());
    });

    tick();
    timer = setInterval(tick, 1000);
  }

  function tick() {
    const left = END - Date.now();
    if (left <= 0) return off();
    document.querySelectorAll('.nl-end b').forEach((b) => { b.textContent = fmt(left); });
  }

  function off() {
    clearInterval(timer);
    while (undo.length) { try { undo.pop()(); } catch (e) {} }
  }

  // attendre que la traduction du site (i18n.js) ait fini, pour ne pas se faire écraser
  function start() {
    const t0 = Date.now();
    (function wait() {
      if (document.getElementById('nx-i18n-wait') && Date.now() - t0 < 3000) return setTimeout(wait, 80);
      on();
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
