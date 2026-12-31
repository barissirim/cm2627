/* CM 26-27 — pazarlık: kulüple bonservis pazarlığı (alış/satış) ve oyuncuyla sözleşme pazarlığı (maaş, süre, imza parası, rol) */
'use strict';
(function () {
  const CM = window.CM; const G = () => CM.G();
  const yuv = (x, s = 25000) => Math.max(s, Math.round(x / s) * s);
  const rnd = (a, b) => a + Math.random() * (b - a);
  CM.ROLLER = ['Kilit oyuncu', 'İlk 11 oyuncusu', 'Rotasyon oyuncusu', 'Yedek', 'Geleceğin yıldızı'];
  const kayit = (o, k, m) => { (o.log = o.log || []).push({ k, m, d: G().date }); if (o.log.length > 40) o.log.shift(); };
  const kilitli = (tablo, pid) => { const g = G(); const k = g[tablo] && g[tablo][pid]; return k && k > g.date ? k : null; };
  const kilitle = (tablo, pid, gun) => { const g = G(); (g[tablo] = g[tablo] || {})[pid] = CM.gunEkle(g.date, gun); };

  /* ================= ALIŞ: kulüple bonservis pazarlığı ================= */
  function kulupMin(p, alici) {
    const g = G(); const sat = g.clubs[p.c]; const val = CM.deger(p);
    const onem = CM.kadro(p.c).slice().sort((a, b) => b.ca - a.ca).findIndex(q => q.id === p.id);
    let m = val * (onem < 3 ? 1.45 : onem < 8 ? 1.22 : 1.03) * (p.tl ? .85 : 1);
    if (alici.rep < sat.rep - 2500) m *= 1.1;            /* küçük kulübe satmak istemez */
    if (sat.lg === alici.lg) m *= 1.08;                  /* rakibe satmak istemez */
    if (sat.bal < 0) m *= .88;                           /* borçlu kulüp satmaya hevesli */
    return yuv(m * rnd(.92, 1.08));
  }
  CM.alisBaslat = function (pid) {
    const g = G(), p = g.players[pid], me = CM.benim();
    let o = g.offers.find(x => x.pid === pid && x.to === me.id && (x.durum === 'pazar' || x.durum === 'kabul' || x.durum === 'bekle'));
    if (o) { if (o.durum === 'bekle') { o.durum = 'pazar'; o.sabir = 4; o.min = kulupMin(p, me); } return { o }; }
    const k = kilitli('kilitK', pid); if (k) return { hata: ['{0} kulübü {1} tarihine kadar bu oyuncu için görüşmek istemiyor.', g.clubs[p.c].n, { d: k }] };
    o = { id: g.nid++, pid, from: p.c, to: me.id, fee: 0, d: g.date, durum: 'pazar', sabir: 4, min: kulupMin(p, me), pay: 0, log: [] };
    kayit(o, 'sis', ['{0} ile {1} için görüşmeler başladı.', g.clubs[p.c].n, p.n]);
    g.offers.push(o); return { o };
  };
  CM.alisTeklif = function (o, fee, pay) {
    const g = G(), p = g.players[o.pid], me = CM.benim(), sat = g.clubs[o.from];
    if (!CM.transferAcik()) return { hata: 'Transfer dönemi kapalı.' };
    if (!p || p.c !== o.from) { o.durum = 'iptal'; return { hata: 'Oyuncu artık bu kulüpte değil.' }; }
    if (fee > me.tb) return { hata: 'Transfer bütçeniz yetersiz.' };
    if (o.son && fee < o.son) return { hata: 'Yeni teklif öncekinden düşük olamaz.' };
    o.d = g.date; pay = pay | 0;
    kayit(o, 'biz', pay ? ['{0} bonservis + sonraki satıştan %{1} pay teklif ettiniz.', CM.para(fee), pay] : ['{0} bonservis teklif ettiniz.', CM.para(fee)]);
    o.son = fee;
    const etkin = fee * (1 + pay * .004);
    if (etkin >= o.min) {
      o.durum = 'kabul'; o.fee = fee; o.pay = pay; o.karsi = 0;
      kayit(o, 'onlar', ['{0}: Teklifinizi kabul ediyoruz. Artık oyuncuyla sözleşme görüşebilirsiniz.', sat.n]);
      CM.haber(['{0} teklifinizi kabul etti', sat.n], ['{0}, {1} için yaptığınız {2} teklifi kabul etti. Oyuncuyla sözleşme görüşmesi yapmak için oyuncu profilini açın.', sat.n, p.n, CM.para(fee)], 'trf', { pid: p.id, oid: o.id });
      return { sonuc: 'kabul' };
    }
    const oran = etkin / o.min;
    if (oran < .55) { o.sabir -= 2; kayit(o, 'onlar', [CM.pick(['{0}: Bu teklif ciddi değil.', '{0}: Oyuncumuzun değerini bilmiyorsunuz galiba.', '{0}: Böyle bir rakamı konuşmayız bile.']), sat.n]); }
    else {
      o.sabir -= 1;
      o.karsi = yuv(Math.max(o.min * (1 + .05 * Math.max(0, o.sabir)), fee * 1.05));
      kayit(o, 'onlar', [CM.pick(['{0}: {1} altına satmayız.', '{0}: Bizim beklentimiz {1}.', '{0}: Yaklaştınız ama {1} istiyoruz.']), sat.n, CM.para(o.karsi)]);
    }
    if (o.sabir <= 0) {
      o.durum = 'red'; o.karsi = 0; kilitle('kilitK', p.id, 21);
      kayit(o, 'onlar', ['{0}: Görüşmeleri sonlandırıyoruz. Bir süre bu oyuncu için teklif kabul etmeyeceğiz.', sat.n]);
      return { sonuc: 'bitti' };
    }
    return { sonuc: 'karsi' };
  };
  CM.alisVazgec = function (o) { if (o.durum === 'pazar' || o.durum === 'kabul') { o.durum = 'iptal'; kayit(o, 'sis', ['Görüşmelerden çekildiniz.']); } };

  /* ================= SATIŞ: yapay zekâ teklifine karşı teklif ================= */
  function satisHazirla(o) {
    const g = G(), p = g.players[o.pid], al = g.clubs[o.to];
    if (o.max == null) o.max = Math.max(o.fee, Math.min(al.tb, yuv(CM.deger(p) * rnd(1.08, 1.5))));
    if (o.sabir == null) o.sabir = 3;
    if (!o.log) { o.log = []; kayit(o, 'onlar', ['{0}: {1} için {2} teklif ediyoruz.', al.n, p.n, CM.para(o.fee)]); }
  }
  CM.satisHazirla = satisHazirla;
  CM.satisKarsi = function (o, fee) {
    const g = G(), p = g.players[o.pid], al = g.clubs[o.to]; satisHazirla(o);
    if (o.durum !== 'bekle') return { hata: 'Teklif artık geçerli değil.' };
    kayit(o, 'biz', ['{0} istediniz.', CM.para(fee)]); o.d = g.date;
    if (fee <= o.max) {
      o.fee = fee; kayit(o, 'onlar', ['{0}: Anlaştık! {1} ödüyoruz.', al.n, CM.para(fee)]);
      CM.teklifCevapla(o.id, true); return { sonuc: 'satildi' };
    }
    if (fee > o.max * 1.4) { o.sabir -= 2; kayit(o, 'onlar', [CM.pick(['{0}: Bu rakam gerçekçi değil.', '{0}: O parayı kimse ödemez.']), al.n]); }
    else {
      o.sabir -= 1;
      let yeni = yuv(o.fee + (o.max - o.fee) * rnd(.45, .8)); if (yeni <= o.fee) yeni = o.max;
      o.fee = yeni; kayit(o, 'onlar', [CM.pick(['{0}: Teklifimizi {1} olarak yükseltiyoruz.', '{0}: Son olarak {1} verebiliriz.', '{0}: {1}. Daha fazlası zor.']), al.n, CM.para(yeni)]);
    }
    if (o.sabir <= 0) { o.durum = 'iptal'; kayit(o, 'onlar', ['{0}: Teklifimizi geri çekiyoruz.', al.n]); return { sonuc: 'bitti' }; }
    return { sonuc: 'karsi' };
  };

  /* ================= SÖZLEŞME: oyuncuyla pazarlık ================= */
  function beklenenRol(p, me) {
    const sira = CM.kadro(me.id).filter(q => q.id !== p.id && q.ca > p.ca).length;
    const r = sira < 3 ? 0 : sira < 11 ? 1 : sira < 18 ? 2 : 3;
    return CM.yas(p.b, G().date) <= 21 && r >= 2 ? 4 : r;
  }
  const rolDeger = r => r === 4 ? 2 : r;
  const tercihYil = yas => yas <= 29 ? 4 : yas <= 32 ? 3 : 2;
  CM.sozBaslat = function (pid, oid) {
    const g = G(), p = g.players[pid], me = CM.benim(); g.soz = g.soz || {};
    const k = kilitli('kilitO', pid); if (k) return { hata: ['{0}, {1} tarihine kadar sizinle görüşmek istemiyor.', p.n, { d: k }] };
    let s = g.soz[pid];
    if (!s || s.oid !== (oid || 0)) {
      s = g.soz[pid] = { pid, oid: oid || 0, sabir: 4, r: rnd(.95, 1.08), log: [] };
      const yas = CM.yas(p.b, g.date);
      kayit(s, 'onlar', ['{0} (menajeri): Müvekkilim {1} rolünde, yaklaşık {2}/hafta ve {3} yıllık bir sözleşme bekliyor.', p.n, { t: CM.ROLLER[beklenenRol(p, me)] }, CM.para(CM.sozGerekli(p, { rol: beklenenRol(p, me), yil: tercihYil(yas), bonus: 0 }, s.r)), tercihYil(yas)]);
    }
    return { s, rol: beklenenRol(p, me), yil: tercihYil(CM.yas(p.b, g.date)) };
  };
  /* teklife göre oyuncunun razı olacağı en düşük haftalık maaş */
  CM.sozGerekli = function (p, tk, r) {
    const g = G(), me = CM.benim(); const yas = CM.yas(p.b, g.date);
    let m = CM.maasTalebi(p, me) * (r || 1);
    if (p.c === me.id) m = Math.max(m * .97, p.w * 1.03);   /* sözleşme yenileme: en az mevcut maaş + biraz */
    const fark = rolDeger(beklenenRol(p, me)) - rolDeger(tk.rol);   /* + : beklediğinden iyi rol */
    m *= fark > 0 ? Math.pow(.94, Math.min(fark, 2)) : Math.pow(1.12, -fark);
    const ty = tercihYil(yas);
    if (yas >= 31 && tk.yil > ty) m *= .97; else m *= 1 + .04 * Math.abs(tk.yil - ty);
    m -= (tk.bonus || 0) * .85 / (52 * tk.yil);
    return Math.max(250, Math.round(m / 50) * 50);
  };
  CM.sozTeklif = function (s, tk) {
    const g = G(), p = g.players[s.pid], me = CM.benim(); const o = s.oid ? g.offers.find(x => x.id === s.oid) : null;
    const toplamMaas = CM.kadro(me.id).reduce((t, q) => t + q.w, 0) - (p.c === me.id ? p.w : 0);
    if (toplamMaas + tk.maas > me.wb) return { hata: ['Maaş bütçesini aşıyorsunuz (haftalık bütçe {0}, mevcut {1}).', CM.para(me.wb), CM.para(toplamMaas)] };
    const fee = o ? o.fee : 0;
    if (fee + (tk.bonus || 0) > me.tb) return { hata: 'Transfer bütçeniz yetersiz.' };
    if (o && o.durum !== 'kabul') return { hata: 'Teklif artık geçerli değil.' };
    kayit(s, 'biz', ['{0}/hafta, {1} yıl, imza parası {2}, rol: {3}.', CM.para(tk.maas), tk.yil, CM.para(tk.bonus || 0), { t: CM.ROLLER[tk.rol] }]);
    const bitir = () => { delete g.soz[p.id]; };
    /* alt liglere gelmek istemeyen yıldızlar */
    if (p.c !== me.id && CM.lig(me.lg).lvl > 2 && p.ca > 150 && !s.lig) { s.lig = Math.random() < .5 ? 1 : 2; }
    if (s.lig === 1) { kayit(s, 'onlar', ['{0} kulübünüzün seviyesinde oynamak istemiyor.', p.n]); kilitle('kilitO', p.id, 60); if (o) o.durum = 'iptal'; s.bitti = 'cokme'; bitir(); return { sonuc: 'bitti' }; }
    const bekR = beklenenRol(p, me);
    if (rolDeger(bekR) <= 1 && rolDeger(tk.rol) - rolDeger(bekR) >= 2) {
      s.sabir -= 1; kayit(s, 'onlar', [CM.pick(['{0}: Yedek kalmak için gelmem. Bana takımda gerçek bir rol verin.', '{0}: Bu rolü kabul edemem, ben oynamak istiyorum.']), p.n]);
    } else {
      const gerek = CM.sozGerekli(p, tk, s.r);
      if (tk.maas >= gerek) {
        if (p.c === me.id) { p.w = tk.maas; p.ce = `${g.season + tk.yil}-06-30`; p.mor = Math.min(100, p.mor + 10); }
        else {
          CM.transferEt(p, me.id, fee, tk.maas, tk.yil);
          if (o) { o.durum = 'tamam'; if (o.pay) { p.pay = o.pay; p.payK = o.from; } }
          CM.haber(['{0} artık {1} oyuncusu!', p.n, me.n], fee ? ['{0}, {1} bonservisle {2} yıllık sözleşme imzaladı. Haftalık maaşı {3}.', p.n, CM.para(fee), tk.yil, CM.para(tk.maas)] : ['{0}, serbest oyuncu olarak {1} yıllık sözleşme imzaladı. Haftalık maaşı {2}.', p.n, tk.yil, CM.para(tk.maas)], 'trf', { pid: p.id });
        }
        if (tk.bonus) { me.tb -= tk.bonus; me.bal -= tk.bonus; }
        p.rol = tk.rol;
        kayit(s, 'onlar', [CM.pick(['{0}: Anlaştık! İmzayı atıyorum.', '{0}: Harika, sözleşmeyi imzalıyorum.', '{0}: Tamamdır, el sıkışalım.']), p.n]);
        s.bitti = 'kabul'; bitir(); return { sonuc: 'kabul', m: p.c === me.id && !fee ? ['{0} yeni sözleşmeyi imzaladı.', p.n] : ['{0} kulübünüze katıldı!', p.n] };
      }
      const oran = tk.maas / gerek;
      if (oran < .6) { s.sabir -= 2; kayit(s, 'onlar', [CM.pick(['{0} (menajeri): Bu teklif müvekkilime hakaret.', '{0} (menajeri): Bu rakamla masaya bile oturmayız.']), p.n]); }
      else {
        s.sabir -= 1;
        const ty = tercihYil(CM.yas(p.b, g.date));
        const istek = Math.round(CM.sozGerekli(p, Object.assign({}, tk, { yil: ty }), s.r) * (1 + .04 * Math.max(0, s.sabir)) / 50) * 50;
        s.karsi = { maas: Math.max(istek, Math.round(tk.maas * 1.03 / 50) * 50), yil: ty };
        kayit(s, 'onlar', [CM.pick(['{0}: Haftalık {1} ve {2} yıllık sözleşme istiyorum.', '{0} (menajeri): {1}/hafta, {2} yıl olursa imzalarız.', '{0}: Yaklaştık. {1} ve {2} yıl.']), p.n, CM.para(s.karsi.maas), s.karsi.yil]);
      }
    }
    if (s.sabir <= 0) {
      kayit(s, 'onlar', ['{0}: Anlaşamadık. Görüşmeleri bitiriyorum.', p.n]);
      kilitle('kilitO', p.id, 30); if (o) o.durum = 'iptal';
      CM.haber(['{0} ile anlaşma sağlanamadı', p.n], ['{0} ile sözleşme görüşmeleri sonuçsuz kaldı. Oyuncu bir süre sizinle görüşmek istemiyor.', p.n], 'trf', { pid: p.id });
      s.bitti = 'cokme'; bitir(); return { sonuc: 'bitti' };
    }
    return { sonuc: 'karsi' };
  };
})();
(function () { const CM = window.CM; CM.pzBeklenenRol = function (p) { const me = CM.benim(); const sira = CM.kadro(me.id).filter(q => q.id !== p.id && q.ca > p.ca).length; const r = sira < 3 ? 0 : sira < 11 ? 1 : sira < 18 ? 2 : 3; return CM.yas(p.b, CM.G().date) <= 21 && r >= 2 ? 4 : r; }; })();
