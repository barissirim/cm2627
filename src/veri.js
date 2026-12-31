/* CM 26-27 — veri yardımcıları: öznitelik adları, ülke adları, biçimlendirme */
'use strict';
const CM = window.CM = window.CM || {};

/* öznitelik sırası araclar/veri_olustur.js ile aynı */
CM.ATTR = ['ref', 'hav', 'bir', 'ell', 'deg', 'bit', 'pas', 'ort', 'dri', 'tek', 'kaf', 'uza', 'mar', 'kap', 'dur', 'poz', 'tsz', 'yar', 'kar', 'azm', 'cal', 'lid', 'sog', 'hiz', 'day', 'guc', 'cev'];
CM.ATTR_AD = {
  ref: 'Refleks', hav: 'Hava Hakimiyeti', bir: 'Bire Bir', ell: 'Top Tutma', deg: 'Degaj',
  bit: 'Bitiricilik', pas: 'Pas', ort: 'Orta', dri: 'Top Sürme', tek: 'Teknik', kaf: 'Kafa', uza: 'Uzaktan Şut', mar: 'Markaj', kap: 'Top Kapma', dur: 'Duran Top',
  poz: 'Pozisyon Alma', tsz: 'Topsuz Oyun', yar: 'Yaratıcılık', kar: 'Karar Verme', azm: 'Azim', cal: 'Çalışkanlık', lid: 'Liderlik', sog: 'Soğukkanlılık',
  hiz: 'Hız', day: 'Dayanıklılık', guc: 'Güç', cev: 'Çeviklik'
};
CM.ATTR_GRUP = [
  ['Kaleci', ['ref', 'hav', 'bir', 'ell', 'deg']],
  ['Teknik', ['bit', 'pas', 'ort', 'dri', 'tek', 'kaf', 'uza', 'mar', 'kap', 'dur']],
  ['Zihinsel', ['poz', 'tsz', 'yar', 'kar', 'azm', 'cal', 'lid', 'sog']],
  ['Fiziksel', ['hiz', 'day', 'guc', 'cev']]
];
CM.attrIx = {}; CM.ATTR.forEach((a, i) => CM.attrIx[a] = i);
CM.at = (p, a) => p.a.charCodeAt(CM.attrIx[a]) - 64;
CM.setAt = (p, a, v) => { const i = CM.attrIx[a]; v = Math.max(1, Math.min(20, Math.round(v))); p.a = p.a.slice(0, i) + String.fromCharCode(64 + v) + p.a.slice(i + 1); };

