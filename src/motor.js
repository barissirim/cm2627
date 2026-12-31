/* CM 26-27 — oyun motoru: kariyer durumu, takvim, fikstür, simülasyon, transferler, sezon sonu */
'use strict';
(function () {
  const CM = window.CM;

  /* ---------------- dizilişler (kale önden bakış: y 0=kale, 100=rakip kale; x 0=sol 100=sağ) ---------------- */
  CM.DIZILIS = {
    '4-4-2': [['GK', 50, 4], ['DR', 85, 22], ['DC', 62, 18], ['DC', 38, 18], ['DL', 15, 22], ['MR', 85, 50], ['MC', 60, 46], ['MC', 40, 46], ['ML', 15, 50], ['ST', 60, 78], ['ST', 40, 78]],
    '4-3-3': [['GK', 50, 4], ['DR', 85, 22], ['DC', 62, 18], ['DC', 38, 18], ['DL', 15, 22], ['MC', 70, 46], ['DM', 50, 38], ['MC', 30, 46], ['AMR', 82, 72], ['ST', 50, 82], ['AML', 18, 72]],
    '4-2-3-1': [['GK', 50, 4], ['DR', 85, 22], ['DC', 62, 18], ['DC', 38, 18], ['DL', 15, 22], ['DM', 62, 38], ['DM', 38, 38], ['AMR', 82, 64], ['AMC', 50, 62], ['AML', 18, 64], ['ST', 50, 84]],
    '4-1-4-1': [['GK', 50, 4], ['DR', 85, 22], ['DC', 62, 18], ['DC', 38, 18], ['DL', 15, 22], ['DM', 50, 34], ['MR', 85, 54], ['MC', 62, 50], ['MC', 38, 50], ['ML', 15, 54], ['ST', 50, 82]],
    '4-4-1-1': [['GK', 50, 4], ['DR', 85, 22], ['DC', 62, 18], ['DC', 38, 18], ['DL', 15, 22], ['MR', 85, 48], ['MC', 60, 44], ['MC', 40, 44], ['ML', 15, 48], ['AMC', 50, 66], ['ST', 50, 84]],
    '4-1-2-1-2': [['GK', 50, 4], ['DR', 85, 22], ['DC', 62, 18], ['DC', 38, 18], ['DL', 15, 22], ['DM', 50, 34], ['MC', 70, 48], ['MC', 30, 48], ['AMC', 50, 64], ['ST', 62, 82], ['ST', 38, 82]],
    '3-5-2': [['GK', 50, 4], ['DC', 72, 18], ['DC', 50, 16], ['DC', 28, 18], ['WBR', 88, 46], ['MC', 65, 46], ['DM', 50, 36], ['MC', 35, 46], ['WBL', 12, 46], ['ST', 60, 80], ['ST', 40, 80]],
    '3-4-3': [['GK', 50, 4], ['DC', 72, 18], ['DC', 50, 16], ['DC', 28, 18], ['MR', 86, 48], ['MC', 60, 44], ['MC', 40, 44], ['ML', 14, 48], ['AMR', 78, 74], ['ST', 50, 82], ['AML', 22, 74]],
    '5-3-2': [['GK', 50, 4], ['WBR', 88, 30], ['DC', 70, 18], ['DC', 50, 16], ['DC', 30, 18], ['WBL', 12, 30], ['MC', 70, 48], ['MC', 50, 44], ['MC', 30, 48], ['ST', 60, 80], ['ST', 40, 80]],
    '5-4-1': [['GK', 50, 4], ['WBR', 88, 28], ['DC', 70, 18], ['DC', 50, 16], ['DC', 30, 18], ['WBL', 12, 28], ['MR', 85, 52], ['MC', 60, 48], ['MC', 40, 48], ['ML', 15, 52], ['ST', 50, 80]]
  };
  CM.ZIHNIYET = ['Çok Defansif', 'Defansif', 'Dengeli', 'Hücum', 'Çok Hücum'];
  CM.TEMPO = ['Yavaş', 'Normal', 'Hızlı']; CM.GENIS = ['Dar', 'Normal', 'Geniş'];
  CM.TAL = { sut: ['Az şut', 'Normal', 'Sık şut'], sert: ['Temkinli', 'Normal', 'Sert'], pas: ['Kısa', 'Karışık', 'Uzun'], dri: ['Az', 'Normal', 'Sık'], mrk: ['Alan', 'Sıkı adam'] };
  CM.PRES = ['Düşük', 'Normal', 'Yüksek'];
  CM.PAS = ['Kısa', 'Karışık', 'Uzun'];
  /* hat ağırlıkları: hücum / orta saha / savunma katkısı */
  CM.HAT = {
    GK: [0, 0, 0], DC: [.03, .1, 1.2], DR: [.15, .25, 1], DL: [.15, .25, 1], WBR: [.3, .45, .7], WBL: [.3, .45, .7], DM: [.05, .75, .8], MC: [.3, 1, .3],
    MR: [.45, .7, .2], ML: [.45, .7, .2], AMC: [.75, .6, .02], AMR: [.75, .4, .05], AML: [.75, .4, .05], ST: [1, .2, 0]
  };

  /* sahadaki koordinata göre mevki (y: 0 kendi kalemiz, 100 rakip kale) */
  CM.bolge = (x, y) => y < 10 ? 'GK' : y < 28 ? (x > 76 ? 'DR' : x < 24 ? 'DL' : 'DC') : y < 40 ? (x > 78 ? 'WBR' : x < 22 ? 'WBL' : 'DM') : y < 58 ? (x > 74 ? 'MR' : x < 26 ? 'ML' : 'MC') : y < 74 ? (x > 72 ? 'AMR' : x < 28 ? 'AML' : 'AMC') : 'ST';
  /* takımın gerçek dizilişi (kullanıcı sahada oyuncuları sürüklediyse özel konumlar) */
  CM.slotlar = c => { const b = CM.DIZILIS[c.tac.f]; const y = c.tac.yer; if (!y) return b; return b.map((s, i) => y[i] ? [i === 0 ? 'GK' : CM.bolge(y[i][0], y[i][1]), y[i][0], y[i][1]] : s); };
  /* takım talimatlarının gol beklentisine etkisi: [kendi hücum çarpanı, rakibin hücum çarpanı] */
  CM.taktikCarpan = function (c, rakip) {
    const t = c.tac; let a = 1, d = 1;
    const tempo = t.tempo == null ? 1 : t.tempo, gen = t.gen == null ? 1 : t.gen;
    a *= [.95, 1, 1.05][tempo]; d *= [.96, 1, 1.05][tempo];
    a *= [.97, 1, 1.03][gen]; d *= [.98, 1, 1.02][gen];
    if (t.ofs) { /* ofsayt taktiği: hızlı savunma ile işe yarar, rakip hızlıysa risklidir */
      const hz = k => { const xi = k.tac.xi.map(id => G.players[id]).filter(Boolean); return xi.reduce((s, p) => s + CM.at(p, 'hiz'), 0) / (xi.length || 1); };
      d *= CM.clamp(.95 + (hz(rakip) - hz(c)) * .012, .88, 1.08);
    }
    if (t.kon) { if (t.men <= 2) a *= 1.06; else a *= .98; }
    return [a, d];
  };

  let G = null; // oyun durumu
  CM.G = () => G;

  /* ---------------- yeni kariyer ---------------- */
  CM.yeniOyun = function (db, ad, kulupId) {
    G = {
      ver: 1, mgr: { ad, club: kulupId, gecmis: [] }, date: '2026-07-01', season: 2026, nid: 10000000,
      leagues: db.leagues.map(L => ({ id: L.id, n: L.n, cn: L.cn, lvl: L.lvl, str: L.str, clubs: L.clubs.slice(), fx: [], tab: {} })),
      clubs: {}, players: {}, free: [], news: [], offers: [], hist: [], speed: 2, ayar: {}
    };
    for (const c of db.clubs) G.clubs[c.id] = Object.assign({}, c, { tac: null, wb: 0, gelir: 0, gider: 0 });
    for (const p of db.players) G.players[p.id] = CM.yeniOyuncuDurum(Object.assign({}, p));
    for (const p of db.free) { const q = CM.yeniOyuncuDurum(Object.assign({}, p)); q.c = 0; G.players[q.id] = q; G.free.push(q.id); }
    CM.indeksle();
    for (const c of Object.values(G.clubs)) {
      c.wb = Math.round(CM.kadro(c.id).reduce((s, p) => s + p.w, 0) * 1.1 / 100) * 100;
      c.tac = { f: '4-4-2', men: 2, pres: 1, pas: 1, xi: [], subs: [] };
      CM.otoKadro(c.id);
    }
    for (const L of G.leagues) CM.fiksturOlustur(L, G.season);
    const cl = G.clubs[kulupId], L = CM.lig(cl.lg);
    CM.haber('Yönetimden hoş geldiniz', ['{0}, {1} teknik direktörlüğüne hoş geldiniz.\n\nYönetim kurulu bu sezon sizden {2} bekliyor. Transfer bütçeniz {3}, haftalık maaş bütçeniz {4}.\n\n{5} ({6}) {7} tarihinde başlıyor.', ad, cl.n, { t: CM.beklenti(cl) }, CM.para(cl.tb), CM.para(cl.wb), L.n, { u: L.cn }, { d: L.fx[0] ? L.fx[0].d : G.date }], 'yon');
    CM.haber('Transfer dönemi açık', 'Yaz transfer dönemi 1 Eylül\'e kadar açık. Oyuncu aramak için Transferler ekranını kullanın.', 'trf');
    return G;
  };
  CM.yukle = function (state) { G = state; CM.indeksle(); };

  CM.yeniOyuncuDurum = function (p) {
    p.fit = 100; p.mor = 70; p.inj = 0; p.sus = 0; p.yc = 0; p.tl = 0; // transfer listesi
    p.ss = { a: 0, g: 0, as: 0, r: 0, mom: 0 };
    return p;
  };

  /* hızlı erişim indeksleri (kayda girmez) */
  let SQ = {}, LG = {}, AK = {};
  CM.indeksle = function () {
    SQ = {}; LG = {}; AK = {};
    for (const L of G.leagues) LG[L.id] = L;
    for (const p of Object.values(G.players)) if (p.c) { if (p.ak) (AK[p.c] = AK[p.c] || []).push(p); else (SQ[p.c] = SQ[p.c] || []).push(p); }
  };
  CM.kadro = cid => SQ[cid] || [];
  /* altyapı: grup 'U19' | 'U16' (boşsa hepsi) */
  CM.akademi = (cid, grup) => (AK[cid] || []).filter(p => !grup || p.ak === grup);
  CM.lig = id => LG[id];
  CM.kulup = id => G.clubs[id];
  CM.oyuncu = id => G.players[id];
  CM.benim = () => G.clubs[G.mgr.club];

  CM.haber = function (t, b, k, x) { G.news.unshift({ id: G.nid++, d: G.date, t, b, k: k || 'gen', r: 0, x: x || null }); if (G.news.length > 300) G.news.length = 300; };

  CM.beklenti = function (cl) {
    const L = CM.lig(cl.lg); const sira = L.clubs.map(id => G.clubs[id]).sort((a, b) => b.rep - a.rep).findIndex(c => c.id === cl.id) + 1, n = L.clubs.length;
    cl.hedef = sira;
    if (sira === 1) return 'şampiyonluk';
    if (sira <= 3) return 'şampiyonluk yarışında olmanızı';
    if (sira <= Math.ceil(n * .35)) return 'üst sıralarda bitirmenizi';
    if (sira <= Math.ceil(n * .7)) return 'ligin ortalarında rahat bir sezon';
    return 'ligde kalmanızı';
  };

  /* ---------------- kadro seçimi ---------------- */
  CM.uygun = p => p.inj <= 0 && p.sus <= 0;
  CM.otoKadro = function (cid, keepFormation) {
    const c = G.clubs[cid]; const sq = CM.kadro(cid).filter(CM.uygun);
    if (!keepFormation && cid !== G.mgr.club) {
      /* yapay zekâ: kadroya en uygun dizilişi seç */
      let best = '4-4-2', bv = -1;
      for (const f of ['4-4-2', '4-3-3', '4-2-3-1', '3-5-2', '4-1-4-1']) { const v = CM.dizilisGuc(sq, f); if (v > bv) { bv = v; best = f; } }
      c.tac.f = best;
    }
    const slots = CM.slotlar(c); const used = new Set(); const xi = new Array(11);
    /* önce kaleci, sonra en zor doldurulan mevkiler */
    const order = slots.map((s, i) => i).sort((a, b) => (slots[a][0] === 'GK' ? -1 : 0) - (slots[b][0] === 'GK' ? -1 : 0));
    for (const i of order) {
      let bp = null, bv = -1;
      for (const p of sq) { if (used.has(p.id)) continue; const v = CM.posRating(p, slots[i][0]) * (.75 + .25 * p.fit / 100); if (v > bv) { bv = v; bp = p; } }
      if (bp) { xi[i] = bp.id; used.add(bp.id); }
    }
    c.tac.xi = xi;
    c.tac.subs = sq.filter(p => !used.has(p.id)).sort((a, b) => b.ca - a.ca).slice(0, 7).map(p => p.id);
    /* yedeklerde kaleci olsun */
    if (!c.tac.subs.some(id => G.players[id].po[0] === 'GK')) { const gk = sq.find(p => !used.has(p.id) && p.po[0] === 'GK'); if (gk) { c.tac.subs.pop(); c.tac.subs.push(gk.id); } }
  };
  CM.dizilisGuc = function (sq, f) {
    const used = new Set(); let tot = 0;
    for (const s of CM.DIZILIS[f]) { let bv = 0, bp = null; for (const p of sq) { if (used.has(p.id)) continue; const v = CM.posRating(p, s[0]); if (v > bv) { bv = v; bp = p; } } if (bp) used.add(bp.id); tot += bv; }
    return tot;
  };
  /* oynayamayanları değiştir (sakat/cezalı) */
  CM.kadroKontrol = function (cid) {
    const c = G.clubs[cid];
    const bad = c.tac.xi.some(id => !id || !G.players[id] || G.players[id].c !== cid || !CM.uygun(G.players[id]));
    if (bad || c.tac.xi.length !== 11) {
      if (cid === G.mgr.club) {
        /* kullanıcı: yalnızca eksik yerleri doldur */
        const slots = CM.slotlar(c); const used = new Set(c.tac.xi.filter(id => id && G.players[id] && G.players[id].c === cid && CM.uygun(G.players[id])));
        const sq = CM.kadro(cid).filter(CM.uygun);
        for (let i = 0; i < 11; i++) {
          const id = c.tac.xi[i];
          if (id && used.has(id)) continue;
          let bp = null, bv = -1; for (const p of sq) { if (used.has(p.id)) continue; const v = CM.posRating(p, slots[i][0]); if (v > bv) { bv = v; bp = p; } }
          c.tac.xi[i] = bp ? bp.id : null; if (bp) used.add(bp.id);
        }
        c.tac.subs = c.tac.subs.filter(id => G.players[id] && G.players[id].c === cid && CM.uygun(G.players[id]) && !used.has(id));
        for (const p of sq.sort((a, b) => b.ca - a.ca)) { if (c.tac.subs.length >= 7) break; if (!used.has(p.id) && !c.tac.subs.includes(p.id)) c.tac.subs.push(p.id); }
      } else CM.otoKadro(cid, true);
    }
  };

  /* takım gücü: hücum / orta saha / savunma / kaleci (0-100) */
  CM.takimGuc = function (cid, xiOverride) {
    const c = G.clubs[cid]; const slots = CM.slotlar(c); const xi = xiOverride || c.tac.xi;
    const ok = c.tac.ok || [], tal = c.tac.tal || [];
    const sum = [0, 0, 0], w = [0, 0, 0]; let gk = 30;
    for (let i = 0; i < 11; i++) {
      const p = G.players[xi[i]]; const pos = slots[i][0];
      let r = p ? CM.posRating(p, pos) * (.7 + .3 * p.fit / 100) * (.94 + .12 * p.mor / 100) : 15;
      if (pos === 'GK') { gk = r; continue; }
      let h = CM.HAT[pos];
      const o = ok[i];
      if (o) { /* koşu oku: oyuncunun katkısı gittiği bölgeye kayar, biraz da yorar */
        const h2 = CM.HAT[CM.bolge(CM.clamp(slots[i][1] + o[0], 0, 100), CM.clamp(slots[i][2] + o[1], 12, 100))];
        h = h.map((v, k) => v * .6 + h2[k] * .4); r *= .985;
      }
      const tl = tal[i];
      const m = [1, 1, 1];
      if (tl) {
        if (tl.sert != null) m[2] *= [.97, 1, 1.03][tl.sert];
        if (tl.mrk) m[2] *= 1.02, m[1] *= .99;
        if (tl.dri != null && p) { const k = (CM.at(p, 'dri') - 11) * .004; m[0] *= 1 + (tl.dri - 1) * k; }
        if (tl.pas != null && p) { const k = (CM.at(p, 'pas') - 11) * .003; m[1] *= 1 + (tl.pas === 0 ? k : tl.pas === 2 ? -k / 2 : 0); }
      }
      for (let k = 0; k < 3; k++) { sum[k] += r * h[k] * m[k]; w[k] += h[k]; }
    }
    return { att: sum[0] / (w[0] || 1), mid: sum[1] / (w[1] || 1), def: sum[2] / (w[2] || 1), gk };
  };

  /* ---------------- fikstür ---------------- */
  CM.MAC_GUNLERI = function (season, n) {
    /* Cumartesileri; tur sayısı fazlaysa Çarşamba da */
    const sat = []; let d = `${season}-08-08`;
    while (d <= `${season + 1}-05-23`) { if (!(d >= `${season}-12-27` && d <= `${season + 1}-01-03`)) sat.push(d); d = CM.gunEkle(d, 7); }
    if (n <= sat.length) {
      /* turları sezona yay */
      const out = []; for (let i = 0; i < n; i++) out.push(sat[Math.floor(i * sat.length / n)]); return out;
    }
    const all = sat.slice(); for (const s of sat) all.push(CM.gunEkle(s, 4)); all.sort();
    const out = []; for (let i = 0; i < n; i++) out.push(all[Math.floor(i * all.length / n)]); return out;
  };
  CM.fiksturOlustur = function (L, season) {
    const ids = L.clubs.slice().sort(() => Math.random() - .5);
    if (ids.length % 2) ids.push(0);
    const n = ids.length, half = [];
    const arr = ids.slice();
    for (let r = 0; r < n - 1; r++) {
      const rnd = [];
      for (let i = 0; i < n / 2; i++) { const a = arr[i], b = arr[n - 1 - i]; if (a && b) rnd.push(r % 2 ? [a, b] : [b, a]); }
      half.push(rnd);
      arr.splice(1, 0, arr.pop());
    }
    const rounds = L.clubs.length > 24 ? half : half.concat(half.map(r => r.map(([a, b]) => [b, a])));
    const days = CM.MAC_GUNLERI(season, rounds.length);
    L.fx = []; rounds.forEach((r, i) => r.forEach(([h, a]) => L.fx.push({ d: days[i], h, a, hg: -1, ag: -1, r: i + 1 })));
    L.tab = {}; for (const id of L.clubs) L.tab[id] = { o: 0, g: 0, b: 0, m: 0, ag: 0, yg: 0, p: 0, form: '' };
  };
  CM.puanDurumu = function (L) {
    return L.clubs.map(id => Object.assign({ id }, L.tab[id])).sort((a, b) => b.p - a.p || (b.ag - b.yg) - (a.ag - a.yg) || b.ag - a.ag || G.clubs[a.id].n.localeCompare(G.clubs[b.id].n));
  };

  /* ---------------- hızlı maç (izlenmeyen maçlar) ---------------- */
  function poisson(l) { let L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
  CM.beklenenGol = function (h, a, ch, ca) {
    const mh = CM.ZIH_CARPAN(ch.tac.men).slice(), ma = CM.ZIH_CARPAN(ca.tac.men).slice();
    const th = CM.taktikCarpan(ch, ca), ta = CM.taktikCarpan(ca, ch); mh[0] *= th[0]; mh[1] *= th[1]; ma[0] *= ta[0]; ma[1] *= ta[1];
    /* güç farkı üstel etki: 10 puan fark ≈ 1.8 kat gol beklentisi */
    const dA = (h.def * .75 + h.gk * .25), dB = (a.def * .75 + a.gk * .25);
    const lh = 1.3 * Math.exp((h.att - dB) * .04 + (h.mid - a.mid) * .02) * mh[0] * ma[1];
    const la = 1.04 * Math.exp((a.att - dA) * .04 + (a.mid - h.mid) * .02) * ma[0] * mh[1];
    return [CM.clamp(lh, .15, 5), CM.clamp(la, .12, 5)];
  };
  CM.ZIH_CARPAN = men => [[.72, .74], [.86, .87], [1, 1], [1.14, 1.15], [1.28, 1.33]][men];

  CM.hizliMac = function (f) {
    const ch = G.clubs[f.h], ca = G.clubs[f.a];
    CM.kadroKontrol(f.h); CM.kadroKontrol(f.a);
    const h = CM.takimGuc(f.h), a = CM.takimGuc(f.a);
    const [lh, la] = CM.beklenenGol(h, a, ch, ca);
    const hg = poisson(lh), ag = poisson(la);
    const ev = { gol: [], kart: [], sak: [], puan: {} };
    golcuSec(ch, hg, ev, f.h); golcuSec(ca, ag, ev, f.a);
    /* puanlar ve kartlar */
    for (const [cid, gf, gc] of [[f.h, hg, ag], [f.a, ag, hg]]) {
      for (const id of G.clubs[cid].tac.xi) {
        if (!id) continue; const p = G.players[id];
        let r = 6.4 + (gf - gc) * .25 + (Math.random() - .5) * 1.4;
        ev.puan[id] = r;
        if (Math.random() < .11) ev.kart.push([id, Math.random() < .04 ? 2 : 1]);
        if (Math.random() < .012) ev.sak.push([id, CM.ri(3, 40)]);
      }
    }
    for (const g of ev.gol) { ev.puan[g[0]] = (ev.puan[g[0]] || 6.5) + 1; if (g[1]) ev.puan[g[1]] = (ev.puan[g[1]] || 6.5) + .5; }
    return { hg, ag, ev };
  };
  function golcuSec(c, n, ev, cid) {
    const slots = CM.slotlar(c);
    for (let k = 0; k < n; k++) {
      let tot = 0; const w = [];
      for (let i = 0; i < 11; i++) { const p = G.players[c.tac.xi[i]]; if (!p) { w.push(0); continue; } const x = CM.HAT[slots[i][0]][0] * (CM.at(p, 'bit') + 4) ** 1.5 + .2; w.push(x); tot += x; }
      let r = Math.random() * tot, i = 0; while (i < 10 && (r -= w[i]) > 0) i++;
      let as = null; if (Math.random() < .7) { const j = CM.ri(1, 10); if (j !== i && c.tac.xi[j]) as = c.tac.xi[j]; }
      ev.gol.push([c.tac.xi[i], as, cid, CM.ri(1, 90)]);
    }
  }

  /* maç sonucunu işle (hem hızlı hem canlı maçlar) */
  CM.sonucIsle = function (L, f, res) {
    f.hg = res.hg; f.ag = res.ag;
    if (res.ev.gol) f.gl = res.ev.gol.map(g => [g[0], g[2], g[3]]).sort((a, b) => a[2] - b[2]);
    const th = L.tab[f.h], ta = L.tab[f.a];
    th.o++; ta.o++; th.ag += f.hg; th.yg += f.ag; ta.ag += f.ag; ta.yg += f.hg;
    if (f.hg > f.ag) { th.g++; ta.m++; th.p += 3; th.form = (th.form + 'G').slice(-5); ta.form = (ta.form + 'M').slice(-5); }
    else if (f.hg < f.ag) { ta.g++; th.m++; ta.p += 3; th.form = (th.form + 'M').slice(-5); ta.form = (ta.form + 'G').slice(-5); }
    else { th.b++; ta.b++; th.p++; ta.p++; th.form = (th.form + 'B').slice(-5); ta.form = (ta.form + 'B').slice(-5); }
    const ev = res.ev;
    const oynayan = ev.oynayan || [...G.clubs[f.h].tac.xi, ...G.clubs[f.a].tac.xi];
    for (const id of oynayan) {
      const p = G.players[id]; if (!p) continue;
      p.ss.a++; const r = CM.clamp(ev.puan[id] || 6.5, 3, 10); p.ss.r += r;
      p.fit = Math.max(40, p.fit - CM.ri(10, 20) * (1.15 - CM.at(p, 'day') / 40));
      p.mor = CM.clamp(p.mor + (r - 6.6) * 4, 10, 100);
    }
    for (const g of ev.gol) { const p = G.players[g[0]]; if (p) p.ss.g++; const q = G.players[g[1]]; if (q) q.ss.as++; }
    for (const [id, t] of ev.kart) { const p = G.players[id]; if (!p) continue; if (t === 2) { p.sus = Math.max(p.sus, 1); } else { p.yc++; if (p.yc % 5 === 0) p.sus = 1; } }
    for (const [id, gun] of ev.sak) { const p = G.players[id]; if (p) { p.inj = Math.max(p.inj, gun); if (p.c === G.mgr.club) CM.haber(['{0} sakatlandı', p.n], ['{0} maçta sakatlandı ve yaklaşık {1} gün forma giyemeyecek.', p.n, gun], 'sak', { pid: p.id }); } }
    /* ceza düş: bu maçta cezalı olup oynamayanlar */
    for (const cid of [f.h, f.a]) for (const p of CM.kadro(cid)) if (p.sus > 0 && !oynayan.includes(p.id) && !ev.kart.some(k => k[0] === p.id)) p.sus--;
    /* gişe geliri */
    const hc = G.clubs[f.h]; const doluluk = CM.clamp(.45 + hc.rep / 20000 + (th.p / Math.max(1, th.o)) * .06, .3, 1);
    const gelir = Math.round(hc.cap * doluluk * (8 + hc.rep / 250));
    hc.bal += gelir; hc.gelir += gelir;
    f.seyirci = Math.round(hc.cap * doluluk);
  };

  /* ---------------- günü ilerlet ---------------- */
  CM.bugunMaclar = function () {
    const out = []; for (const L of G.leagues) for (const f of L.fx) if (f.d === G.date && f.hg < 0) out.push([L, f]); return out;
  };
  CM.benimMacim = function () {
    const me = G.mgr.club; for (const [L, f] of CM.bugunMaclar()) if (f.h === me || f.a === me) return [L, f]; return null;
  };
  CM.sonrakiMac = function (cid) {
    cid = cid || G.mgr.club; const L = CM.lig(G.clubs[cid].lg); return L.fx.filter(f => f.hg < 0 && (f.h === cid || f.a === cid)).sort((a, b) => a.d < b.d ? -1 : 1)[0];
  };
  /* bugünkü (kullanıcı dışı) maçları oyna, sonra güne geç */
  CM.gunuBitir = function () {
    for (const [L, f] of CM.bugunMaclar()) { if (f.hg >= 0) continue; const res = CM.hizliMac(f); CM.sonucIsle(L, f, res); }
    gunlukIsler();
    const prev = G.date; G.date = CM.gunEkle(G.date, 1);
    olaylar(prev, G.date);
  };

  function gunlukIsler() {
    for (const p of Object.values(G.players)) {
      if (p.inj > 0) p.inj--;
      if (p.fit < 100) p.fit = Math.min(100, p.fit + 4 + CM.at(p, 'day') / 5);
    }
    const me = CM.benim();
    /* yapay zekâ kadroları */
    if (new Date(G.date + 'T12:00:00Z').getUTCDay() === 5) for (const c of Object.values(G.clubs)) if (c.id !== G.mgr.club) CM.otoKadro(c.id, true);
    CM.transferGunu();
  }

  function olaylar(prev, d) {
    const day = d.slice(5);
    /* haftalık maaş ödemesi (Pazartesi) */
    if (new Date(d + 'T12:00:00Z').getUTCDay() === 1) {
      for (const c of Object.values(G.clubs)) { const w = CM.kadro(c.id).reduce((s, p) => s + p.w, 0); c.bal -= w; c.gider += w; }
    }
    if (day === '09-02') CM.haber('Transfer dönemi kapandı', 'Yaz transfer dönemi sona erdi. Ara transfer dönemi 1 Ocak\'ta açılacak.', 'trf');
    if (day === '01-01') CM.haber('Ara transfer dönemi açıldı', 'Ara transfer dönemi 1 Şubat\'a kadar açık.', 'trf');
    if (day === '02-02') CM.haber('Ara transfer dönemi kapandı', 'Transfer dönemi kapandı. Yeni transferler yaz döneminde yapılabilir.', 'trf');
    if (day.endsWith('-01')) akademiAylik();
    if (day === '03-15') CM.akademiAlim(G.clubs[G.mgr.club]);
    /* teklif cevapları */
    CM.teklifleriIsle();
    /* sezon sonu */
    if (day === '06-01') CM.sezonSonu();
  }

  CM.transferAcik = function (d) { d = (d || G.date).slice(5); return (d >= '06-10' && d <= '09-01') || (d >= '01-01' && d <= '02-01'); };

  /* ---------------- transfer değeri / maaş talebi ---------------- */
  CM.deger = function (p) {
    const age = CM.yas(p.b, G.date);
    let v = Math.pow(Math.max(p.ca, 30) / 100, 6.2) * 9e6;
    if (age < 24) v *= 1 + (24 - age) * .12 * (p.pa - p.ca) / 30;
    if (age > 29) v *= Math.max(.15, 1 - (age - 29) * .14);
    const L = p.c ? CM.lig(G.clubs[p.c].lg) : null; if (L) v *= .6 + .4 * L.str;
    if (p.v > 0) v = v * .35 + p.v * .65;
    const kalan = p.ce ? CM.gunFark(G.date, p.ce) / 365 : 1;
    if (kalan < 1) v *= .55 + .45 * Math.max(0, kalan);
    return Math.max(10000, Math.round(v / 25000) * 25000);
  };
  CM.maasTalebi = function (p, club) {
    const base = Math.max(p.w * 1.1, (300 + Math.pow(CM.deger(p), .85) * .035) * .55);
    if (club && p.c === club.id) return Math.round(base * 1.02 / 50) * 50;   /* yenileme */
    const repF = club ? CM.clamp(1.1 - (club.rep - (p.c ? G.clubs[p.c].rep : 4000)) / 12000, .85, 1.4) : 1;
    return Math.round(base * repF * 1.05 / 50) * 50;
  };

  /* kullanıcı teklifi: {id, pid, from, to, fee, d(cevap günü), durum} */
  CM.teklifVer = function (pid, fee) {
    const p = G.players[pid];
    if (!CM.transferAcik()) return 'Transfer dönemi kapalı.';
    if (fee > CM.benim().tb) return 'Transfer bütçeniz yetersiz.';
    if (G.offers.some(o => o.pid === pid && o.to === G.mgr.club && o.durum === 'bekle')) return 'Bu oyuncu için zaten bekleyen bir teklifiniz var.';
    G.offers.push({ id: G.nid++, pid, from: p.c, to: G.mgr.club, fee, d: CM.gunEkle(G.date, CM.ri(1, 3)), durum: 'bekle' });
    return null;
  };
  CM.teklifleriIsle = function () {
    for (const o of G.offers) {
      if (o.durum !== 'bekle' || o.d > G.date) continue;
      const p = G.players[o.pid];
      if (!p || p.c !== o.from) { o.durum = 'iptal'; continue; }
      if (o.to === G.mgr.club) {
        if (!o.from) { o.durum = 'kabul'; continue; }
        const sat = G.clubs[o.from]; const val = CM.deger(p);
        const onem = CM.kadro(o.from).sort((a, b) => b.ca - a.ca).findIndex(q => q.id === p.id);
        let istenen = val * (onem < 3 ? 1.6 : onem < 8 ? 1.3 : 1.05) * (p.tl ? .85 : 1);
        if (G.clubs[o.to].rep < sat.rep - 2500) istenen *= 1.15;
        if (o.fee >= istenen) {
          o.durum = 'kabul';
          CM.haber(['{0} teklifinizi kabul etti', sat.n], ['{0}, {1} için yaptığınız {2} teklifi kabul etti. Oyuncuyla sözleşme görüşmesi yapmak için oyuncu profilini açın.', sat.n, p.n, CM.para(o.fee)], 'trf', { pid: p.id, oid: o.id });
        } else {
          o.durum = 'red'; o.karsi = Math.round(istenen / 50000) * 50000;
          CM.haber(['{0} teklifinizi reddetti', sat.n], ['{0}, {1} için yaptığınız {2} teklifi yetersiz buldu. Kulübün beklentisi yaklaşık {3}.', sat.n, p.n, CM.para(o.fee), CM.para(o.karsi)], 'trf', { pid: p.id });
        }
      } else if (o.from === G.mgr.club && o.durum === 'bekle') {
        /* yapay zekâ teklifi, kullanıcı 5 gün içinde cevaplamazsa düşer */
        if (CM.gunFark(o.d, G.date) > 5) o.durum = 'iptal';
      }
    }
    G.offers = G.offers.filter(o => o.durum === 'bekle' || o.durum === 'kabul' || CM.gunFark(o.d, G.date) < 20);
  };
  /* sözleşme görüşmesi: kabul edilirse transfer tamamlanır */
  CM.sozlesmeTeklif = function (pid, maas, yil, oid) {
    const p = G.players[pid], me = CM.benim(); const talep = CM.maasTalebi(p, me);
    const toplamMaas = CM.kadro(me.id).reduce((s, q) => s + q.w, 0);
    if (toplamMaas + maas > me.wb * 1.0 && p.c !== me.id) return { ok: false, m: ['Maaş bütçesini aşıyorsunuz (haftalık bütçe {0}, mevcut {1}).', CM.para(me.wb), CM.para(toplamMaas)] };
    if (maas < talep * .93) return { ok: false, m: ['{0} bu teklifi düşük buldu. Haftalık yaklaşık {1} istiyor.', p.n, CM.para(talep)] };
    if (CM.lig(me.lg).lvl > 2 && p.ca > 150 && Math.random() < .5) return { ok: false, m: ['{0} kulübünüzün seviyesinde oynamak istemiyor.', p.n] };
    const o = oid ? G.offers.find(x => x.id === oid) : null;
    if (p.c === me.id) { p.w = maas; p.ce = `${G.season + yil}-06-30`; return { ok: true, m: ['{0} yeni sözleşmeyi imzaladı.', p.n] }; }
    const fee = o ? o.fee : 0;
    if (fee > me.tb) return { ok: false, m: 'Transfer bütçeniz yetersiz.' };
    CM.transferEt(p, me.id, fee, maas, yil);
    if (o) o.durum = 'tamam';
    CM.haber(['{0} artık {1} oyuncusu!', p.n, me.n], fee ? ['{0}, {1} bonservisle {2} yıllık sözleşme imzaladı. Haftalık maaşı {3}.', p.n, CM.para(fee), yil, CM.para(maas)] : ['{0}, serbest oyuncu olarak {1} yıllık sözleşme imzaladı. Haftalık maaşı {2}.', p.n, yil, CM.para(maas)], 'trf', { pid });
    return { ok: true, m: ['{0} kulübünüze katıldı!', p.n] };
  };
  CM.transferEt = function (p, to, fee, maas, yil) {
    const from = p.c;
    if (from) { const fc = G.clubs[from]; fc.bal += fee; fc.tb += Math.round(fee * .5); if (p.pay && p.payK && G.clubs[p.payK] && p.payK !== to && fee > 0) { const pp = Math.round(fee * p.pay / 100); fc.bal -= pp; fc.tb -= Math.round(pp * .5); G.clubs[p.payK].bal += pp; if (from === G.mgr.club) CM.haber(['Sonraki satış payı ödendi', p.n], ['{0} satışından {1} kulübüne %{2} pay olarak {3} ödendi.', p.n, G.clubs[p.payK].n, p.pay, CM.para(pp)], 'trf'); } fc.tac.xi = fc.tac.xi.map(x => x === p.id ? null : x); fc.tac.subs = fc.tac.subs.filter(x => x !== p.id); }
    else G.free = G.free.filter(x => x !== p.id);
    const tc = G.clubs[to]; tc.bal -= fee; tc.tb -= fee;
    delete p.ak; delete p.bosS; p.c = to; p.w = maas; p.ce = `${G.season + yil}-06-30`; p.tl = 0; p.mor = Math.min(100, p.mor + 15); p.lo = 0; delete p.pay; delete p.payK;
    CM.indeksle();
    if (from && from !== G.mgr.club) CM.otoKadro(from, true);
    if (to !== G.mgr.club) CM.otoKadro(to, true);
    G.hist.push({ d: G.date, pid: p.id, n: p.n, from, to, fee });
  };
  CM.serbestBirak = function (pid) {
    const p = G.players[pid], me = CM.benim(); const kalanHafta = Math.max(0, CM.gunFark(G.date, p.ce || G.date) / 7);
    const tazminat = Math.round(p.w * kalanHafta * .5);
    me.bal -= tazminat; p.c = 0; G.free.push(p.id); me.tac.xi = me.tac.xi.map(x => x === pid ? null : x); me.tac.subs = me.tac.subs.filter(x => x !== pid);
    CM.indeksle(); return tazminat;
  };
  /* yapay zekâdan gelen teklifi cevapla */
  CM.teklifCevapla = function (oid, kabul) {
    const o = G.offers.find(x => x.id === oid); if (!o || o.durum !== 'bekle') return;
    const p = G.players[o.pid];
    if (kabul) { CM.transferEt(p, o.to, o.fee, Math.round(p.w * 1.2 / 50) * 50, CM.ri(2, 4)); o.durum = 'tamam'; CM.benim().tb += Math.round(o.fee * .5); CM.haber(['{0} satıldı', p.n], ['{0}, {1} karşılığında {2} kulübüne transfer oldu.', p.n, CM.para(o.fee), G.clubs[o.to].n], 'trf'); }
    else o.durum = 'red';
  };

  /* günlük yapay zekâ transferleri */
  CM.transferGunu = function () {
    if (!CM.transferAcik()) return;
    const me = G.mgr.club;
    /* kullanıcının oyuncularına teklif (haftada ~1) */
    if (Math.random() < .14) {
      const sq = CM.kadro(me).filter(p => p.ca > 60);
      if (sq.length > 14) {
        const p = Math.random() < .5 && sq.some(q => q.tl) ? CM.pick(sq.filter(q => q.tl)) : CM.pick(sq);
        const val = CM.deger(p); const alici = alicıBul(p, val);
        if (alici && !G.offers.some(o => o.pid === p.id && o.durum === 'bekle')) {
          const fee = Math.round(val * (.8 + Math.random() * .5) / 25000) * 25000;
          const o = { id: G.nid++, pid: p.id, from: me, to: alici.id, fee, d: G.date, durum: 'bekle' }; G.offers.push(o);
          CM.haber(['{1} için teklif: {0}', alici.n, p.n], ['{0}, {1} için {2} teklif etti. Teklifi Transferler > Teklifler ekranından kabul veya reddedebilirsiniz.', alici.n, p.n, CM.para(fee)], 'trf', { pid: p.id, oid: o.id });
        }
      }
    }
    /* yapay zekâ kulüpleri arası transferler (günde birkaç) */
    const n = CM.ri(0, 4);
    const clubs = Object.values(G.clubs);
    for (let k = 0; k < n; k++) {
      const buyer = CM.pick(clubs); if (buyer.id === me) continue;
      const L = CM.lig(buyer.lg); if (!L || L.lvl > 3) continue;
      const sq = CM.kadro(buyer.id); if (sq.length > 30) continue;
      /* en zayıf hat */
      const need = CM.pick(['GK', 'DC', 'DC', 'DR', 'DL', 'MC', 'MC', 'DM', 'AMR', 'AML', 'AMC', 'ST', 'ST']);
      const cur = Math.max(0, ...sq.filter(p => p.po.includes(need)).map(p => p.ca));
      const hedefCa = cur + CM.ri(3, 15);
      let cand = null;
      for (let t = 0; t < 60; t++) {
        const c2 = CM.pick(clubs); if (c2.id === buyer.id || c2.id === me || c2.rep > buyer.rep + 800) continue;
        const ps = CM.kadro(c2.id).filter(p => p.po.includes(need) && p.ca >= hedefCa - 6 && p.ca <= hedefCa + 10 && !p.gen);
        if (ps.length) { cand = CM.pick(ps); break; }
      }
      if (!cand) continue;
      const fee = CM.deger(cand) * (1 + Math.random() * .4);
      if (fee > buyer.tb) continue;
      const fromN = G.clubs[cand.c].n;
      CM.transferEt(cand, buyer.id, Math.round(fee / 25000) * 25000, Math.round(cand.w * 1.25 / 50) * 50, CM.ri(2, 5));
      if (cand.ca > 120 || buyer.lg === CM.benim().lg) CM.haber(['Transfer: {0} → {1}', cand.n, buyer.n], ['{0}, {1} kulübünden {2} karşılığında {3} kulübüne transfer oldu.', cand.n, fromN, CM.para(Math.round(fee / 25000) * 25000), buyer.n], 'dun');
    }
  };
  function alicıBul(p, val) {
    for (let t = 0; t < 40; t++) {
      const c = CM.pick(Object.values(G.clubs)); if (c.id === G.mgr.club) continue;
      if (c.tb > val && c.rep > G.clubs[p.c].rep - 1500) return c;
    }
    return null;
  }

  /* ---------------- sezon sonu ---------------- */
  CM.sezonSonu = function () {
    const me = CM.benim(); const s = G.season;
    /* şampiyonlar, kullanıcı sonucu */
    for (const L of G.leagues) {
      const t = CM.puanDurumu(L); L.son = t.map(r => r.id);
      if (L.lvl === 1) G.hist.push({ sezon: s, lig: L.id, sampiyon: t[0].id });
    }
    const myL = CM.lig(me.lg); const sira = myL.son.indexOf(me.id) + 1;
    G.mgr.gecmis.push({ sezon: `${s}/${String(s + 1).slice(2)}`, kulup: me.n, lig: myL.n, sira });
    const hedef = me.hedef || Math.ceil(myL.clubs.length / 2);
    const yorum = sira === 1 ? 'Şampiyonluk! Yönetim ve taraftarlar size hayran.' : sira <= hedef ? 'Yönetim sezondan memnun. Görevinize devam ediyorsunuz.' : sira <= hedef + 4 ? 'Yönetim beklentilerin biraz altında kalındığını düşünüyor ama size güveniyor.' : 'Yönetim sezondan hiç memnun değil. Gelecek sezon sonuç almanız gerekiyor.';
    const msg = ['{0} sezonunu {1} liginde {2}. sırada tamamladınız (hedef: {3}. sıra civarı).\n\n{4}', `${s}/${String(s + 1).slice(2)}`, myL.n, sira, hedef, { t: yorum }];
    CM.haber('Sezon değerlendirmesi', msg, 'yon');
    /* yayın ve ödül geliri */
    for (const L of G.leagues) L.son.forEach((id, i) => { const c = G.clubs[id]; const tv = Math.round(L.str * L.str * L.str * 9e7 * (1 - i / L.clubs.length * .5) / (L.lvl * L.lvl)); c.bal += tv; c.gelir += tv; });
    /* küme düşme / yükselme */
    const byC = {};
    for (const L of G.leagues) (byC[L.cn] = byC[L.cn] || []).push(L);
    const moves = [];
    for (const arr of Object.values(byC)) {
      arr.sort((a, b) => a.lvl - b.lvl);
      for (let i = 0; i < arr.length - 1; i++) {
        const up = arr[i], dn = arr[i + 1];
        if (dn.lvl !== up.lvl + 1 || arr.filter(x => x.lvl === up.lvl).length > 1 || arr.filter(x => x.lvl === dn.lvl).length > 1) continue;
        const k = up.clubs.length >= 18 ? 3 : 2;
        const relegated = up.son.slice(-k), promoted = dn.son.slice(0, k);
        moves.push([up, dn, relegated, promoted]);
      }
    }
    for (const [up, dn, rel, pro] of moves) {
      up.clubs = up.clubs.filter(id => !rel.includes(id)).concat(pro);
      dn.clubs = dn.clubs.filter(id => !pro.includes(id)).concat(rel);
      for (const id of pro) G.clubs[id].lg = up.id; for (const id of rel) G.clubs[id].lg = dn.id;
      if (rel.includes(me.id)) CM.haber('Küme düştünüz', ['{0} gelecek sezon {1} liginde mücadele edecek.', me.n, dn.n], 'yon');
      if (pro.includes(me.id)) CM.haber('Şampiyonluk ve yükselme!', ['{0} gelecek sezon {1} liginde oynayacak!', me.n, up.n], 'yon');
    }
    /* oyuncular: gelişim, yaşlanma, emeklilik, sözleşme */
    const now = `${s + 1}-07-01`;
    for (const p of Object.values(G.players)) {
      if (p.emekli || p.c < 0) { if (p.emekliS && p.emekliS <= s - 1 && !G.offers.some(o => o.pid === p.id)) delete G.players[p.id]; continue; }
      const age = CM.yas(p.b, now);
      const oynadi = p.ss.a;
      let d = 0;
      /* gençler potansiyele kalan mesafeye göre gelişir: yüksek potansiyelli bir 17 yaşındaki 21-22 yaşında yıldız olabilir */
      if (age <= 24) d = Math.min(p.pa - p.ca, Math.max(1, Math.round((p.pa - p.ca) * (age <= 21 ? .13 + Math.random() * .13 : .07 + Math.random() * .08)) + (oynadi > 15 ? 4 : oynadi > 5 ? 2 : 0)));
      else if (age <= 27) d = Math.min(p.pa - p.ca, CM.ri(0, 4));
      else if (age >= 31) d = -CM.ri(1, 4 + (age - 31) * 2);
      if (d) { p.ca = CM.clamp(p.ca + d, 20, 200); oznitelikGuncelle(p, d, age); }
      if (p.ss.a > 0 && p.c) (p.kar = p.kar || []).push([s, p.c, p.ss.a, p.ss.g, p.ss.as, Math.round(p.ss.r / p.ss.a * 100) / 100, p.ss.mom || 0]);
      p.yc = 0; p.sus = 0; p.ss = { a: 0, g: 0, as: 0, r: 0, mom: 0 };
      if (age >= 34 && Math.random() < (age - 33) * .22 || age >= 40) { if (p.c === me.id) CM.haber(['{0} futbolu bıraktı', p.n], ['{0} {1} yaşında futbolu bıraktığını açıkladı.', p.n, age], 'gen'); emekli(p); continue; }
      if (p.c === 0 && !p.ak) { p.bosS = (p.bosS || 0) + 1; if (p.bosS >= 3 || (age >= 32 && p.bosS >= 2)) { emekli(p); continue; } }
      if (p.ce && p.ce < now && p.c) {
        if (p.c === me.id) { CM.haber(['{0} kulüpten ayrıldı', p.n], ['Sözleşmesi sona eren {0} kulüpten ayrıldı.', p.n], 'trf'); p.c = 0; G.free.push(p.id); }
        else if (Math.random() < .75) p.ce = `${s + 1 + CM.ri(1, 3)}-06-30`;
        else { p.c = 0; G.free.push(p.id); }
      }
    }
    /* altyapı: kullanıcının U16 → U19 → A takım geçişleri; diğer kulüpler her yıl doğrudan A takıma genç alır */
    akademiSezonSonu(me, now);
    for (const c of Object.values(G.clubs)) if (c.id !== me.id) { const n = c.rep >= 6000 ? 3 : 2; for (let i = 0; i < n; i++) gencUret(c, s + 1); }
    serbestDoldur(me, s);
    /* sezonu yenile */
    G.season = s + 1;
    CM.indeksle();
    for (const c of Object.values(G.clubs)) {
      c.gelir = 0; c.gider = 0;
      const sq = CM.kadro(c.id); c.wb = Math.max(c.wb, Math.round(sq.reduce((t, p) => t + p.w, 0) * 1.08 / 100) * 100);
      c.tb = Math.max(c.tb, Math.round(Math.max(0, c.bal) * .3 / 1e5) * 1e5);
      c.tac.xi = c.tac.xi.filter(id => G.players[id] && G.players[id].c === c.id);
      if (c.id !== me.id) CM.otoKadro(c.id); else CM.kadroKontrol(c.id);
    }
    for (const L of G.leagues) CM.fiksturOlustur(L, G.season);
    CM.haber(['{0} sezonu', `${G.season}/${String(G.season + 1).slice(2)}`], ['Yeni sezon için hazırlıklar başladı. Yönetim bu sezon {0} bekliyor. Transfer bütçesi: {1}.', { t: CM.beklenti(me) }, CM.para(me.tb)], 'yon');
  };
  /* yapay zekâ kulüpleri eksik kadrolarını serbest oyuncularla tamamlar (kendi seviyelerine yakın oyuncular) */
  function serbestDoldur(me, s) {
    CM.indeksle();
    const free = G.free.map(id => G.players[id]).filter(p => p && p.c === 0 && !p.emekli && !p.ak).sort((a, b) => a.ca - b.ca);
    const alindi = new Set(); const HEDEF = 23;
    for (const c of Object.values(G.clubs).filter(c => c.id !== me.id).sort((a, b) => b.rep - a.rep)) {
      const sq = CM.kadro(c.id); let eksik = HEDEF - sq.length; if (eksik <= 0 || !free.length) continue;
      const ort = sq.length ? sq.reduce((t, p) => t + p.ca, 0) / sq.length : 70; const h = ort * .97;
      let lo = 0, hi = free.length; while (lo < hi) { const m = (lo + hi) >> 1; if (free[m].ca < h) lo = m + 1; else hi = m; }
      let j = Math.min(lo, free.length) - 1, i = lo;
      while (eksik > 0 && (j >= 0 || i < free.length)) {
        const p = j >= 0 ? free[j--] : free[i++];
        if (alindi.has(p.id) || CM.yas(p.b, G.date) >= 34) continue;
        alindi.add(p.id); p.c = c.id; p.ce = `${s + 1 + CM.ri(1, 2)}-06-30`; p.w = Math.max(300, Math.round(p.w * .85 / 50) * 50); p.tl = 0; delete p.bosS; eksik--;
      }
    }
    G.free = G.free.filter(id => !alindi.has(id));
  }
  function emekli(p) { p.emekliS = G.season; if (p.c > 0 && G.clubs[p.c]) { const c = G.clubs[p.c]; c.tac.xi = c.tac.xi.map(x => x === p.id ? null : x); c.tac.subs = c.tac.subs.filter(x => x !== p.id); } p.c = -1; p.emekli = 1; G.free = G.free.filter(x => x !== p.id); }
  function oznitelikGuncelle(p, d, age) {
    const k = CM.KEY[p.po[0]] || CM.KEY.MC;
    for (const a of CM.ATTR) {
      let ch = d / 9 * (k[a] ? 1.4 : .7) + (Math.random() - .5) * .8;
      if (age >= 30 && (a === 'hiz' || a === 'cev' || a === 'day')) ch -= .5;
      if (Math.abs(ch) >= .5) CM.setAt(p, a, CM.at(p, a) + Math.sign(ch) * Math.round(Math.abs(ch)));
    }
  }
  /* ---------------- ALTYAPI ---------------- */
  CM.AK_MALIYET = [0, 1.5e6, 4e6, 9e6, 20e6]; /* seviye n → n+1 */
  CM.akSeviye = c => c.akSev || (c.akSev = CM.clamp(Math.round(c.rep / 2000), 1, 4));
  /* genç oyuncu üret: yaş, kulübün altyapı seviyesi ve itibarı kaliteyi belirler; küçük bir olasılıkla "harika çocuk" */
  function gencOlustur(c, yas, ak) {
    const sq = CM.kadro(c.id); const ulkeli = sq.filter(p => p.na[0] === c.cn && p.n);
    const kaynak = ulkeli.length >= 3 ? ulkeli : sq.filter(p => p.n); const yil = +G.date.slice(0, 4) + (G.date.slice(5) >= '07-01' ? 0 : 0);
    const parca = () => CM.pick(kaynak).n.split(' ');
    const ad = kaynak.length ? parca()[0] : 'Genç', sp = kaynak.length ? parca() : ['Oyuncu']; const soyad = sp.length > 1 ? sp.slice(1).join(' ') : sp[0];
    const pos = CM.pick(['GK', 'DC', 'DC', 'DR', 'DL', 'DM', 'MC', 'MC', 'AMC', 'AMR', 'AML', 'ST', 'ST', 'MR', 'ML']);
    const sev = CM.akSeviye(c); const ort = sq.length ? sq.reduce((t, p) => t + p.ca, 0) / sq.length : 80;
    const ca = CM.clamp(Math.round(ort * (.32 + (yas - 15) * .07 + Math.random() * .14) + sev * 2), 15, 130);
    let pa = ca + 25 + Math.random() * 55 * (.45 + sev * .14) + c.rep / 10000 * 25;
    const harika = Math.random() < .001 + sev * .0015 + c.rep / 10000 * .008;
    if (harika) pa += 35 + Math.random() * 30;
    pa = CM.clamp(Math.round(pa), ca + 5, 200);
    const ay = String(CM.ri(1, 12)).padStart(2, '0'), gun = String(CM.ri(1, 28)).padStart(2, '0');
    const dogum = CM.gunEkle(G.date, -Math.round((yas + Math.random() * .95) * 365.25));
    const p = CM.yeniOyuncuDurum({
      id: G.nid++, n: ad + ' ' + soyad, b: dogum, na: [c.cn], po: [pos], f: Math.random() < .25 ? 'L' : 'R', h: CM.ri(165, 193), c: c.id, v: 0,
      ce: ak ? '' : `${G.season + 3}-06-30`, ca, pa, a: '', s: [0, 0, 0], w: ak ? 0 : 300, gen: 1, genc: 1
    });
    if (ak) { p.ak = ak; p.ca0 = ca; p.akT = G.date; }
    if (harika) p.harika = 1;
    const base = 2 + ca / 200 * 16; let a = ''; const k = CM.KEY[pos];
    for (const at of CM.ATTR) {
      const gka = ['ref', 'hav', 'bir', 'ell', 'deg'].includes(at);
      const v = gka ? (pos === 'GK' ? base + (k[at] || 0) : 1 + Math.random() * 3) : base + ((k[at] || 0) - 1.4) + (Math.random() - .5) * 4;
      a += String.fromCharCode(64 + CM.clamp(Math.round(v), 1, 20));
    }
    p.a = a; G.players[p.id] = p;
    return p;
  }
  /* yapay zekâ kulüpleri: doğrudan A takıma 17 yaşında genç */
  function gencUret(c, yil) { const sq = CM.kadro(c.id); if (!sq.length) return; const p = gencOlustur(c, 17, null); (SQ[c.id] = SQ[c.id] || []).push(p); }
  /* kullanıcı kulübü: ilk kurulum (eski kayıtlar için de) */
  CM.akademiKur = function (c) {
    if (G.akKur) return; G.akKur = 1; CM.akSeviye(c);
    for (let i = 0; i < 10; i++) gencOlustur(c, CM.ri(17, 18), 'U19');
    for (let i = 0; i < 9; i++) gencOlustur(c, CM.ri(15, 16), 'U16');
    CM.indeksle();
  };
  /* yıllık genç alımı (15 Mart) */
  CM.akademiAlim = function (c) {
    if (!c) return; const sev = CM.akSeviye(c); const n = 4 + sev + CM.ri(0, 2); const yeni = [];
    for (let i = 0; i < n; i++) yeni.push(gencOlustur(c, CM.ri(15, 16), 'U16'));
    CM.indeksle();
    const en = yeni.slice().sort((a, b) => b.pa - a.pa)[0];
    const yorum = en.harika ? 'Gözlemciler {0} için "yılların yeteneği" diyor. Gelecekte dünya yıldızı olabilir!' : en.pa >= 150 ? 'Gözlemciler en çok {0} adlı gençten umutlu: üst düzey bir oyuncu olabilir.' : 'Gözlemcilere göre en umut vadeden isim {0}.';
    CM.haber(['Altyapıya {0} yeni genç katıldı', n], ['Bu yılki altyapı seçmelerinde {0} genç oyuncu U16 takımına katıldı.\n\n{1}\n\nAltyapı ekranından gençleri inceleyebilirsiniz (Takımım > Kadro > U16).', n, [yorum, en.n]], 'gen', { pid: en.id });
    return yeni;
  };
  /* aylık gelişim: altyapı seviyesi hızlandırır */
  function akademiAylik() {
    const c = G.clubs[G.mgr.club]; if (!c) return; const sev = CM.akSeviye(c);
    for (const p of CM.akademi(c.id)) {
      if (p.ca >= p.pa) continue;
      const d = Math.min(p.pa - p.ca, (Math.random() < .55 ? 1 : 0) + (Math.random() < sev * .1 ? 1 : 0) + (p.harika && Math.random() < .5 ? 1 : 0));
      if (d > 0) { p.ca += d; oznitelikGuncelle(p, d * 2, 16); }
    }
  }
  /* sezon sonu geçişleri */
  function akademiSezonSonu(me, now) {
    const ilk = CM.kadro(me.id).map(p => p.ca).sort((a, b) => b - a); const esik = ilk[Math.min(ilk.length - 1, 21)] || 60;
    const gecen = [], yuk = [], ayr = [];
    for (const p of CM.akademi(me.id)) {
      const age = CM.yas(p.b, now);
      if (p.ak === 'U16' && age >= 17) { p.ak = 'U19'; gecen.push(p.n); }
      else if (p.ak === 'U19' && age >= 19) {
        if (p.ca >= esik * .9 || p.pa >= 140) { delete p.ak; p.w = Math.round((400 + p.ca * 12) / 50) * 50; p.ce = `${G.season + 4}-06-30`; yuk.push(p.n); }
        else { delete p.ak; p.c = 0; G.free.push(p.id); ayr.push(p.n); }
      }
    }
    CM.indeksle();
    if (gecen.length || yuk.length || ayr.length) CM.haber('Altyapı: sezon sonu raporu', ['U16\'dan U19\'a geçenler: {0}\n\n19 yaşına girip A takıma yükselenler: {1}\n\nA takım için yeterli görülmeyip ayrılanlar: {2}', gecen.join(', ') || '-', yuk.join(', ') || '-', ayr.join(', ') || '-'], 'gen');
  }
  /* oyuncu işlemleri */
  CM.akYukselt = function (p) { if (!p.ak) return; delete p.ak; p.w = Math.max(p.w, Math.round((400 + p.ca * 12) / 50) * 50); p.ce = `${G.season + 3}-06-30`; CM.indeksle(); };
  CM.akGonder = function (p) {
    const c = G.clubs[p.c]; if (c && c.tac) { c.tac.xi = c.tac.xi.map(x => x === p.id ? null : x); c.tac.subs = c.tac.subs.filter(x => x !== p.id); }
    p.ak = 'U19'; CM.indeksle(); if (c) CM.kadroKontrol(c.id);
  };
  CM.akBirak = function (p) { delete p.ak; p.c = 0; G.free.push(p.id); CM.indeksle(); };
  CM.akGelistir = function (c) {
    const sev = CM.akSeviye(c); if (sev >= 5) return 'Altyapı zaten en üst seviyede.';
    const m = CM.AK_MALIYET[sev]; if (c.bal < m) return 'Kasada yeterli para yok.';
    c.bal -= m; c.gider += m; c.akSev = sev + 1; return null;
  };

})();
