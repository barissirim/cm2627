/* CM 26-27 — canlı maç motoru: dakika dakika simülasyon + metin anlatım (TR/EN) */
'use strict';
(function () {
  const CM = window.CM;
  const G = () => CM.G();

  const TR = {
    atak: ['{p} topu sürüyor, rakip ceza sahasına yaklaşıyor.', '{p} sağ kanattan ilerliyor.', '{p} sol kanattan hızlı çıktı.', '{p} orta sahada topu çevirdi, hücum organize ediliyor.',
      '{p} ara pası denedi.', '{p} çalımla bir rakibini geçti!', '{t} baskıyı artırdı.', '{p} uzun topla kanada açtı.', '{p} verkaç yaptı, ceza sahasına giriyor!', '{p} ortayı yapıyor...',
      '{p} topu kaptı, {t} hızlı hücuma çıkıyor!', '{p} iki oyuncunun arasından sıyrıldı.', '{p} ceza sahası çizgisine kadar geldi.', '{p} geriye çıkardı, top yeniden {t} oyuncularında.', '{p} topla birlikte savunmanın arkasına sarkıyor!', 'Güzel bir kombinasyon, top {p} ile buluştu.'],
    sut: ['{p} şutunu çekti...', '{p} sert vuruyor...', '{p} plase vuruşu denedi...', '{p} voleyi bıraktı...', '{p} ilk dokunuşta vurdu...', '{p} sıkıştırdı, vuruşunu yaptı...', '{p} kaleciyle karşı karşıya...'],
    sutUzak: ['{p} ceza sahası dışından denedi...', '{p} uzaktan bir füze gönderdi...', '{p} 25 metreden şansını deniyor...'],
    sutKafa: ['{p} kafayı vurdu...', '{p} yükseldi ve kafayı vurdu...', '{p} arka direkte kafayla vurdu...'],
    gol: ['GOOOL! {p} topu ağlara gönderdi!', 'GOL! {p} kaleciyi avlıyor!', 'GOL! Müthiş bitiriş, {p}!', 'GOL! {p} boş kaleye yuvarladı!', 'GOOOL! {p} köşeye yerleştirdi!', 'GOL! {p} topu filelere gömdü!', 'GOL! {p} soğukkanlılıkla bitirdi!'],
    golUzak: ['GOOOL! {p} uzaktan inanılmaz bir gol attı!', 'GOL! {p} doksana gönderdi, kaleci çaresiz!'],
    golKafa: ['GOL! {p} kafayla ağlara gönderdi!', 'GOOOL! {p} müthiş bir kafa vuruşuyla golü buldu!'],
    golBaglam: { one: ['{t} öne geçiyor!', '{t} skoru lehine çevirdi!'], esit: ['Skor eşitlendi!', 'Ve eşitlik geliyor!'], fark: ['Fark {n} gole çıktı!', '{t} farkı açıyor, fark {n} gol!'], yaklas: ['{t} umutlandı, fark bire indi!', 'Maç yeniden başlıyor, fark artık bir!'], gec: ['Son dakikalarda çok kritik bir gol!'], erken: ['Maçın hemen başında gol!'] },
    asist: ['Pası veren {a}.', 'Asist: {a}.', 'Harika pas: {a}.'],
    kurt: ['{k} kurtardı!', 'Müthiş refleks, {k}!', '{k} topu kornere çeldi.', '{k} topu kucakladı.', '{k} son anda parmak uçlarıyla çıkardı!', '{k} yerinde, rahat kontrol etti.', 'Kurtarış! {k} gole izin vermiyor.'],
    aut: ['Top auta gitti.', 'Direğin yanından dışarı.', 'Üstten aut.', 'Çok kötü vurdu, top tribünlere.', 'Az farkla dışarı! Tribünler ellerini başına götürdü.', 'İsabet yok, top kale vuruşuna çıktı.'],
    durum: ['{m}. dakika geride kaldı, skor {s}.', 'Maçta {m} dakika oynandı, skor {s}.'],
    durumTop: ['{t} topa daha çok sahip, topla oynama yüzde {y}.', 'Oyunun kontrolü {t} oyuncularında.'],
    sakin: ['Oyun orta sahada sıkıştı.', '{t} topu kendi yarı sahasında çeviriyor.', 'Tribünlerden büyük bir uğultu yükseliyor.', 'Tempo biraz düştü.', '{t} sabırla pas yapıyor, boşluk arıyor.', '{p} taç atışını kullanıyor.', '{p} topu kaleciye geri verdi.', 'Taraftarlar takımlarını hiç durmadan destekliyor.'],
    baski: ['{t} skoru değiştirmek için tüm hatlarıyla yüklendi.', '{t} oyunu rakip yarı sahaya yıktı.'],
    yariOzet: 'İlk yarının istatistikleri: şut {0}-{1}, topla oynama yüzde {2}-{3}.',
    direk: ['Direkten döndü!', 'Top üst direğe çarptı!'],
    blok: ['Savunma bloke etti.', '{d} araya girdi ve topu uzaklaştırdı.', '{d} son anda müdahale etti.', '{d} kayarak topu kaptı.', '{d} topu taca gönderdi.', '{d} ayağını uzattı ve tehlikeyi önledi.'],
    faul: ['{d} faul yaptı.', 'Faul! {d} rakibini düşürdü.', 'Hakem düdüğü çaldı: {d} faul yaptı.'],
    sari: ['{d} sert girdi, sarı kart!', 'Sarı kart: {d}.'],
    kirmizi: ['KIRMIZI KART! {d} oyundan atıldı!', '{d} ikinci sarıdan kırmızı kart gördü!'],
    korner: ['{t} korner kazandı.'], kornerKul: ['{p} korneri kullanıyor...'],
    ofsayt: ['{p} ofsaytta kaldı.'], ofsTuzak: ['{t} ofsayt taktiği işledi, {p} ofsaytta!'],
    sakat: ['{p} yerde kaldı, sakatlık var gibi görünüyor.'],
    pen: ['PENALTI! {d} ceza sahasında {p} ile temas etti, hakem beyaz noktayı gösterdi!'], penKul: ['{p} topu beyaz noktaya koydu...'], penKac: ['{p} penaltıyı kaçırdı!', '{k} penaltıyı kurtardı!'],
    fk: ['Tehlikeli bölgede serbest vuruş. {p} topun başında...'],
    bas: 'Hakem maçı başlattı! {0} - {1}', yari: 'İlk yarı sona erdi. {0} {2} - {3} {1}', ikinci: 'İkinci yarı başladı!', son: 'Maç sona erdi! {0} {2} - {3} {1}', uzat: 'Dördüncü hakem {0} dakika uzatma gösterdi.',
    deg: 'Oyuncu değişikliği ({0}): {1} çıktı, {2} girdi.', zihn: '{0} oyun anlayışını değiştirdi: {1}.'
  };
  const EN = {
    atak: ['{p} drives forward towards the box.', '{p} advances down the right flank.', '{p} breaks quickly down the left.', '{p} switches play in midfield.',
      '{p} tries a through ball.', '{p} beats his man with a lovely dribble!', '{t} are turning up the pressure.', '{p} goes long to the wing.', '{p} plays a one-two and is into the box!', '{p} whips in a cross...',
      '{p} wins it back and {t} break quickly!', '{p} slips between two defenders.', '{p} works his way to the edge of the box.', '{p} runs in behind the defence!', 'Lovely combination play, and it finds {p}.'],
    sut: ['{p} shoots...', '{p} hits it hard...', '{p} tries to place it...', '{p} goes for the volley...', '{p} hits it first time...', '{p} is one on one with the keeper...'],
    sutUzak: ['{p} tries his luck from distance...', '{p} lets fly from 25 yards...'],
    sutKafa: ['{p} gets his head to it...', '{p} rises highest and heads it...'],
    gol: ['GOAL! {p} puts it in the back of the net!', 'GOAL! {p} beats the keeper!', 'GOAL! Superb finish from {p}!', 'GOAL! {p} rolls it into the empty net!', 'GOAL! {p} tucks it into the corner!', 'GOAL! Cool as you like from {p}!'],
    golUzak: ['GOAL! What a strike from {p}!', 'GOAL! {p} finds the top corner from range!'],
    golKafa: ['GOAL! {p} heads it in!', 'GOAL! A towering header from {p}!'],
    golBaglam: { one: ['{t} take the lead!', '{t} are in front!'], esit: ['All square!', 'They are level!'], fark: ['The lead is now {n}!', '{t} extend their lead to {n}!'], yaklas: ['{t} pull one back, game on!', 'Just one goal in it now!'], gec: ['A huge late goal!'], erken: ['An early goal!'] },
    asist: ['Assisted by {a}.', 'The pass came from {a}.', 'Great ball from {a}.'],
    kurt: ['Saved by {k}!', 'Brilliant reflexes from {k}!', '{k} tips it round the post.', '{k} gathers it safely.', '{k} gets a fingertip to it!', 'Great save, {k} denies him!'],
    aut: ['Wide of the target.', 'Just past the post.', 'Over the bar.', 'Terrible effort, into the stands.', 'Inches wide! The crowd held their breath.', 'Off target, goal kick.'],
    durum: ['{m} minutes gone, it is {s}.', 'We are {m} minutes in, the score is {s}.'],
    durumTop: ['{t} are seeing more of the ball, {y} percent possession.', '{t} are in control of this game.'],
    sakin: ['The game is stuck in midfield.', '{t} keep the ball in their own half.', 'A loud roar from the stands.', 'The tempo has dropped a little.', '{t} are patient, looking for an opening.', '{p} takes the throw-in.', '{p} plays it back to the keeper.', 'The fans are singing loudly.'],
    baski: ['{t} throw everything forward.', '{t} have pinned their opponents back.'],
    yariOzet: 'First half stats: shots {0}-{1}, possession {2}-{3} percent.',
    direk: ['It comes back off the post!', 'It crashes against the crossbar!'],
    blok: ['Blocked by the defence.', '{d} intercepts and clears.', '{d} makes a last-ditch challenge.'],
    faul: ['Foul by {d}.', 'The referee penalises {d} for that challenge.'],
    sari: ['Reckless from {d}, yellow card!', 'The referee books {d}.'],
    kirmizi: ['RED CARD! {d} is sent off!', 'Second yellow for {d}, he is off!'],
    korner: ['Corner to {t}.'], kornerKul: ['{p} swings in the corner...'],
    ofsayt: ['{p} is caught offside.'], ofsTuzak: ['{t} spring the offside trap, {p} is caught!'],
    sakat: ['{p} is down, looks like an injury.'],
    pen: ['PENALTY! {d} brings down {p} in the box!'], penKul: ['{p} places the ball on the spot...'], penKac: ['{p} misses the penalty!', '{k} saves the penalty!'],
    fk: ['Free kick in a dangerous position. {p} stands over it...'],
    bas: 'The referee gets the game under way! {0} - {1}', yari: 'Half time. {0} {2} - {3} {1}', ikinci: 'The second half is under way!', son: 'Full time! {0} {2} - {3} {1}', uzat: 'The fourth official shows {0} minutes of added time.',
    deg: 'Substitution ({0}): {1} off, {2} on.', zihn: '{0} change their approach: {1}.'
  };
  const f = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => o[k] != null ? o[k] : '');
  const fn = (s, ...a) => s.replace(/\{(\d)\}/g, (m, i) => a[i]);
  const tal = (c, k) => (c.tac.tal || [])[k] || {};

  CM.Mac = class {
    constructor(L, fx) {
      this.T = CM.ayar && CM.ayar.dil === 'en' ? EN : TR;
      this.L = L; this.fx = fx; this.dk = 0; this.ilk = true; this.bitti = false;
      this.c = [CM.kulup(fx.h), CM.kulup(fx.a)];
      CM.kadroKontrol(fx.h); CM.kadroKontrol(fx.a);
      this.skor = [0, 0]; this.sut = [0, 0]; this.isabet = [0, 0]; this.top = [0, 0]; this.korner = [0, 0]; this.faul = [0, 0]; this.ofs = [0, 0]; this.kartS = [0, 0];
      this.log = []; this.ev = { gol: [], kart: [], sak: [], puan: {}, ps: {}, oyn: [new Set(this.c[0].tac.xi), new Set(this.c[1].tac.xi)] };
      for (const s of this.ev.oyn) for (const id of s) this.ev.puan[id] = 6.3;
      this.sari = {}; this.atilan = new Set(); this.degisim = [0, 0];
      this.yaz(fn(this.T.bas, this.c[0].n, this.c[1].n), 'bas');
    }
    yaz(t, k, ta, soz) { this.log.push({ dk: this.dk, t, k: k || '', ta: ta == null ? -1 : ta, s: soz || null }); }
    ps(id) { return this.ev.ps[id] || (this.ev.ps[id] = { s: 0, i: 0 }); }
    guc(i) { return CM.takimGuc(this.c[i].id, this.xi(i)); }
    xi(i) { return this.c[i].tac.xi.map(id => this.atilan.has(id) ? null : id); }
    /* hatta göre ağırlıklı oyuncu seçimi: 0 hücum, 1 orta saha, 2 savunma; talimatlar ağırlığı değiştirir */
    oyuncu(i, hat, haric, tur) {
      const c = this.c[i]; const slots = CM.slotlar(c); const xi = this.xi(i); let tot = 0; const w = [];
      for (let k = 0; k < 11; k++) {
        const p = CM.oyuncu(xi[k]);
        let x = p && xi[k] !== haric && slots[k][0] !== 'GK' ? CM.HAT[slots[k][0]][hat] + .02 : 0;
        const t = tal(c, k);
        if (x && tur === 'sut' && t.sut != null) x *= [.55, 1, 1.7][t.sut];
        if (x && tur === 'faul' && t.sert != null) x *= [.6, 1, 1.6][t.sert];
        if (x && tur === 'dri' && t.dri != null) x *= [.6, 1, 1.5][t.dri];
        w.push(x); tot += x;
      }
      let r = Math.random() * tot, k = 0; while (k < 10 && (r -= w[k]) > 0) k++;
      return CM.oyuncu(xi[k]);
    }
    slotu(i, id) { return this.c[i].tac.xi.indexOf(id); }
    kaleci(i) { const slots = CM.slotlar(this.c[i]); const xi = this.xi(i); for (let k = 0; k < 11; k++) if (slots[k][0] === 'GK') return CM.oyuncu(xi[k]); return null; }
    /* duran top görevlisi (yoksa en uygun oyuncu) */
    gorevli(i, tur) {
      const c = this.c[i]; const xi = this.xi(i).filter(Boolean); const d = c.tac.dur || {};
      if (d[tur] && xi.includes(d[tur])) return CM.oyuncu(d[tur]);
      const puan = p => tur === 'pen' ? CM.at(p, 'bit') + CM.at(p, 'sog') + CM.at(p, 'dur') * .5 : CM.at(p, 'dur') * 2 + CM.at(p, 'ort') + CM.at(p, 'tek') * .5;
      return xi.map(CM.oyuncu).filter(p => p && p.po[0] !== 'GK').sort((a, b) => puan(b) - puan(a))[0];
    }
    puan(p, d) { if (p) this.ev.puan[p.id] = (this.ev.puan[p.id] || 6.3) + d; }

    /* bir dakika oyna; true dönerse maç bitti */
    adim() {
      if (this.bitti) return true;
      this.dk++;
      if (this.dk === 46) this.yaz(this.T.ikinci, 'bas');
      /* güçleri 5 dakikada bir yeniden hesapla (yorgunluk, değişiklik, kırmızı kart) */
      if (!this.g || this.dk % 5 === 1) {
        this.g = [this.guc(0), this.guc(1)];
        for (const i of [0, 1]) { const eksik = this.xi(i).filter(x => !x).length; if (eksik) for (const k of ['att', 'mid', 'def']) this.g[i][k] -= eksik * 4; }
        this.lam = CM.beklenenGol(this.g[0], this.g[1], this.c[0], this.c[1]);
      }
      const g = this.g;
      const pres = [this.c[0].tac.pres, this.c[1].tac.pres];
      let pH = 1 / (1 + Math.exp(-(g[0].mid - g[1].mid) * .06)) + .03 + (pres[0] - pres[1]) * .02;
      pH = CM.clamp(pH, .25, .75);
      this.top[Math.random() < pH ? 0 : 1]++;
      /* yorgunluk: pres ve tempo yorar */
      if (this.dk % 10 === 0) for (const i of [0, 1]) { const t = this.c[i].tac; for (const id of this.xi(i)) { const p = CM.oyuncu(id); if (p) p.fit = Math.max(30, p.fit - (1.3 + pres[i] * .4 + ((t.tempo == null ? 1 : t.tempo) - 1) * .3) * (1.2 - CM.at(p, 'day') / 35)); } }
      /* açık oyundan şut (duran toplar ayrıca gol getirdiği için katsayı .83) */
      for (const a of (Math.random() < .5 ? [0, 1] : [1, 0])) {
        const d = 1 - a;
        if (Math.random() < this.lam[a] / 90 / .105 * .83) {
          const at = this.oyuncu(a, Math.random() < .2 ? 1 : 0, null, 'sut');
          if (Math.random() < .45) { const ak = this.oyuncu(a, Math.random() < .5 ? 1 : 0, null, 'dri'); this.yaz(f(CM.pick(this.T.atak), { p: ak.n, t: this.c[a].n }), 'atak', a); }
          this.sutCek(a, d, at);
          return this.bitisKontrol();
        }
      }
      const r = Math.random();
      const a = Math.random() < pH ? 0 : 1, d = 1 - a;
      this.anlatimEk(pH);
      if (r < .1) { const at = this.oyuncu(a, 0, null, 'dri'); this.yaz(f(CM.pick(this.T.atak), { p: at.n, t: this.c[a].n }), 'atak', a); const df = this.oyuncu(d, 2); this.yaz(f(CM.pick(this.T.blok), { d: df.n }), '', d); this.puan(df, .06); }
      else if (r < .23) { const df = this.oyuncu(d, 2, null, 'faul'); this.faul[d]++; this.faulOl(a, d, df); }
      else if (r < .26 + (this.c[d].tac.ofs ? .03 : 0)) {
        const at = this.oyuncu(a, 0); this.ofs[a]++;
        if (this.c[d].tac.ofs && Math.random() < .6) this.yaz(f(this.T.ofsTuzak[0], { p: at.n, t: this.c[d].n }), '', d); else this.yaz(f(this.T.ofsayt[0], { p: at.n }), '', a);
      }
      else if (r > .985) {
        const i = Math.random() < .5 ? 0 : 1; const p = this.oyuncu(i, CM.ri(0, 2));
        if (p && Math.random() < .25) { const gun = CM.ri(3, 45); this.ev.sak.push([p.id, gun]); this.yaz(f(this.T.sakat[0], { p: p.n }), 'sak', i); this.sakatlar = (this.sakatlar || []).concat([[i, p.id]]); if (this.c[i].id !== G().mgr.club) this.yzDegisim(i, p.id); }
      }
      for (const i of [0, 1]) if (this.c[i].id !== G().mgr.club && [60, 70, 80].includes(this.dk)) this.yzDegisim(i);
      for (const i of [0, 1]) if (this.c[i].id !== G().mgr.club && this.dk === 75) this.yzZihniyet(i);
      return this.bitisKontrol();
    }
    anlatimEk(pH) {
      const T = this.T; const dk = this.dk;
      if ([15, 30, 60, 75].includes(dk)) {
        this.yaz(fn('{0}', f(CM.pick(T.durum), { m: dk, s: `${this.c[0].n} ${this.skor[0]} - ${this.skor[1]} ${this.c[1].n}` })), 'durum');
        const top = this.top[0] + this.top[1] || 1; const y0 = Math.round(this.top[0] / top * 100);
        if (Math.abs(y0 - 50) >= 8) { const b = y0 > 50 ? 0 : 1; this.yaz(f(CM.pick(T.durumTop), { t: this.c[b].n, y: b ? 100 - y0 : y0 }), '', b); }
        return;
      }
      if (dk >= 78 && dk % 6 === 0 && this.skor[0] !== this.skor[1]) { const g = this.skor[0] < this.skor[1] ? 0 : 1; this.yaz(f(CM.pick(T.baski), { t: this.c[g].n }), 'atak', g); return; }
      if (Math.random() < .09) { const i = Math.random() < pH ? 0 : 1; const p = this.oyuncu(i, CM.ri(0, 2)); this.yaz(f(CM.pick(T.sakin), { t: this.c[i].n, p: p ? p.n : '' }), '', i); }
    }
    /* tur: 'acik' | 'kafa' | 'uzak' | 'fk' */
    sutCek(a, d, at, tur, asist) {
      const gk = this.kaleci(d);
      if (!tur) tur = Math.random() < .3 ? 'uzak' : Math.random() < .2 ? 'kafa' : 'acik';
      const uzak = tur === 'uzak' || tur === 'fk', kafa = tur === 'kafa';
      const fin = tur === 'fk' ? CM.at(at, 'dur') : uzak ? CM.at(at, 'uza') : kafa ? CM.at(at, 'kaf') : CM.at(at, 'bit');
      const sog = CM.at(at, 'sog');
      this.sut[a]++;
      if (tur !== 'fk') this.yaz(f(CM.pick(uzak ? this.T.sutUzak : kafa ? this.T.sutKafa : this.T.sut), { p: at.n }), 'sut', a);
      this.ps(at.id).s++; this.sonTur = tur;
      const isabetP = CM.clamp(.36 + (fin - 12) * .012 + (sog - 12) * .006 - (uzak ? .06 : 0) - (tur === 'fk' ? .04 : 0), .15, .6);
      if (Math.random() < .03) { this.yaz(CM.pick(this.T.direk), 'firsat', a); this.puan(at, .1); return; }
      if (Math.random() > isabetP) { this.yaz(CM.pick(this.T.aut), Math.random() < .4 ? 'firsat' : '', a); this.puan(at, -.05); if (Math.random() < .2) this.kornerOl(a); return; }
      this.isabet[a]++; this.ps(at.id).i++;
      const gkS = gk ? (CM.at(gk, 'ref') * 1.5 + CM.at(gk, 'bir') + CM.at(gk, 'ell') * .5) / 3 : 4;
      const golP = CM.clamp(.29 * (1 + (fin - gkS) * .035) * (uzak ? .7 : 1) * (tur === 'fk' ? .8 : 1), .06, .6);
      if (Math.random() < golP) {
        const as = asist !== undefined ? asist : (tur !== 'fk' && Math.random() < .72 ? this.oyuncu(a, 1, at.id) : null);
        this.golOl(a, d, at, as, gk);
      } else {
        this.yaz(f(CM.pick(this.T.kurt), { k: gk ? gk.n : 'GK' }), 'kurt', d); this.puan(gk, .28); this.puan(at, .08);
        if (Math.random() < .35) this.kornerOl(a);
      }
    }
    golOl(a, d, at, as, gk) {
      this.skor[a]++;
      this.ev.gol.push([at.id, as ? as.id : null, this.c[a].id, this.dk]);
      const T = this.T; const tur = this.sonTur; this.sonTur = null;
      const ana = f(CM.pick(tur === 'uzak' || tur === 'fk' ? T.golUzak : tur === 'kafa' ? T.golKafa : T.gol), { p: at.n });
      const fark = this.skor[a] - this.skor[d]; const B = T.golBaglam;
      const bl = fark === 0 ? B.esit : fark === 1 ? B.one : fark > 1 ? B.fark : fark === -1 ? B.yaklas : null;
      const bag = bl ? f(CM.pick(bl), { t: this.c[a].n, n: Math.abs(fark) }) : '';
      const zaman = this.dk >= 85 ? ' ' + CM.pick(B.gec) : this.dk <= 5 ? ' ' + CM.pick(B.erken) : '';
      const asistM = as ? ' ' + f(CM.pick(T.asist), { a: as.n }) : '';
      const skorM = `${this.c[0].n} ${this.skor[0]}, ${this.c[1].n} ${this.skor[1]}.`;
      this.yaz(ana + asistM + ' ' + bag + zaman + `  [${this.skor[0]}-${this.skor[1]}]`, 'gol', a,
        ana.replace(/^GO+L!\s*|^GOAL!\s*/i, '') + ' ' + bag + zaman + asistM + ' ' + skorM);
      this.puan(at, 1.1); this.puan(as, .55); this.puan(gk, -.35);
      for (const id of this.xi(d)) { const p = CM.oyuncu(id); if (p && ['DC', 'DR', 'DL'].includes(p.po[0])) this.puan(p, -.12); }
      for (const id of this.xi(a)) this.puan(CM.oyuncu(id), .06);
    }
    kornerOl(a) {
      this.korner[a]++; this.yaz(f(this.T.korner[0], { t: this.c[a].n }), '', a);
      if (Math.random() < .22) {
        const kul = this.gorevli(a, 'kor'); if (!kul) return;
        this.yaz(f(this.T.kornerKul[0], { p: kul.n }), '', a);
        const xi = this.xi(a).map(CM.oyuncu).filter(p => p && p.id !== kul.id && p.po[0] !== 'GK');
        let tot = 0; const w = xi.map(p => { const v = (CM.at(p, 'kaf') + CM.at(p, 'guc') * .5) ** 2; tot += v; return v; });
        let r = Math.random() * tot, k = 0; while (k < xi.length - 1 && (r -= w[k]) > 0) k++;
        if (xi[k]) this.sutCek(a, 1 - a, xi[k], 'kafa', kul);
      }
    }
    faulOl(a, d, df) {
      const T = this.T;
      const at = this.oyuncu(a, 0);
      /* ceza sahasında faul → penaltı */
      if (df && ['DC', 'DR', 'DL', 'WBR', 'WBL'].includes(CM.slotlar(this.c[d])[this.slotu(d, df.id)]?.[0]) && Math.random() < .065) {
        this.yaz(f(T.pen[0], { d: df.n, p: at.n }), 'pen', a); this.kart(d, df, .35, true);
        const pk = this.gorevli(a, 'pen'); const gk = this.kaleci(d); this.sut[a]++;
        this.yaz(f(T.penKul[0], { p: pk.n }), 'sut', a);
        const golP = CM.clamp(.76 + (CM.at(pk, 'bit') + CM.at(pk, 'sog') - 24) * .008 - (gk ? (CM.at(gk, 'ref') - 12) * .006 : 0), .55, .9);
        this.ps(pk.id).s++; this.sonTur = 'pen';
        if (Math.random() < golP) { this.isabet[a]++; this.ps(pk.id).i++; this.golOl(a, d, pk, null, gk); }
        else if (Math.random() < .6 && gk) { this.isabet[a]++; this.yaz(f(T.penKac[1], { k: gk.n }), 'kurt', d); this.puan(gk, .8); this.puan(pk, -.5); }
        else { this.yaz(f(T.penKac[0], { p: pk.n }), 'firsat', a); this.puan(pk, -.6); }
        return;
      }
      this.kart(d, df);
      /* tehlikeli serbest vuruş */
      if (Math.random() < .16) { const fk = this.gorevli(a, 'fk'); if (fk) { this.yaz(f(T.fk[0], { p: fk.n }), 'sut', a); this.sutCek(a, d, fk, 'fk', null); } }
    }
    kart(i, p, agrOzel, sessiz) {
      if (!sessiz) this.yaz(f(CM.pick(this.T.faul), { d: p.n }), '', i);
      const t = tal(this.c[i], this.slotu(i, p.id));
      const agr = agrOzel || .14 * (t.sert != null ? [.6, 1, 1.6][t.sert] : 1);
      if (Math.random() < agr) {
        this.kartS[i]++;
        if (this.sari[p.id]) { this.atilan.add(p.id); this.ev.kart.push([p.id, 2]); this.yaz(f(this.T.kirmizi[1], { d: p.n }), 'kir', i); this.puan(p, -1.5); }
        else if (Math.random() < .05) { this.atilan.add(p.id); this.ev.kart.push([p.id, 2]); this.yaz(f(this.T.kirmizi[0], { d: p.n }), 'kir', i); this.puan(p, -1.8); }
        else { this.sari[p.id] = 1; this.ev.kart.push([p.id, 1]); this.yaz(f(CM.pick(this.T.sari), { d: p.n }), 'sar', i); this.puan(p, -.3); }
        this.g = null;
      }
    }
    degistir(i, cikId, girId) {
      const c = this.c[i]; if (this.degisim[i] >= 5) return CM.t('En fazla 5 değişiklik yapılabilir.');
      const k = c.tac.xi.indexOf(cikId); if (k < 0 || this.atilan.has(cikId)) return CM.t('Bu oyuncu oyunda değil.');
      if (!c.tac.subs.includes(girId)) return CM.t('Bu oyuncu yedeklerde değil.');
      c.tac.xi[k] = girId; c.tac.subs = c.tac.subs.filter(x => x !== girId); this.degisim[i]++;
      this.ev.oyn[i].add(girId); if (!(girId in this.ev.puan)) this.ev.puan[girId] = 6.3;
      this.yaz(fn(this.T.deg, c.n, CM.oyuncu(cikId).n, CM.oyuncu(girId).n), 'deg', i);
      this.g = null;
      return null;
    }
    zihniyet(i, men) { const c = this.c[i]; if (c.tac.men === men) return; c.tac.men = men; this.g = null; this.yaz(fn(this.T.zihn, c.n, CM.t(CM.ZIHNIYET[men])), 'deg', i); }
    yzZihniyet(i) {
      const fark = this.skor[i] - this.skor[1 - i]; const c = this.c[i];
      if (fark < 0 && c.tac.men < 4) this.zihniyet(i, Math.min(4, c.tac.men + 1));
      else if (fark > 0 && c.tac.men > 1) this.zihniyet(i, c.tac.men - 1);
    }
    yzDegisim(i, zorunlu) {
      const c = this.c[i]; if (this.degisim[i] >= 5 || !c.tac.subs.length) return;
      const slots = CM.slotlar(c);
      let k = zorunlu ? c.tac.xi.indexOf(zorunlu) : -1;
      if (k < 0) { let low = 999; c.tac.xi.forEach((id, j) => { const p = CM.oyuncu(id); if (!p || this.atilan.has(id) || slots[j][0] === 'GK') return; const v = p.fit + (this.ev.puan[id] - 6.3) * 15; if (v < low) { low = v; k = j; } }); if (low > 75) return; }
      if (k < 0) return;
      const pos = slots[k][0]; let best = null, bv = -1;
      for (const id of c.tac.subs) { const p = CM.oyuncu(id); if (!p || !CM.uygun(p)) continue; const v = CM.posRating(p, pos); if (v > bv) { bv = v; best = id; } }
      if (best) this.degistir(i, c.tac.xi[k], best);
    }
    bitisKontrol() {
      if (this.dk === 45 && this.ilk) { this.ilk = false; this.yaz(fn(this.T.yari, this.c[0].n, this.c[1].n, this.skor[0], this.skor[1]), 'yari'); const top = this.top[0] + this.top[1] || 1, y0 = Math.round(this.top[0] / top * 100); this.yaz(fn(this.T.yariOzet, this.sut[0], this.sut[1], y0, 100 - y0), 'durum'); this.devre = true; return false; }
      const uzatma = this.uzatma || (this.uzatma = 90 + CM.ri(1, 5));
      if (this.dk >= uzatma) { this.bitti = true; this.yaz(fn(this.T.son, this.c[0].n, this.c[1].n, this.skor[0], this.skor[1]), 'son'); return true; }
      if (this.dk === 90) this.yaz(fn(this.T.uzat, uzatma - 90));
      return false;
    }
    sonuc() {
      const oyn = [...this.ev.oyn[0], ...this.ev.oyn[1]];
      return { hg: this.skor[0], ag: this.skor[1], ev: Object.assign({}, this.ev, { oynayan: oyn }) };
    }
    mom() { let b = null, bv = -1; for (const [id, r] of Object.entries(this.ev.puan)) if (r > bv) { bv = r; b = id; } return CM.oyuncu(+b); }
  };
})();