/* mevki: ağırlıklar (maç motoru ve uygunluk) */
CM.POS_AD = { GK: 'K', DC: 'D M', DR: 'D Sğ', DL: 'D Sl', WBR: 'KB Sğ', WBL: 'KB Sl', DM: 'DOS', MC: 'OS M', MR: 'OS Sğ', ML: 'OS Sl', AMC: 'OOS M', AMR: 'OOS Sğ', AML: 'OOS Sl', ST: 'FV' };
CM.POS_TAM = { GK: 'Kaleci', DC: 'Stoper', DR: 'Sağ Bek', DL: 'Sol Bek', WBR: 'Sağ Kanat Bek', WBL: 'Sol Kanat Bek', DM: 'Defansif Orta Saha', MC: 'Merkez Orta Saha', MR: 'Sağ Orta Saha', ML: 'Sol Orta Saha', AMC: 'Ofansif Orta Saha', AMR: 'Sağ Kanat', AML: 'Sol Kanat', ST: 'Forvet' };
CM.POS_KISA = { GK: 'K', DC: 'STP', DR: 'SĞB', DL: 'SLB', WBR: 'SĞK', WBL: 'SLK', DM: 'DOS', MC: 'OS', MR: 'SĞO', ML: 'SLO', AMC: 'OOS', AMR: 'SĞA', AML: 'SLA', ST: 'FV' };
CM.POS_SIRA = ['GK', 'DR', 'WBR', 'DC', 'DL', 'WBL', 'DM', 'MR', 'MC', 'ML', 'AMR', 'AMC', 'AML', 'ST'];
CM.KEY = {
  GK: { ref: 4, hav: 3, bir: 3, ell: 3, deg: 1.5, poz: 2, kar: 1, sog: 1, cev: 1 },
  DC: { mar: 4, kap: 4, kaf: 4, poz: 4, guc: 3, kar: 2, hiz: 1.5, azm: 1 },
  DR: { mar: 3, kap: 3, hiz: 3, ort: 2, day: 3, poz: 2, cal: 2, dri: 1, pas: 1 },
  DL: { mar: 3, kap: 3, hiz: 3, ort: 2, day: 3, poz: 2, cal: 2, dri: 1, pas: 1 },
  WBR: { hiz: 3, day: 3, ort: 3, kap: 2, mar: 2, dri: 2, cal: 3, pas: 1 },
  WBL: { hiz: 3, day: 3, ort: 3, kap: 2, mar: 2, dri: 2, cal: 3, pas: 1 },
  DM: { kap: 4, mar: 3, poz: 4, pas: 3, day: 3, cal: 3, kar: 2, guc: 2 },
  MC: { pas: 4, yar: 3, tek: 3, kar: 3, day: 3, cal: 2, uza: 2, kap: 1, tsz: 1 },
  MR: { ort: 4, hiz: 3, dri: 3, day: 3, pas: 2, tek: 2, cal: 2 },
  ML: { ort: 4, hiz: 3, dri: 3, day: 3, pas: 2, tek: 2, cal: 2 },
  AMC: { yar: 4, pas: 4, tek: 4, dri: 3, tsz: 3, uza: 3, bit: 2, kar: 2, sog: 2 },
  AMR: { dri: 4, hiz: 4, ort: 3, tek: 3, tsz: 3, bit: 2, cev: 3, yar: 1 },
  AML: { dri: 4, hiz: 4, ort: 3, tek: 3, tsz: 3, bit: 2, cev: 3, yar: 1 },
  ST: { bit: 5, tsz: 4, sog: 3, kaf: 3, tek: 2, hiz: 2, guc: 2, dri: 1 }
};
/* yakın mevkiler: başka mevkide oynarken verim */
CM.YAKIN = {
  GK: {}, DC: { DM: .8, DR: .7, DL: .7 }, DR: { WBR: .95, DC: .75, MR: .75, DL: .6 }, DL: { WBL: .95, DC: .75, ML: .75, DR: .6 },
  WBR: { DR: .95, MR: .85, AMR: .7 }, WBL: { DL: .95, ML: .85, AML: .7 },
  DM: { MC: .9, DC: .8 }, MC: { DM: .9, AMC: .85, MR: .75, ML: .75 }, MR: { AMR: .9, MC: .75, WBR: .8, DR: .65 }, ML: { AML: .9, MC: .75, WBL: .8, DL: .65 },
  AMC: { MC: .85, ST: .8, AMR: .8, AML: .8 }, AMR: { MR: .9, AML: .8, AMC: .8, ST: .75 }, AML: { ML: .9, AMR: .8, AMC: .8, ST: .75 },
  ST: { AMC: .8, AMR: .7, AML: .7 }
};

/* oyuncunun bir mevkideki gücü (0-100) */
CM.posRating = function (p, pos) {
  const k = CM.KEY[pos]; let s = 0, w = 0;
  for (const a in k) { s += CM.at(p, a) * k[a]; w += k[a]; }
  let r = s / w * 5;
  let fit = .45;
  if (p.po.includes(pos)) fit = p.po[0] === pos ? 1 : .96;
  else for (const q of p.po) fit = Math.max(fit, (CM.YAKIN[q] || {})[pos] || (CM.YAKIN[pos] || {})[q] || .45);
  if (pos === 'GK' && p.po[0] !== 'GK') fit = .15;
  if (pos !== 'GK' && p.po[0] === 'GK') fit = .2;
  return r * fit;
};
CM.bestPos = p => p.po[0];

