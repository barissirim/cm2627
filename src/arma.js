/* CM 26-27 — kulüp armaları: kulübün renkleriyle özgün (üretilmiş) arma; kullanıcı kendi logo dosyalarını Editör'den ekleyebilir */
'use strict';
(function () {
  const CM = window.CM;
  CM.LOGO = CM.LOGO || {};          /* kulüp no → resim (data URL), IndexedDB 'veri/logolar' içinde saklanır */
  let sayac = 0;
  const GERCEK = new Set(window.CM_LOGOLAR || []);

  CM.armaYazi = function (n) {
    const w = String(n).replace(/[^\p{L}0-9 ]/gu, ' ').split(' ').filter(x => x && !/^(FC|AC|SC|CF|CA|CD|CR|SL|AS|SS|US|SV|VfB|VfL|TSG|RC|RCD|OGC|LOSC|AFC|JK|FK|SK|BK|IF|KV|KRC|KAA|SE|EC|de|del|da|do|di|la|le|1|04|05|1907|1909|1913|1846|1899)$/i.test(x));
    if (!w.length) return String(n).slice(0, 3).toUpperCase();
    return (w.length === 1 ? w[0].slice(0, 3) : w.slice(0, 3).map(x => x[0]).join('')).toLocaleUpperCase('tr');
  };
  const parlak = h => { h = (h || '#888').replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16); return (r * 299 + g * 587 + b * 114) / 1000; };
  const zit = h => parlak(h) > 150 ? '#111' : '#fff';

  const SEKIL = [
    'M3 3H37V23C37 35 29 42 20 46C11 42 3 35 3 23Z',                         /* klasik kalkan */
    'M20 2A21 21 0 1 0 20.01 2Z',                                            /* yuvarlak */
    'M3 3H37V27Q37 40 20 46Q3 40 3 27Z',                                     /* sivri kalkan */
    'M12 2H28L38 12V34L28 46H12L2 34V12Z',                                   /* sekizgen */
    'M3 8Q20 0 37 8V26C37 37 28 43 20 46C12 43 3 37 3 26Z',                  /* kavisli üst */
    'M5 2H35L38 8V24C38 36 28 42 20 46C12 42 2 36 2 24V8Z'                   /* köşeli kalkan */
  ];
  /* desenler: (ana renk, ikinci renk) → svg parçası (40x48 alan) */
  const DESEN = [
    (a, b) => `<rect width="40" height="48" fill="${a}"/>`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/>${[4, 14, 24, 34].map(x => `<rect x="${x}" width="5" height="48" fill="${b}"/>`).join('')}`,
    (a, b) => `<rect width="20" height="48" fill="${a}"/><rect x="20" width="20" height="48" fill="${b}"/>`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/><path d="M-4 8L8 -4L48 40L36 52Z" fill="${b}"/>`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/><path d="M0 14L20 28L40 14V22L20 36L0 22Z" fill="${b}"/>`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/><rect width="20" height="24" fill="${b}"/><rect x="20" y="24" width="20" height="24" fill="${b}"/>`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/>${[6, 18, 30, 42].map(y => `<rect y="${y}" width="40" height="5" fill="${b}"/>`).join('')}`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/><rect y="17" width="40" height="13" fill="${b}"/>`,
    (a, b) => `<rect width="40" height="48" fill="${a}"/><rect width="40" height="15" fill="${b}"/>`
  ];
  /* kulüp numarasından sabit rastgele sayılar */
  const tohum = (id, k) => { let x = (id * 2654435761 + k * 40503) >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return x >>> 0; };

  CM.armaSvg = function (c, px, yaziYok) {
    const a = (c.col && c.col[0]) || '#335', b0 = (c.col && c.col[1]) || '#fff';
    const b = b0.toLowerCase() === a.toLowerCase() ? zit(a) : b0;
    const sk = SEKIL[tohum(c.id, 1) % SEKIL.length], ds = DESEN[tohum(c.id, 2) % DESEN.length];
    const yildiz = c.rep >= 7500 && tohum(c.id, 3) % 3 === 0;
    const id = 'ar' + (++sayac);
    const yazi = CM.armaYazi(c.n); const fs = yazi.length >= 3 ? 11.5 : 14;
    const kucuk = yaziYok || px < 26;
    return `<svg class="arma-svg" viewBox="0 0 40 48" width="${Math.round(px * 40 / 48)}" height="${px}" aria-hidden="true"><defs><clipPath id="${id}"><path d="${sk}"/></clipPath></defs>
      <g clip-path="url(#${id})">${ds(a, b)}${kucuk ? '' : `<rect x="0" y="${yildiz ? 21 : 18}" width="40" height="14" fill="${a}" opacity=".88"/>`}</g>
      ${kucuk ? '' : `<text x="20" y="${yildiz ? 31.5 : 28.6}" text-anchor="middle" font-family="Tahoma,Verdana,sans-serif" font-weight="bold" font-size="${fs}" fill="${zit(a)}">${yazi.replace(/[<&>]/g, '')}</text>`}
      ${yildiz && !kucuk ? `<path d="M20 6l2 4.3 4.6.5-3.4 3.1 1 4.6L20 16.2l-4.2 2.3 1-4.6-3.4-3.1 4.6-.5Z" fill="#f2c200" stroke="#7a5a00" stroke-width=".6"/>` : ''}
      <path d="${sk}" fill="none" stroke="${b}" stroke-width="${kucuk ? 3 : 2.2}"/><path d="${sk}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".8"/></svg>`;
  };
  /* arma: kullanıcının logosu varsa o, yoksa üretilmiş arma */
  CM.arma = function (c, px, yaziYok) {
    if (!c) return '';
    const L = CM.LOGO[c.id];
    if (L) return `<img class="arma-img" src="${L}" width="${px}" height="${px}" alt="">`;
    /* indirilen gerçek logolar (araclar/logo_indir.js, yalnızca kişisel kullanım) */
    if (CM.ayar.gercekLogo !== false && GERCEK.has(c.id)) return `<img class="arma-img" src="veri/logolar/${c.id}.png" width="${px}" height="${px}" alt="" loading="lazy">`;
    return CM.armaSvg(c, px, yaziYok);
  };
  CM.logoYukle = async function () {
    try { const l = CM.kayit && CM.kayit.logolar ? await CM.kayit.logolar() : null; CM.LOGO = l || {}; } catch (e) { CM.LOGO = {}; }
    return CM.LOGO;
  };
  /* resim dosyasını kareye sığdırıp küçült (data URL) */
  CM.logoHazirla = function (file, boy = 96) {
    return new Promise((ok, no) => {
      const r = new FileReader(); r.onerror = () => no(r.error);
      r.onload = () => { const img = new Image(); img.onerror = () => no(new Error('resim')); img.onload = () => {
        const cv = document.createElement('canvas'); cv.width = cv.height = boy; const g = cv.getContext('2d');
        const s = Math.min(boy / img.width, boy / img.height); const w = img.width * s, h = img.height * s;
        g.drawImage(img, (boy - w) / 2, (boy - h) / 2, w, h); ok(cv.toDataURL('image/png'));
      }; img.src = r.result; };
      r.readAsDataURL(file);
    });
  };
})();
