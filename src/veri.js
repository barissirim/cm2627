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

/* biçimlendirme */
CM.para = v => {
  const a = Math.abs(v), s = v < 0 ? '-' : '';
  if (a >= 1e9) return s + '€' + (a / 1e9).toFixed(2) + 'Mr';
  if (a >= 1e6) return s + '€' + (a / 1e6).toFixed(a >= 1e8 ? 0 : 1) + 'M';
  if (a >= 1e3) return s + '€' + Math.round(a / 1e3) + 'K';
  return s + '€' + Math.round(a);
};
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