/* ülke adları (Türkçe) */
CM.ULKE = {
  'England': 'İngiltere', 'Spain': 'İspanya', 'Italy': 'İtalya', 'Germany': 'Almanya', 'France': 'Fransa', 'Portugal': 'Portekiz', 'Brazil': 'Brezilya', 'Türkiye': 'Türkiye',
  'Netherlands': 'Hollanda', 'Russia': 'Rusya', 'Belgium': 'Belçika', 'Saudi Arabia': 'Suudi Arabistan', 'United States': 'ABD', 'Mexico': 'Meksika', 'Greece': 'Yunanistan',
  'Switzerland': 'İsviçre', 'Scotland': 'İskoçya', 'Qatar': 'Katar', 'Denmark': 'Danimarka', 'Croatia': 'Hırvatistan', 'Austria': 'Avusturya', 'Poland': 'Polonya', 'Ukraine': 'Ukrayna',
  'Norway': 'Norveç', 'Argentina': 'Arjantin', 'Sweden': 'İsveç', 'Czech Republic': 'Çekya', 'Serbia': 'Sırbistan', 'Japan': 'Japonya', 'Hungary': 'Macaristan', 'Korea, South': 'Güney Kore',
  'China': 'Çin', 'Romania': 'Romanya', 'Uruguay': 'Uruguay', 'Australia': 'Avustralya', 'Colombia': 'Kolombiya', 'Slovenia': 'Slovenya', 'Slovakia': 'Slovakya', 'Finland': 'Finlandiya',
  'Canada': 'Kanada', 'Ireland': 'İrlanda', 'Luxembourg': 'Lüksemburg', 'Bulgaria': 'Bulgaristan', 'Azerbaijan': 'Azerbaycan', 'Cyprus': 'Kıbrıs', 'United Arab Emirates': 'BAE',
  'Chile': 'Şili', 'Israel': 'İsrail', 'Egypt': 'Mısır', 'Iran': 'İran', 'Morocco': 'Fas', 'Peru': 'Peru', 'Ecuador': 'Ekvador', 'Paraguay': 'Paraguay', 'Bosnia-Herzegovina': 'Bosna-Hersek',
  'Kazakhstan': 'Kazakistan', 'Georgia': 'Gürcistan', 'Albania': 'Arnavutluk', 'Malta': 'Malta', 'Iceland': 'İzlanda', 'Lithuania': 'Litvanya', 'Latvia': 'Letonya', 'Estonia': 'Estonya',
  'Moldova': 'Moldova', 'Belarus': 'Belarus', 'Armenia': 'Ermenistan', 'North Macedonia': 'Kuzey Makedonya', 'Montenegro': 'Karadağ', 'Kosovo': 'Kosova', 'Tunisia': 'Tunus', 'Algeria': 'Cezayir',
  'South Africa': 'Güney Afrika', 'India': 'Hindistan', 'Thailand': 'Tayland', 'Malaysia': 'Malezya', 'Indonesia': 'Endonezya', 'Vietnam': 'Vietnam', 'Bolivia': 'Bolivya', 'Venezuela': 'Venezuela',
  'Costa Rica': 'Kosta Rika', 'Honduras': 'Honduras', 'Northern Ireland': 'Kuzey İrlanda', 'Wales': 'Galler', 'Nigeria': 'Nijerya', 'Ghana': 'Gana', "Cote d'Ivoire": 'Fildişi Sahili',
  'Senegal': 'Senegal', 'Cameroon': 'Kamerun', 'Mali': 'Mali', 'DR Congo': 'Kongo DC', 'Jamaica': 'Jamaika', 'Guinea': 'Gine', 'Cape Verde': 'Yeşil Burun', 'Burkina Faso': 'Burkina Faso',
  'Gambia': 'Gambiya', 'Angola': 'Angola', 'Zambia': 'Zambiya', 'New Zealand': 'Yeni Zelanda', 'Haiti': 'Haiti', 'Curacao': 'Curaçao', 'Suriname': 'Surinam', 'Panama': 'Panama',
  'Faroe Islands': 'Faroe Adaları', 'Andorra': 'Andorra', 'Liechtenstein': 'Lihtenştayn', 'Monaco': 'Monako', 'Benin': 'Benin', 'Togo': 'Togo', 'Gabon': 'Gabon', 'Congo': 'Kongo',
  'Zimbabwe': 'Zimbabve', 'Uzbekistan': 'Özbekistan', 'Iraq': 'Irak', 'Syria': 'Suriye', 'Jordan': 'Ürdün', 'Lebanon': 'Lübnan', 'Libya': 'Libya', 'Sudan': 'Sudan'
};
CM.ulke = n => CM.ULKE[n] || n;

