/* CM 26-27 — ses: Web Audio ile üretilen maç sesleri (seyirci, düdük, gol, ooh) + kullanıcının eklediği müzikler */
'use strict';
(function () {
  const CM = window.CM;
  let ctx = null, ana = null, efekt = null, sey = null, seyG = null, seyF = null, gurultu = null, murmur = null;
  const A = () => CM.ayar;

  function baslat() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC(); ana = ctx.createGain(); ana.connect(ctx.destination);
    efekt = ctx.createGain(); efekt.connect(ana);
    seyG = ctx.createGain(); seyG.gain.value = 0; seyG.connect(ana);
    /* pembe gürültü tamponu (3 sn) */
    const n = ctx.sampleRate * 3; gurultu = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = gurultu.getChannelData(ch); let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
      for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852; b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + w * .5362) * .11; }
    }
    seviyeGuncelle();
    return true;
  }
  function seviyeGuncelle() {
    if (!ctx) return;
    ana.gain.value = A().ses ? 1 : 0; efekt.gain.value = A().efekt;
  }
  /* kullanıcı etkileşimiyle ses açılır (iPhone kuralı) */
  ['pointerdown', 'keydown', 'touchstart'].forEach(e => window.addEventListener(e, () => baslat(), { capture: true, passive: true }));

  function gurultuKaynak(loop) { const s = ctx.createBufferSource(); s.buffer = gurultu; s.loop = !!loop; s.loopStart = Math.random(); return s; }
  function zarf(g, t0, atak, tepe, sur, son) { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(tepe, t0 + atak); g.gain.setValueAtTime(tepe, t0 + atak + sur); g.gain.exponentialRampToValueAtTime(0.0001, t0 + atak + sur + son); }

  const S = CM.ses = {
    baslat, seviyeGuncelle,
    hazir: () => !!ctx && A().ses,
    tik() {
      /* yumuşak, kısa bir dokunma sesi (varsayılan kapalı; Ayarlar > Ses > Tıklama sesi) */
      if (!S.hazir() || !A().tikSes) return; const t = ctx.currentTime; if (S._son && t - S._son < .12) return; S._son = t;
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = 'sine'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(260, t + .05);
      f.type = 'lowpass'; f.frequency.value = 900;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .004); g.gain.exponentialRampToValueAtTime(.0008, t + .06);
      o.connect(f); f.connect(g); g.connect(efekt); o.start(t); o.stop(t + .08);
    },
    /* hakem düdüğü: desen = [süre, ...] (saniye) */
    duduk(desen) {
      if (!S.hazir()) return; let t = ctx.currentTime + .05;
      for (const sure of desen) {
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o1.frequency.value = 2950; o2.frequency.value = 3120; o1.type = o2.type = 'sine';
        lfo.frequency.value = 38; lg.gain.value = 120; lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
        f.type = 'bandpass'; f.frequency.value = 3000; f.Q.value = 2;
        zarf(g, t, .015, .22, sure, .06); o1.connect(f); o2.connect(f); f.connect(g); g.connect(efekt);
        [o1, o2, lfo].forEach(o => { o.start(t); o.stop(t + sure + .15); });
        t += sure + .16;
      }
    },
    /* seyirci uğultusu */
    seyirciBasla() {
      if (!baslat() || sey) return;
      sey = gurultuKaynak(true); seyF = ctx.createBiquadFilter(); seyF.type = 'bandpass'; seyF.frequency.value = 700; seyF.Q.value = .5;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      sey.connect(seyF); seyF.connect(lp); lp.connect(seyG); sey.start();
      const taban = () => .25 * A().seyirci;
      seyG.gain.setTargetAtTime(taban(), ctx.currentTime, .8);
      murmur = setInterval(() => { if (!ctx || !sey) return; seyG.gain.setTargetAtTime(taban() * (.8 + Math.random() * .4), ctx.currentTime, .6); }, 1500);
    },
    seyirciDur() {
      if (!sey) return; clearInterval(murmur); const s = sey; sey = null;
      seyG.gain.setTargetAtTime(0, ctx.currentTime, .4); setTimeout(() => { try { s.stop(); } catch (e) { } }, 2000);
    },
    /* atak heyecanı: seyirci yükselir */
    heyecan(k = 1) { if (!sey || !A().ses) return; const t = ctx.currentTime; seyG.gain.setTargetAtTime(.25 * A().seyirci * (1 + .9 * k), t, .25); seyF.frequency.setTargetAtTime(700 + 300 * k, t, .3); setTimeout(() => sey && seyF.frequency.setTargetAtTime(700, ctx.currentTime, .8), 1500); },
    /* gol: büyük coşku */
    gol(bizim) {
      if (!S.hazir()) return; const t = ctx.currentTime; const v = A().seyirci * (bizim === false ? .45 : 1);
      const s = gurultuKaynak(false), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass'; f.Q.value = .7; f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(1300, t + .6); f.frequency.linearRampToValueAtTime(900, t + 3);
      zarf(g, t, .35, 1.1 * v + .01, 1.6, 1.2); s.connect(f); f.connect(g); g.connect(ana); s.start(t); s.stop(t + 3.2);
      /* tribün tezahürat dalgası */
      for (let i = 0; i < 3; i++) { const s2 = gurultuKaynak(false), f2 = ctx.createBiquadFilter(), g2 = ctx.createGain(); f2.type = 'bandpass'; f2.frequency.value = 1700 + i * 250; f2.Q.value = 3; zarf(g2, t + .25 + i * .55, .1, .25 * v + .01, .25, .3); s2.connect(f2); f2.connect(g2); g2.connect(ana); s2.start(t); s2.stop(t + 3); }
      S.heyecan(1.5);
    },
    /* kaçan fırsat: "ooooh" */
    ooh() {
      if (!S.hazir()) return; const t = ctx.currentTime;
      const s = gurultuKaynak(false), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass'; f.Q.value = 4; f.frequency.setValueAtTime(950, t); f.frequency.exponentialRampToValueAtTime(380, t + 1.3);
      zarf(g, t, .12, .55 * A().seyirci + .01, .5, .7); s.connect(f); f.connect(g); g.connect(ana); s.start(t); s.stop(t + 1.6);
    },
    /* kart / faul: yuhalama */
    yuh() {
      if (!S.hazir()) return; const t = ctx.currentTime;
      const s = gurultuKaynak(false), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'lowpass'; f.frequency.value = 420; zarf(g, t, .2, .5 * A().seyirci + .01, .6, .6); s.connect(f); f.connect(g); g.connect(ana); s.start(t); s.stop(t + 1.7);
    },
    /* maç olayına göre ses */
    olay(k, bizim) {
      if (k === 'gol') S.gol(bizim);
      else if (k === 'firsat') S.ooh();
      else if (k === 'kurt') { S.heyecan(.8); if (Math.random() < .5) S.ooh(); }
      else if (k === 'sut' || k === 'atak') S.heyecan(k === 'sut' ? .7 : .35);
      else if (k === 'sar' || k === 'kir') { S.duduk([.35]); S.yuh(); }
      else if (k === 'pen') { S.duduk([.5]); S.heyecan(1.2); }
      else if (k === 'bas') S.duduk([.45]);
      else if (k === 'yari') S.duduk([.3, .5]);
      else if (k === 'son') S.duduk([.3, .3, .8]);
    }
  };

  /* ---------- müzik: kullanıcının eklediği dosyalar (IndexedDB) ---------- */
  let audio = null, liste = [], sira = 0, url = null, calsin = false;
  CM.muzik = {
    async yukle() { liste = (await CM.kayit.muzikListe()) || []; return liste; },
    liste: () => liste,
    async ekle(dosyalar) { for (const f of dosyalar) liste.push({ ad: f.name, blob: f }); await CM.kayit.muzikKaydet(liste); },
    async sil(i) { liste.splice(i, 1); await CM.kayit.muzikKaydet(liste); if (!liste.length) CM.muzik.dur(); },
    cal() {
      calsin = true;
      if (!A().ses || !A().muzikAcik || !liste.length) return;
      if (!audio) { audio = new Audio(); audio.onended = () => { sira = (sira + 1) % liste.length; CM.muzik.parca(); }; }
      audio.volume = A().muzik;
      if (audio.src && !audio.ended) { audio.play().catch(() => { }); return; }
      CM.muzik.parca();
    },
    parca() { if (!liste.length) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(liste[sira % liste.length].blob); audio.src = url; audio.volume = A().muzik; audio.play().catch(() => { }); },
    sonraki() { if (!liste.length) return; sira = (sira + 1) % liste.length; if (!audio) return CM.muzik.cal(); CM.muzik.parca(); },
    dur() { calsin = false; if (audio) audio.pause(); },
    ses() { if (audio) audio.volume = A().muzik; if (!A().ses || !A().muzikAcik) { if (audio) audio.pause(); } else if (calsin) CM.muzik.cal(); },
    caliyor: () => !!audio && !audio.paused,
    simdiki: () => liste.length ? liste[sira % liste.length].ad : ''
  };
  /* ilk etkileşimde menü müziği başlasın */
  window.addEventListener('pointerdown', function ilk() { window.removeEventListener('pointerdown', ilk, true); if (calsin) CM.muzik.cal(); }, true);
})();
