/* CM 26-27 — sesli spiker: maç anlatımını tarayıcının konuşma sentezi ile okur (Web Speech API, internet gerekmez) */
'use strict';
(function () {
  const CM = window.CM; const ss = window.speechSynthesis; const A = () => CM.ayar;
  let sesler = [], konusan = 0, acildi = false;
  const destek = !!(ss && window.SpeechSynthesisUtterance);
  const dilKodu = () => A().dil === 'en' ? 'en' : 'tr';
  function sesleriYukle() { if (destek) sesler = ss.getVoices(); }
  if (destek) { sesleriYukle(); ss.onvoiceschanged = sesleriYukle; }
  /* iPhone: ilk dokunuşta konuşma motorunu aç */
  ['pointerdown', 'touchstart', 'keydown'].forEach(e => window.addEventListener(e, () => {
    if (acildi || !destek) return; acildi = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; ss.speak(u);
  }, { capture: true, passive: true }));

  /* dile uygun sesler; doğal (Natural/Online/Enhanced) sesler öne */
  function liste() {
    const d = dilKodu();
    return sesler.filter(v => v.lang && v.lang.toLowerCase().startsWith(d))
      .sort((a, b) => puan(b) - puan(a));
  }
  const puan = v => (/natural|online|neural|enhanced|premium/i.test(v.name) ? 10 : 0) + (/ahmet|tolga|cem|ryan|guy|daniel|thomas/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
  function secili() {
    const l = liste(); const ad = A().spikerSes;
    return l.find(v => v.name === ad) || l[0] || null;
  }

  /* öncelik: 3 = gol/penaltı/kırmızı/düdükler (sırayı keser), 2 = şut/fırsat/kurtarış/sarı, 1 = atak (yalnızca boşta) */
  const ONCELIK = { gol: 3, pen: 3, kir: 3, bas: 3, yari: 3, son: 3, sut: 2, firsat: 2, kurt: 2, sar: 2, sak: 2, durum: 2, deg: 1, atak: 1 };
  const GOL_TR = ['Gooool!', 'Goool! Gol!', 'Ve gol!', 'İşte gol!'], GOL_EN = ['Goal!', 'It\'s a goal!', 'Goooal!', 'And it\'s in!'];

  function soyle(metin, tur, bizim) {
    if (!destek || !A().spiker || !A().ses) return;
    const o = ONCELIK[tur] || 1; const seviye = A().spikerAz ? 2 : 1;
    if (o < seviye) return;
    if (ss.speaking || ss.pending) {
      if (o >= 3) ss.cancel();
      else if (o === 1 || konusan > 1) return;     /* sıra birikmesin */
    }
    metin = temizle(metin);
    if (tur === 'gol') metin = CM.pick(A().dil === 'en' ? GOL_EN : GOL_TR) + ' ' + metin.replace(/^(GO+L|GOAL)!\s*/i, '');
    const u = new SpeechSynthesisUtterance(metin);
    const v = secili(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = A().dil === 'en' ? 'en-GB' : 'tr-TR';
    const h = +A().spikerHiz || 1;
    u.rate = h * (tur === 'gol' ? 1.12 : o >= 2 ? 1.05 : 1);
    u.pitch = tur === 'gol' ? 1.25 : tur === 'pen' || tur === 'kir' ? 1.1 : 1;
    u.volume = +A().spikerSeviye || 1;
    konusan++; u.onend = u.onerror = () => { konusan = Math.max(0, konusan - 1); };
    ss.speak(u);
  }
  /* okunuşu düzelt: [1-0] parantezleri at, skorları 'bir, sıfır' gibi oku, üç noktayı duraklamaya çevir, büyük harf bağırışları normalleştir */
  function temizle(m) {
    return m.replace(/\s*\[\d+-\d+\]/g, '').replace(/(\d+)\s*-\s*(\d+)/g, '$1, $2').replace(/\.\.\./g, ', ').replace(/[«»"()]/g, '')
      .replace(/\b(GO+L|KIRMIZI KART|PENALTI|GOAL|RED CARD|PENALTY)\b/g, w => w.charAt(0) + w.slice(1).toLocaleLowerCase(A().dil === 'en' ? 'en' : 'tr')).replace(/\s+/g, ' ').trim();
  }
  function sus() { if (destek) { ss.cancel(); konusan = 0; } }
  const konusuyor = () => destek && (ss.speaking || ss.pending);
  CM.spiker = { destek, soyle, sus, konusuyor, liste, secili, dene: () => soyle(A().dil === 'en' ? 'Good evening and welcome to tonight\'s match. The players are out on the pitch.' : 'İyi akşamlar sayın seyirciler, karşılaşmaya hoş geldiniz. Takımlar sahada yerini aldı.', 'bas') };
})();