/* biçimlendirme — para: Türkçede "23,8 milyon €", "66 bin €"; İngilizcede "€23.8m", "€66k" */
const paraTR = () => !(CM.ayar && CM.ayar.dil === 'en');
const sayi = (v, ondalik) => v.toLocaleString(paraTR() ? 'tr-TR' : 'en-GB', { maximumFractionDigits: ondalik, minimumFractionDigits: 0 });
CM.para = v => {
  v = +v || 0; const a = Math.abs(v), s = v < 0 ? '-' : '';
  if (paraTR()) {
    if (a >= 1e9) return s + sayi(a / 1e9, 2) + ' milyar €';
    if (a >= 1e6) return s + sayi(a / 1e6, a >= 1e8 ? 0 : 1) + ' milyon €';
    if (a >= 1e3) return s + sayi(a / 1e3, a >= 1e4 ? 0 : 1) + ' bin €';
    return s + Math.round(a) + ' €';
  }
  if (a >= 1e9) return s + '€' + sayi(a / 1e9, 2) + 'bn';
  if (a >= 1e6) return s + '€' + sayi(a / 1e6, a >= 1e8 ? 0 : 1) + 'm';
  if (a >= 1e3) return s + '€' + sayi(a / 1e3, a >= 1e4 ? 0 : 1) + 'k';
  return s + '€' + Math.round(a);
};
/* tam rakam: 72.375.000 € */
CM.paraTam = v => paraTR() ? Math.round(+v || 0).toLocaleString('tr-TR') + ' €' : '€' + Math.round(+v || 0).toLocaleString('en-GB');
/* haftalık maaş: "66 bin € / hafta" (yıllık ipucu isteğe bağlı) */
CM.maasYaz = (w, yillik) => CM.para(w) + (paraTR() ? ' / hafta' : ' / week') + (yillik ? ` <span class="soluk">(${paraTR() ? 'yılda' : 'per year'} ${CM.para(w * 52)})</span>` : '');
/* para kutuları (oyun ve editör; DOM değişince kendiliğinden):
   asıl <input type=number> gizlenir, yerine noktalı yazılan bir kutu ve − / + düğmeleri konur (basılı tutunca hızlanır); altına okunuşu yazılır */
(function () {
  if (typeof document === 'undefined') return;
  const bicim = v => (+v || 0).toLocaleString(paraTR() ? 'tr-TR' : 'en-GB');
  const haftalikMi = i => /maas|Maas/.test(i.id || '') || i.dataset.f === 'w' || i.dataset.para === 'hafta';
  const adim = (v, h) => h ? (v < 5000 ? 250 : v < 20000 ? 500 : v < 100000 ? 1000 : 5000) : (v < 100e3 ? 5e3 : v < 1e6 ? 25e3 : v < 10e6 ? 100e3 : v < 50e6 ? 500e3 : 1e6);
  const hedefler = () => {
    const l = [];
    document.querySelectorAll('select.para-sec').forEach(sc => { const i = sc.dataset.hedef ? document.getElementById(sc.dataset.hedef) : sc.dataset.pf ? document.querySelector(`[data-f="${sc.dataset.pf}"]`) : null; if (i) l.push([i, sc]); });
    document.querySelectorAll('input[data-para]').forEach(i => l.push([i, null]));
    return l;
  };
  const guncelle = i => {
    const y = i.__paraYazi; if (!y) return; const v = +i.value; const h = haftalikMi(i);
    if (i.__gor && document.activeElement !== i.__gor) i.__gor.value = i.value === '' ? '' : bicim(v);
    y.innerHTML = i.value === '' || isNaN(v) ? '' : `= <b>${CM.para(v)}</b>${h ? (paraTR() ? ' / hafta' : ' / week') : ''}${h ? ` <span class="soluk">(${paraTR() ? 'yılda' : 'per year'} ${CM.para(v * 52)})</span>` : ''}`;
  };
  const ata = (i, v) => { i.value = String(Math.max(0, Math.round(v))); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); guncelle(i); };
  function donat(i, sc) {
    const kap = (sc && sc.parentElement && sc.parentElement.contains(i)) ? sc.parentElement : i;
    const y = document.createElement('div'); y.className = 'para-yazi'; kap.insertAdjacentElement('afterend', y); i.__paraYazi = y;
    /* görünen kutu + düğmeler */
    const sar = document.createElement('span'); sar.className = 'para-kutu';
    const eksi = document.createElement('button'); eksi.type = 'button'; eksi.className = 'pk-d'; eksi.textContent = '−';
    const arti = document.createElement('button'); arti.type = 'button'; arti.className = 'pk-d'; arti.textContent = '+';
    const gor = document.createElement('input'); gor.type = 'text'; gor.inputMode = 'numeric'; gor.className = 'para-gir'; gor.autocomplete = 'off';
    i.insertAdjacentElement('beforebegin', sar); sar.append(eksi, gor, arti); i.style.display = 'none'; i.__gor = gor;
    gor.addEventListener('input', () => { const d = gor.value.replace(/[^\d]/g, ''); i.value = d; i.dispatchEvent(new Event('input', { bubbles: true })); guncelle(i); const n = d ? bicim(+d) : ''; if (gor.value !== n) { gor.value = n; gor.setSelectionRange(n.length, n.length); } });
    gor.addEventListener('blur', () => { i.dispatchEvent(new Event('change', { bubbles: true })); guncelle(i); });
    const bas = (yon) => {
      let n = 0, z = null;
      const bir = () => { const v = +i.value || 0; const s = adim(yon > 0 ? v : Math.max(0, v - 1), haftalikMi(i)) * (n > 12 ? 5 : 1); ata(i, Math.round((v + yon * s) / s) * s); n++; };
      const dur = () => { clearTimeout(z); z = null; document.removeEventListener('pointerup', dur); };
      return e => { e.preventDefault(); bir(); const tekrar = () => { z = setTimeout(() => { bir(); tekrar(); }, n < 3 ? 350 : 90); }; tekrar(); document.addEventListener('pointerup', dur); (e.currentTarget || e.target).addEventListener('pointerleave', dur, { once: true }); };
    };
    eksi.addEventListener('pointerdown', bas(-1)); arti.addEventListener('pointerdown', bas(1));
    eksi.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const v = +i.value || 0; const s = adim(Math.max(0, v - 1), haftalikMi(i)); ata(i, v - s); } });
    arti.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const v = +i.value || 0; ata(i, v + adim(v, haftalikMi(i))); } });
    const ipucu = () => { const v = +i.value || 0; const h = haftalikMi(i); eksi.title = '− ' + CM.para(adim(Math.max(0, v - 1), h)); arti.title = '+ ' + CM.para(adim(v, h)); };
    gor.addEventListener('focus', ipucu); sar.addEventListener('pointerenter', ipucu);
    i.addEventListener('input', () => guncelle(i)); i.addEventListener('change', () => guncelle(i));
    guncelle(i);
  }
  const tara = () => { for (const [i, sc] of hedefler()) { if (i.__paraYazi && i.__paraYazi.isConnected) guncelle(i); else donat(i, sc); } };
  CM.paraKutulari = tara;
  let bekliyor = false;
  const planla = () => { if (bekliyor) return; bekliyor = true; requestAnimationFrame(() => { bekliyor = false; tara(); }); };
  const basla = () => { new MutationObserver(planla).observe(document.body, { childList: true, subtree: true }); planla(); };
  document.addEventListener('change', e => { if (e.target.closest && e.target.closest('select.para-sec')) setTimeout(tara, 0); }, true);
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();
CM.AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
CM.GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
CM.tarih = (d, kisa) => { const t = new Date(d + 'T12:00:00Z'); return kisa ? `${t.getUTCDate()} ${CM.AYLAR[t.getUTCMonth()].slice(0, 3)}` : `${CM.GUNLER[t.getUTCDay()]} ${t.getUTCDate()} ${CM.AYLAR[t.getUTCMonth()]} ${t.getUTCFullYear()}`; };
CM.gunEkle = (d, n) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
CM.gunFark = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
CM.yas = (dob, now) => { if (!dob) return 25; const a = new Date(dob + 'T12:00:00Z'), b = new Date(now + 'T12:00:00Z'); let y = b.getUTCFullYear() - a.getUTCFullYear(); if (b.getUTCMonth() < a.getUTCMonth() || (b.getUTCMonth() === a.getUTCMonth() && b.getUTCDate() < a.getUTCDate())) y--; return y; };
CM.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
CM.rnd = Math.random;
CM.ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
CM.pick = arr => arr[Math.floor(Math.random() * arr.length)];
CM.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
