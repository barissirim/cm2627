/* CM 26-27 — arayüz: klasik menü çubuğu, kulüp renkli başlık şeridi, ekranlar, taktik tahtası, canlı maç */
'use strict';
(function () {
  const CM = window.CM;
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const t = (...a) => CM.t(...a);
  const esc = CM.esc;
  const E = CM.E = {};
  let G = null, gecmis = [], ileri = [], suanki = null, degisti = false, macta = false;

  /* ================= yardımcılar ================= */
  function bildir(m) { const b = $('#bildirim'); if (!b) return; b.textContent = m; b.style.display = 'block'; clearTimeout(bildir.t); bildir.t = setTimeout(() => b.style.display = 'none', 3200); }
  CM.bildir = bildir;
  function modal(baslik, html, butonlar, genis) {
    const m = $('#modal'); m.innerHTML = `<div class="kutu ${genis ? 'genis' : ''}"><div class="kutu-bas">${baslik}<button class="kapat" id="mX">✕</button></div><div class="kutu-ic">${html}</div><div class="kutu-alt" id="mBtn"></div></div>`;
    const kap = $('#mBtn');
    for (const [ad, fn, cls] of (butonlar || [[t('Kapat')]])) { const b = document.createElement('button'); b.className = 'btn ' + (cls || ''); b.textContent = ad; b.onclick = async () => { const r = fn ? await fn() : null; if (r !== false) modalKapat(); }; kap.appendChild(b); }
    $('#mX').onclick = modalKapat;
    m.classList.add('ac'); m.onclick = e => { if (e.target === m) modalKapat(); };
  }
  function modalKapat() { const m = $('#modal'); if (m) m.classList.remove('ac'); }
  CM.modal = modal;
  const bekle = (a, yazi) => { const b = $('#bekle'); if (!b) return; b.querySelector('span').textContent = yazi || t('İşleniyor…'); b.classList.toggle('ac', a); };
  const vRenk = v => v >= 17 ? 'v5' : v >= 14 ? 'v4' : v >= 10 ? 'v3' : v >= 6 ? 'v2' : 'v1';
  const yildiz = (n, max = 5) => { n = Math.round(n * 2) / 2; let s = ''; for (let i = 1; i <= max; i++) s += i <= n ? '★' : i - .5 === n ? '<span class="yarim">★</span>' : '<span class="soluk">★</span>'; return `<span class="yildiz">${s}</span>`; };
  const repYildiz = rep => yildiz(CM.clamp(rep / 2000, .5, 5));
  const renkKutu = c => `<span class="arma-k">${CM.arma(c, 17, true)}</span>`;
  const kulupLink = id => { const c = G.clubs[id]; return c ? `<a data-k="${id}">${renkKutu(c)}${esc(c.n)}</a>` : `<span class="soluk">${t('Serbest')}</span>`; };
  const oyuncuLink = p => `<a data-o="${p.id}">${esc(p.n)}</a>`;
  const ulkeLink = n => n ? `<a data-u="${esc(n)}">${esc(CM.ulke(n))}</a>` : '';
  const yasOf = p => CM.yas(p.b, G.date);
  const mevki = p => p.po.slice(0, 2).map(CM.pa).join(', ');
  const ortPuan = p => p.ss.a ? (p.ss.r / p.ss.a).toFixed(2) : '-';
  const formHtml = s => '<span class="form">' + [...(s || '')].map(c => `<span class="${c}">${t(c)}</span>`).join('') + '</span>';
  const moralAd = m => m >= 85 ? `<span class="iyi">${t('Çok iyi')}</span>` : m >= 65 ? t('İyi') : m >= 45 ? t('Normal') : m >= 25 ? `<span class="uyari">${t('Düşük')}</span>` : `<span class="kotu">${t('Çok düşük')}</span>`;
  const bar = (v, max = 100) => `<span class="bar"><i style="width:${CM.clamp(v / max * 100, 0, 100)}%;background:${v / max > .85 ? 'var(--ok)' : v / max > .7 ? 'var(--warn)' : 'var(--bad)'}"></i></span>`;
  const kontrast = hex => { const h = (hex || '#000').replace('#', ''); const r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16); return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#0b1424' : '#ffffff'; };
  const sel = (id, arr, v, cevir = true) => `<select id="${id}">${arr.map((x, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${cevir ? t(x) : x}</option>`).join('')}</select>`;
  const HIZLAR = ['Yavaş', 'Normal', 'Hızlı', 'Çok hızlı'];

  /* sıralanabilir tablo: kolonlar = [başlık, html(r), sıralaDeğer(r), sınıf, ipucu] */
  function tablo(kolonlar, satirlar, opt = {}) {
    const id = 't' + Math.random().toString(36).slice(2, 8);
    let rows = satirlar.slice();
    const ciz = (k, dir) => {
      if (k >= 0 && kolonlar[k][2]) rows.sort((a, b) => { const x = kolonlar[k][2](a), y = kolonlar[k][2](b); return (x < y ? -1 : x > y ? 1 : 0) * dir; });
      const lim = opt.limit ? rows.slice(0, opt.limit) : rows;
      return `<table id="${id}" class="${opt.sinifT || ''}"><thead><tr>${kolonlar.map((c, i) => `<th class="${c[3] || ''} ${c[2] ? 'sir' : ''}" data-i="${i}" ${c[4] ? `title="${esc(c[4])}"` : ''}>${c[0]}${i === k ? (dir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>${lim.map(r => `<tr class="${opt.tik ? 'tik' : ''} ${opt.sinif ? opt.sinif(r) : ''}" ${opt.tik ? `data-r="${opt.tik(r)}"` : ''}>${kolonlar.map(c => `<td class="${c[3] || ''}">${c[1](r)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${kolonlar.length}" class="soluk">${t('Kayıt yok')}</td></tr>`}</tbody></table>`;
    };
    const html = ciz(opt.sirala != null ? opt.sirala : -1, opt.yon || -1);
    setTimeout(() => {
      if (!document.getElementById(id)) return; let dir = 1, son = -1;
      const bagla = () => {
        const tt = document.getElementById(id);
        tt.querySelectorAll('th').forEach(th => th.onclick = () => { const k = +th.dataset.i; if (!kolonlar[k][2]) return; dir = son === k ? -dir : -1; son = k; tt.outerHTML = ciz(k, dir); bagla(); });
        if (opt.tik) tt.querySelectorAll('tr[data-r]').forEach(tr => tr.onclick = e => { if (e.target.closest('a,button,select,input')) return; opt.tikla(tr.dataset.r, tr); });
      };
      bagla();
    });
    return `<div class="tablo-kap">${html}</div>`;
  }

  /* ================= iskelet ================= */
  const MENULER = () => [
    ['Oyun', [['Kaydet', 'kaydet', 'Ctrl+S'], ['Farklı Kaydet…', 'farkli'], ['Yükle…', 'yukleMenu'], '-', ['☁ Buluta Kaydet', 'bulutKaydet'], ['☁ Buluttan Yükle…', 'bulutYukle'], ['Dosyaya Kaydet…', 'dosyaKaydet'], '-', ['Ayarlar…', '#ayarlar'], ['Editör', 'editor'], '-', ['Ana Menü', 'anaMenu'], ['Çıkış', 'cikis']]],
    ['Takımım', [['Gelen Kutusu', '#gelen'], ['Kadro', '#kadro'], ['Taktik', '#taktik'], ['Fikstür', '#fikstur'], ['Kulüp Bilgisi', '#kulup'], ['Finans', '#finans'], ['Menajer Profili', '#menajer']]],
    ['Lig', [['Puan Durumu', '#lig'], ['Sonuçlar ve Fikstür', '#sonuclar'], ['İstatistikler', '#istatistik'], '-', ['Diğer Ligler', '#dunya']]],
    ['Transfer', [['Oyuncu Ara', '#transfer:ara'], ['Teklifler', '#transfer:teklif'], ['Transfer Listem', '#transfer:liste'], ['Son Transferler', '#transfer:son']]],
    ['Dünya', [['Ülkeler ve Ligler', '#dunya'], ['Kulüp Ara', '#kulupAra']]]
  ];
  function iskelet() {
    document.body.innerHTML = `<div id="app">
      <div id="menubar"><button id="hamb" aria-label="menu">☰</button><div class="logo">CM<b>26/27</b></div><div id="menuler"></div>
        <div class="sag"><button class="btn kucuk ev" id="evB" title="${t('Ana sayfa (Gelen Kutusu)')}">🏠</button><button class="tarih-cip" id="tcB" title="${t('Ana sayfa (Gelen Kutusu)')}"><b id="tcAy"></b><small id="tcSez"></small></button><button class="btn kucuk" id="geriB" title="${t('Geri')}">◀</button><button class="btn kucuk" id="ileriB" title="${t('İleri')}">▶</button>
        <span id="hTarih"></span><button class="btn-devam" id="devam">${t('Devam')}</button></div></div>
      <div id="serit"></div>
      <main id="ekran"></main>
      <div id="durum"></div></div>
      <div id="modal"></div><div id="bekle"><div><div class="donen"></div><span></span></div></div><div id="bildirim"></div>
      <div id="yuk"><div class="yuk-kutu"><div class="yuk-logo">CM<b>26/27</b></div><div class="yuk-tarih" id="yTar"></div><div class="yuk-bar"><i id="yBar"></i></div><div class="yuk-durum" id="yDur"></div><div class="yuk-ipucu" id="yIp"></div></div></div>`;
    $('#menuler').innerHTML = MENULER().map(([ad, ogeler], i) => `<div class="menu" data-mi="${i}"><button class="menu-bas">${t(ad)}</button><div class="menu-liste">${ogeler.map(o => o === '-' ? '<hr>' : `<a data-git="${o[1]}">${t(o[0])}${o[2] ? `<small>${o[2]}</small>` : ''}</a>`).join('')}</div></div>`).join('');
    $$('.menu-bas').forEach(b => {
      b.onclick = e => { e.stopPropagation(); const m = b.parentNode; const acik = m.classList.contains('ac'); menuKapat(); if (!acik) m.classList.add('ac'); CM.ses.tik(); };
      b.onmouseenter = () => { if ($('.menu.ac') && !b.parentNode.classList.contains('ac')) { menuKapat(); b.parentNode.classList.add('ac'); } };
    });
    $('#hamb').onclick = e => { e.stopPropagation(); $('#menuler').classList.toggle('ac'); };
    document.addEventListener('click', e => { if (!e.target.closest('.menu')) menuKapat(); });
    $('#devam').onclick = devam;
    $('#geriB').onclick = geri; $('#ileriB').onclick = ileriGit; $('#tcB').onclick = () => $('#evB').click(); $('#evB').onclick = () => { if (macta) return bildir(t('Maç sürerken başka ekrana geçemezsiniz.')); secHaber = null; git('gelen'); };
    document.body.addEventListener('change', e => { const sc = e.target.closest('select.para-sec'); if (!sc || !sc.value) return; const i = document.getElementById(sc.dataset.hedef); if (i) { i.value = sc.value; i.dispatchEvent(new Event('input', { bubbles: true })); } sc.value = ''; });
    document.body.addEventListener('click', e => {
      const a = e.target.closest('a[data-k],a[data-o],button[data-o],a[data-l],a[data-u],a[data-git],button[data-git]');
      if (!a) return;
      e.preventDefault(); CM.ses.tik();
      if (a.dataset.git) { menuKapat(); return komut(a.dataset.git); }
      if (macta) return bildir(t('Maç sürerken başka ekrana geçemezsiniz.'));
      if (a.dataset.k) git('kulup', +a.dataset.k); else if (a.dataset.o) git('oyuncu', +a.dataset.o); else if (a.dataset.l) git('lig', a.dataset.l); else if (a.dataset.u) git('ulke', a.dataset.u);
    });
  }
  function menuKapat() { $$('.menu.ac').forEach(m => m.classList.remove('ac')); const m = $('#menuler'); if (m) m.classList.remove('ac'); }
  function komut(k) {
    if (macta && !['kaydet', '#ayarlar'].includes(k)) return bildir(t('Maç sürerken başka ekrana geçemezsiniz.'));
    if (k[0] === '#') { const [e, a] = k.slice(1).split(':'); if (e === 'transfer' && a) trSekme = a; return git(e, e === 'transfer' ? undefined : (a && !isNaN(+a) ? +a : a)); }
    ({ kaydet, farkli: farkliKaydet, yukleMenu, bulutKaydet, bulutYukle: bulutYukleMenu, dosyaKaydet, editor: () => cikisSor(() => location.href = 'editor.html'), anaMenu: () => cikisSor(() => CM.baslat()), cikis: () => cikisSor(cik) })[k]();
  }

  const SEKME = {
    takim: [['gelen', 'Gelen Kutusu'], ['kadro', 'Kadro'], ['taktik', 'Taktik'], ['fikstur', 'Fikstür'], ['kulup', 'Kulüp'], ['finans', 'Finans']],
    lig: [['lig', 'Puan Durumu'], ['sonuclar', 'Sonuçlar'], ['istatistik', 'İstatistikler']],
    transfer: [['transfer:ara', 'Oyuncu Ara'], ['transfer:teklif', 'Teklifler'], ['transfer:liste', 'Transfer Listem'], ['transfer:son', 'Son Transferler']]
  };
  function serit(baslik, alt, kulupId, grup, aktif) {
    const c = G.clubs[kulupId] || CM.benim();
    const bg = c.col[0], fg = c.col[1] && c.col[1].toLowerCase() !== bg.toLowerCase() ? c.col[1] : kontrast(bg);
    const s = $('#serit');
    s.style.setProperty('--k1', bg); s.style.setProperty('--k2', fg); s.style.color = kontrast(bg);
    s.innerHTML = `<div class="serit-ic"><a class="arma" data-k="${c.id}" title="${esc(c.n)}">${CM.arma(c, 50)}</a>
      <div><div class="serit-bas">${baslik}</div><div class="serit-alt">${alt || ''}</div></div></div>
      ${grup ? `<div class="sekmeler">${SEKME[grup].map(([k, a]) => `<button class="sekme ${k === aktif ? 'on' : ''}" data-git="#${k}${k === 'kulup' ? ':' + G.mgr.club : ''}">${t(a)}</button>`).join('')}</div>` : ''}`;
  }
  function ustGuncelle() {
    $('#hTarih').textContent = CM.tarih(G.date);
    const tk = CM.tarih(G.date).split(' '); const tc = $('#tcAy'); if (tc) { tc.textContent = tk.slice(-2).join(' '); $('#tcSez').textContent = t('Sezon {0}', `${G.season}/${String(G.season + 1).slice(2)}`) + ' · ' + tk.slice(-3, -2).join('') + ' ' + tk.slice(-2, -1).join('').slice(0, 3); }
    const mm = CM.benimMacim();
    const d = $('#devam'); d.textContent = mm ? t('Maç Günü') + ' ▸' : t('Devam') + ' ▸'; d.classList.toggle('mac', !!mm);
    $('#geriB').disabled = !gecmis.length; $('#ileriB').disabled = !ileri.length;
    const okun = G.news.filter(n => !n.r).length;
    const gk = $('.menu-liste a[data-git="#gelen"]'); if (gk) gk.innerHTML = t('Gelen Kutusu') + (okun ? ` <b class="rozet">${okun}</b>` : '');
    const sm = CM.sonrakiMac(); const me = CM.benim();
    $('#durum').innerHTML = `<span><a data-k="${me.id}" class="durum-k">${renkKutu(me)}<b>${esc(me.n)}</b></a> · <a data-git="#menajer">${esc(G.mgr.ad)}</a></span>
      ${sm ? `<span>${t('Sonraki maç')}: <b>${CM.tarih(sm.d, true)}</b> ${sm.h === me.id ? t('İç saha') : t('Deplasman')} – ${esc(G.clubs[sm.h === me.id ? sm.a : sm.h].n)}</span>` : ''}
      <span>${t('Transfer bütçesi')}: <b>${CM.para(me.tb)}</b></span><span>${t('Banka')}: <b class="${me.bal < 0 ? 'kotu' : ''}">${CM.para(me.bal)}</b></span>
      ${okun ? `<a data-git="#gelen" class="rozetli">✉ ${okun} ${t('yeni mesaj')}</a>` : ''}${degisti ? `<span class="uyari" title="${t('Kaydedilmemiş ilerleme')}">●</span>` : ''}`;
  }
  function git(ekran, arg, gecmiseEkleme) {
    if (suanki && !gecmiseEkleme) { gecmis.push(suanki); if (gecmis.length > 60) gecmis.shift(); ileri = []; }
    suanki = [ekran, arg];
    menuKapat();
    const el = $('#ekran'); el.scrollTop = 0;
    $('#serit').innerHTML = '';
    el.innerHTML = (E[ekran] || E.gelen)(arg) || '';
    el.className = 'e-' + ekran;
    if (E[ekran + '_bagla']) E[ekran + '_bagla'](arg);
    ustGuncelle();
  }
  CM.git = git;
  const yenile = () => { const st = $('#ekran').scrollTop; git(suanki[0], suanki[1], true); $('#ekran').scrollTop = st; };
  function geri() { const s = gecmis.pop(); if (!s) return; ileri.push(suanki); suanki = null; git(s[0], s[1], true); }
  function ileriGit() { const s = ileri.pop(); if (!s) return; gecmis.push(suanki); suanki = null; git(s[0], s[1], true); }

  /* ================= kaydet / yükle / çıkış ================= */
  async function kaydetAd(ad) {
    bekle(true, t('Kaydediliyor…'));
    try { await CM.kayit.kaydet(ad, G); degisti = false; bildir(t('Oyun kaydedildi: {0}', ad)); } catch (e) { bildir(t('Kayıt hatası: {0}', e.message)); }
    bekle(false); ustGuncelle();
    if (CM.bulut.hazir() && CM.bulut.ayar().oto) bulutaYukle(ad, true);
  }
  /* ---------- bulut kayıt (GitHub) ---------- */
  const kayitAdiOner = () => G.kayitAdi || `${CM.benim().n} ${G.season}-${String(G.season + 1).slice(2)}`;
  async function bulutaYukle(ad, sessiz) {
    if (!sessiz) bekle(true, t('Buluta yükleniyor…')); else bildir(t('Buluta yükleniyor…'));
    try { const b = await CM.bulut.kaydet(ad, G); bildir(t('Buluta kaydedildi: {0} ({1} MB)', ad, (b / 1048576).toFixed(1))); }
    catch (e) { bildir(t('Bulut hatası: {0}', e.message)); }
    if (!sessiz) bekle(false);
  }
  async function bulutKaydet() {
    if (!CM.bulut.hazir()) { bildir(t('Önce Ayarlar > Bulut kayıt bölümünü doldurun.')); return git('ayarlar'); }
    const ad = kayitAdiOner();
    try { await CM.kayit.kaydet(ad, G); degisti = false; ustGuncelle(); } catch (e) { }
    bulutaYukle(ad);
  }
  async function dosyaKaydet() {
    bekle(true, t('Kaydediliyor…'));
    try { const b = await CM.dosyayaKaydet(kayitAdiOner(), G); bildir(t('Kayıt dosyası indirildi ({0} MB). Diğer cihazda "Dosyadan Yükle" ile açabilirsiniz.', (b / 1048576).toFixed(1))); } catch (e) { bildir(t('Kayıt hatası: {0}', e.message)); }
    bekle(false);
  }
  async function bulutYukleMenu() {
    if (!CM.bulut.hazir()) { bildir(t('Önce Ayarlar > Bulut kayıt bölümünü doldurun.')); if (G) git('ayarlar'); else $('#gAyar').click(); return; }
    bekle(true, t('Bulut kayıtları alınıyor…'));
    let l = []; try { l = await CM.bulut.liste(); } catch (e) { bekle(false); return bildir(t('Bulut hatası: {0}', e.message)); }
    bekle(false);
    modal('☁ ' + t('Buluttan Yükle'), (G && degisti ? `<p class="uyari">${t('Kaydedilmemiş ilerlemeniz kaybolacak.')}</p>` : '') + (l.length ? `<div class="kayit-liste">${l.map(o => `<div class="kayit"><div><b>${esc(o.slot)}</b><span>${esc(o.ad)} – ${esc(o.kulup)} · ${CM.tarih(o.tarih)}</span><span class="soluk">${o.cihaz === 'mobil' ? '📱' : '💻'} ${new Date(o.zaman).toLocaleString(CM.ayar.dil === 'en' ? 'en-GB' : 'tr-TR')} · ${(o.boyut / 1048576).toFixed(1)} MB</span></div><div class="satir"><button class="btn ana kucuk" data-by="${esc(o.dosya)}">${t('Yükle')}</button><button class="btn kirmizi kucuk" data-bs="${esc(o.dosya)}">${t('Sil')}</button></div></div>`).join('')}</div>` : `<p class="soluk">${t('Bulutta kayıt yok.')}</p>`), [[t('Kapat')]]);
    $$('[data-by]').forEach(b => b.onclick = async () => {
      bekle(true, t('Buluttan indiriliyor…'));
      try { const st = await CM.bulut.yukle(b.dataset.by); bekle(false); modalKapat(); if (!st || !st.mgr) throw new Error('?'); oyunuAc(st); bildir(t('Buluttan yüklendi: {0}', st.kayitAdi || b.dataset.by)); }
      catch (e) { bekle(false); bildir(t('Bulut hatası: {0}', e.message)); }
    });
    $$('[data-bs]').forEach(b => b.onclick = async () => { if (!confirm(t('"{0}" kaydı silinsin mi?', b.dataset.bs))) return; bekle(true); try { await CM.bulut.sil(b.dataset.bs); } catch (e) { bildir(t('Bulut hatası: {0}', e.message)); } bekle(false); bulutYukleMenu(); });
  }
  function bulutAyarHtml() {
    const a = CM.bulut.ayar();
    return `<div class="panel bulut-ayar"><div class="panel-bas">☁ ${t('Bulut kayıt (GitHub)')}</div>
      <p class="soluk">${t('Kayıtlarınız gizli GitHub deponuzda saklanır; PC ve iPhone aynı kayıtları görür. Bu bilgileri her cihazda bir kez girin. Erişim anahtarı yalnızca bu cihazda saklanır.')}</p>
      <div class="satir"><span class="et">${t('GitHub kullanıcı adı')}</span><input type="text" id="bKul" value="${esc(a.kullanici)}" autocomplete="off" autocapitalize="off"></div>
      <div class="satir"><span class="et">${t('Depo adı')}</span><input type="text" id="bDepo" value="${esc(a.depo)}" autocomplete="off" autocapitalize="off"></div>
      <div class="satir"><span class="et">${t('Erişim anahtarı')}</span><input type="password" id="bAnah" value="${esc(a.anahtar)}" autocomplete="off" placeholder="github_pat_…"></div>
      <label class="satir"><input type="checkbox" id="bOto" ${a.oto ? 'checked' : ''}> ${t('Kaydet (Ctrl+S) dediğimde buluta da yükle')}</label>
      <div class="satir"><button class="btn ana kucuk" id="bKaydet">${t('Bilgileri kaydet')}</button><button class="btn kucuk" id="bDene">${t('Bağlantıyı dene')}</button><span id="bDurum" class="soluk">${CM.bulut.hazir() ? '✔ ' + t('Ayarlı') : ''}</span></div></div>`;
  }
  function bulutAyarBagla() {
    const oku = () => ({ kullanici: $('#bKul').value.trim(), depo: $('#bDepo').value.trim() || 'cm2627-kayitlar', anahtar: $('#bAnah').value.trim(), oto: $('#bOto').checked });
    $('#bKaydet').onclick = () => { CM.bulut.ayarYaz(oku()); $('#bDurum').textContent = '✔ ' + t('Kaydedildi'); };
    $('#bOto').onchange = () => CM.bulut.ayarYaz(oku());
    $('#bDene').onclick = async () => {
      CM.bulut.ayarYaz(oku()); $('#bDurum').textContent = t('Deneniyor…');
      try { const r = await CM.bulut.dene(); $('#bDurum').innerHTML = r.gizli ? `<span class="iyi">✔ ${t('Bağlantı tamam (gizli depo).')}</span>` : `<span class="uyari">⚠ ${t('Bağlandı ama depo GİZLİ değil! Kayıtlarınız herkese açık olur.')}</span>`; }
      catch (e) { $('#bDurum').innerHTML = `<span class="kotu">✖ ${esc(e.message)}</span>`; }
    };
  }

  function kaydet() { if (G.kayitAdi) return kaydetAd(G.kayitAdi); farkliKaydet(); }
  async function farkliKaydet() {
    const l = (await CM.kayit.liste()).filter(o => o.slot !== 'oto');
    const varsayilan = G.kayitAdi || `${CM.benim().n} ${G.season}-${String(G.season + 1).slice(2)}`;
    modal(t('Farklı Kaydet'), `<div class="satir">${t('Kayıt adı')} <input type="text" id="kAd" value="${esc(varsayilan)}" maxlength="40" style="flex:1"></div>
      ${l.length ? `<div class="alt-baslik">${t('Mevcut kayıtlar (üzerine yazmak için tıklayın)')}</div><div class="kayit-liste">${l.map(o => `<a class="kayit" data-ad="${esc(o.slot)}"><b>${esc(o.slot)}</b><span>${esc(o.kulup)} · ${CM.tarih(o.tarih, true)} ${o.tarih.slice(0, 4)}</span></a>`).join('')}</div>` : ''}`,
      [[t('Vazgeç')], [t('Kaydet'), async () => { const ad = $('#kAd').value.trim(); if (!ad || ad === 'oto') { bildir(t('Geçerli bir ad yazın.')); return false; } await kaydetAd(ad); }, 'ana']]);
    $$('.kayit[data-ad]').forEach(a => a.onclick = () => { $('#kAd').value = a.dataset.ad; });
    setTimeout(() => { const i = $('#kAd'); if (i) { i.focus(); i.select(); } }, 50);
  }
  async function kayitListesiHtml() {
    const l = await CM.kayit.liste();
    return l.length ? `<div class="kayit-liste">${l.map(o => `<div class="kayit"><div><b>${o.slot === 'oto' ? t('Otomatik kayıt') : esc(o.slot)}</b><span>${esc(o.ad)} – ${esc(o.kulup)} · ${CM.tarih(o.tarih)}</span><span class="soluk">${t('Kaydedilme')}: ${new Date(o.zaman).toLocaleString(CM.ayar.dil === 'en' ? 'en-GB' : 'tr-TR')}</span></div><div class="satir"><button class="btn ana" data-yk="${esc(o.slot)}">${t('Yükle')}</button><button class="btn kirmizi kucuk" data-ks="${esc(o.slot)}">${t('Sil')}</button></div></div>`).join('')}</div>` : `<p class="soluk">${t('Kayıtlı oyun yok.')}</p>`;
  }
  function kayitListesiBagla(sonra) {
    $$('[data-yk]').forEach(b => b.onclick = async () => { bekle(true, t('Yükleniyor…')); const s = await CM.kayit.yukle(b.dataset.yk); bekle(false); modalKapat(); if (s) oyunuAc(s); });
    $$('[data-ks]').forEach(b => b.onclick = async () => { if (!confirm(t('"{0}" kaydı silinsin mi?', b.dataset.ks))) return; await CM.kayit.sil(b.dataset.ks); sonra(); });
  }
  async function yukleMenu() {
    const ac = async () => { modal(t('Oyun Yükle'), (degisti ? `<p class="uyari">${t('Kaydedilmemiş ilerlemeniz kaybolacak.')}</p>` : '') + await kayitListesiHtml() + `<div class="satir"><button class="btn" id="kDosya">${t('Dosyadan yükle…')}</button></div>`, [[t('Kapat')]]); kayitListesiBagla(ac); $('#kDosya').onclick = dosyadanYukle; };
    ac();
  }
  async function dosyadanYukle() { try { const s = await CM.dosyaOku(); if (!s || !s.mgr || !s.clubs) throw 0; modalKapat(); oyunuAc(s); } catch (e) { bildir(t('Dosya okunamadı')); } }
  function cikisSor(sonra) {
    if (!degisti) return sonra();
    modal(t('Kaydedilmemiş ilerleme'), `<p>${t('Son kayıttan bu yana yaptığınız ilerleme kaydedilmedi. Ne yapmak istersiniz?')}</p>`,
      [[t('Vazgeç')], [t('Kaydetmeden çık'), () => { degisti = false; sonra(); }, 'kirmizi'], [t('Kaydet ve çık'), async () => { if (!G.kayitAdi) { modalKapat(); farkliKaydet(); return false; } await kaydetAd(G.kayitAdi); sonra(); }, 'ana']]);
  }
  function cik() {
    CM.muzik.dur(); CM.ses.seyirciDur();
    document.body.innerHTML = `<div class="giris"><div class="logo-buyuk">CM<b>26/27</b></div><p>${t('Oyundan çıktınız. Bu sekmeyi kapatabilirsiniz.')}</p><button class="btn ana" onclick="CM.baslat()">${t('Ana Menü')}</button></div>`;
    try { window.close(); } catch (e) { }
  }
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && G && $('#menubar')) { e.preventDefault(); kaydet(); }
    if (e.key === 'Escape') { modalKapat(); menuKapat(); }
  });
  window.addEventListener('beforeunload', e => { if (degisti && G) { e.preventDefault(); e.returnValue = ''; } });

  /* ================= DEVAM ================= */
  const IPUCLARI = ['İpucu: Oyuncu adlarına, kulüp adlarına ve ülkelere tıklayarak ilgili sayfalara gidebilirsiniz.', 'İpucu: Altyapıya her yıl 15 Mart\'ta yeni gençler katılır. Tesisi geliştirmek daha iyi yetenekler getirir.', 'İpucu: Maç sırasında "Taktik / Değişiklik" ile önce sahadaki, sonra yedekteki oyuncuya dokunarak değişiklik yapın.', 'İpucu: Pazarlıkta gözlemcinin tahmini, kulübün kabul edeceği rakama yakındır.', 'İpucu: Oyuna Ctrl+S ile kaydedin; bulut kaydı açıksa telefonunuzdan devam edebilirsiniz.', 'İpucu: Sözleşmesi biten oyuncular sezon sonunda bedelsiz ayrılır. Sözleşmeleri zamanında yenileyin.', 'İpucu: Genç oyuncular maç oynadıkça daha hızlı gelişir.', 'İpucu: Finans ekranından transfer bütçesini maaş bütçesine aktarabilirsiniz.'];
  function yukleme(ac) { const y = $('#yuk'); if (!y) return; y.classList.toggle('ac', ac); if (ac) { $('#yIp').textContent = t(CM.pick(IPUCLARI)); $('#yBar').style.width = '0%'; } }
  function yuklemeYaz(oran, durum) { const y = $('#yuk'); if (!y) return; $('#yTar').textContent = CM.tarih(G.date); $('#yBar').style.width = Math.round(CM.clamp(oran, 0, 1) * 100) + '%'; $('#yDur').textContent = durum; }
  function yukDurum() {
    const yarin = CM.gunEkle(G.date, 1).slice(5); const mac = CM.bugunMaclar().filter(([, f]) => f.hg < 0).length;
    if (yarin === '06-01') return t('Sezon sonu: şampiyonlar, küme düşme, oyuncu gelişimi ve altyapı işleniyor…');
    if (yarin === '03-15') return t('Altyapı seçmeleri yapılıyor…');
    if (mac) return t('Maçlar oynanıyor ({0} maç)…', mac);
    if (yarin.endsWith('-01')) return t('Oyuncu gelişimi değerlendiriliyor…');
    if (CM.transferAcik()) return t('Transfer piyasası takip ediliyor…');
    return t('Antrenman ve hazırlık…');
  }
  async function devam() {
    if ($('#devam').disabled || macta) return;
    CM.ses.tik();
    const mm = CM.benimMacim();
    if (mm) return macOncesi(mm[0], mm[1]);
    $('#devam').disabled = true;
    const sm = CM.sonrakiMac(); const hedef = sm ? CM.clamp(CM.gunFark(G.date, sm.d), 1, 40) : 7;
    yukleme(true); const t0 = Date.now();
    const haberSayi = G.news.length; let gun = 0;
    try {
      do {
        const ds = yukDurum(); yuklemeYaz(gun / hedef, ds);
        await new Promise(r => setTimeout(r, CM.gunEkle(G.date, 1).slice(5) === '06-01' ? 400 : 22));
        CM.gunuBitir(); gun++; degisti = true;
      } while (gun < 40 && G.news.length === haberSayi && !CM.benimMacim());
      yuklemeYaz(1, CM.benimMacim() ? t('Maç günü geldi!') : t('Yeni gelişmeler var.'));
      const kalan = 700 - (Date.now() - t0); if (kalan > 0) await new Promise(r => setTimeout(r, kalan));
      otoKaydet();
    } catch (e) { console.error(e); bildir(t('Hata: {0}', e.message)); }
    yukleme(false); $('#devam').disabled = false;
    if (G.news.length > haberSayi || CM.benimMacim()) { secHaber = null; git('gelen'); } else yenile();
  }
  let otoSon = null;
  function otoKaydet() {
    const n = +CM.ayar.otoKayit; if (!n) return;
    if (otoSon && CM.gunFark(otoSon, G.date) < n) return;
    otoSon = G.date; CM.kayit.kaydet('oto', G).catch(e => console.warn('oto kayıt', e));
  }

  /* ================= GELEN KUTUSU ================= */
  let secHaber = null, haberFiltre = '';
  const HABER_TUR = [['', 'Hepsi'], ['trf', 'Transfer'], ['yon', 'Yönetim'], ['mac', 'Maç'], ['sak', 'Sakatlık'], ['gen', 'Kulüp'], ['dun', 'Dünya']];
  E.gelen = function () {
    serit(t('Gelen Kutusu'), CM.tarih(G.date), G.mgr.club, 'takim', 'gelen');
    const liste = G.news.filter(n => !haberFiltre || n.k === haberFiltre);
    if (!secHaber || !liste.find(n => n.id === secHaber)) secHaber = liste[0] && liste[0].id;
    const h = G.news.find(n => n.id === secHaber); if (h) h.r = 1;
    return `<div class="haber-liste"><div class="panel p0"><div class="panel-bas">${sel('hFil', HABER_TUR.map(x => x[1]), HABER_TUR.findIndex(x => x[0] === haberFiltre))}<button class="btn kucuk" id="hOku">${t('Tümünü okundu say')}</button></div>
      <div class="haber-kaydir">${liste.map(n => `<div class="haber ${n.id === secHaber ? 'on' : ''} ${n.r ? '' : 'yeni'} k-${n.k}" data-h="${n.id}"><b>${esc(CM.tf(n.t))}</b><div class="d">${CM.tarih(n.d, true)}</div></div>`).join('') || `<div class="haber soluk">${t('Mesaj yok')}</div>`}</div></div>
      <div class="panel">${h ? `<div class="haber-bas"><h2>${esc(CM.tf(h.t))}</h2><span class="soluk">${CM.tarih(h.d)}</span></div><div class="haber-govde">${esc(CM.tf(h.b))}</div>${haberEylem(h)}` : ''}</div></div>${ozetPano()}`;
  };
  function ozetPano() {
    const me = CM.benim(); const L = CM.lig(me.lg); const tb = CM.puanDurumu(L); const n = tb.length; const s = tb.findIndex(r => r.id === me.id);
    const bas = CM.clamp(s - 3, 0, Math.max(0, n - 8)); const kes = tb.slice(bas, bas + 8);
    const oyn = L.clubs.flatMap(c => CM.kadro(c));
    const enIyi = (fn, k = 5, filtre) => oyn.filter(filtre || (p => fn(p) > 0)).sort((a, b) => fn(b) - fn(a)).slice(0, k);
    const kral = enIyi(p => p.ss.g), asist = enIyi(p => p.ss.as);
    const benimler = CM.kadro(me.id).filter(p => p.ss.a > 0).sort((a, b) => b.ss.r / b.ss.a - a.ss.r / a.ss.a).slice(0, 5);
    const fx = L.fx.filter(x => x.hg < 0 && (x.h === me.id || x.a === me.id)).sort((a, b) => a.d < b.d ? -1 : 1).slice(0, 3);
    const son = L.fx.filter(x => x.hg >= 0 && (x.h === me.id || x.a === me.id)).sort((a, b) => a.d < b.d ? 1 : -1).slice(0, 3);
    const lst = (l, fn, kulupYok) => l.length ? `<table><tbody>${l.map((p, i) => `<tr class="${p.c === me.id && !kulupYok ? 'ben' : ''}"><td class="n soluk">${i + 1}</td><td>${oyuncuLink(p)}</td>${kulupYok ? '' : `<td class="soluk gizle-m">${esc(G.clubs[p.c].n)}</td>`}<td class="n"><b>${fn(p)}</b></td></tr>`).join('')}</tbody></table>` : `<p class="soluk pd">${t('Henüz maç oynanmadı.')}</p>`;
    const mac = x => `<tr><td class="soluk">${CM.tarih(x.d, true)}</td><td>${x.h === me.id ? t('İç saha') : t('Deplasman')}</td><td>${kulupLink(x.h === me.id ? x.a : x.h)}</td><td class="n">${x.hg >= 0 ? `<b class="${(x.h === me.id ? x.hg - x.ag : x.ag - x.hg) > 0 ? 'iyi' : (x.h === me.id ? x.hg - x.ag : x.ag - x.hg) < 0 ? 'kotu' : ''}">${x.hg} - ${x.ag}</b>` : ''}</td></tr>`;
    return `<div class="hizli-git"><a data-git="#lig">📊 ${t('Puan Durumu')}</a><a data-git="#istatistik">📈 ${t('İstatistikler')}</a><a data-git="#sonuclar">📅 ${t('Sonuçlar ve Fikstür')}</a><a data-git="#kadro">👥 ${t('Kadro')}</a><a data-git="#taktik">📋 ${t('Taktik')}</a></div>
      <div class="izgara ozet-pano">
        <div class="panel p0"><div class="panel-bas">${esc(L.n)} · ${t('Puan Durumu')} <a class="sag-l" data-git="#lig">${t('Tümü')} ›</a></div><table class="puan"><thead><tr><th class="n">#</th><th>${t('Takım')}</th><th class="n">${t('O')}</th><th class="n">${t('Av')}</th><th class="n">${t('P')}</th></tr></thead><tbody>${kes.map(r => `<tr class="${r.id === me.id ? 'ben' : ''}"><td class="n">${tb.indexOf(r) + 1}</td><td>${kulupLink(r.id)}</td><td class="n">${r.o}</td><td class="n">${r.ag - r.yg > 0 ? '+' : ''}${r.ag - r.yg}</td><td class="n"><b>${r.p}</b></td></tr>`).join('')}</tbody></table></div>
        <div class="panel p0"><div class="panel-bas">${t('Maçlarım')} <a class="sag-l" data-git="#fikstur">${t('Tümü')} ›</a></div><table><tbody>${son.reverse().map(mac).join('')}${fx.map(mac).join('')}</tbody></table></div>
        <div class="panel p0"><div class="panel-bas">${t('Gol krallığı')} <a class="sag-l" data-git="#istatistik">${t('Tümü')} ›</a></div>${lst(kral, p => p.ss.g)}<div class="panel-bas ikinci">${t('Asist')}</div>${lst(asist, p => p.ss.as)}</div>
        <div class="panel p0"><div class="panel-bas">${t('Takımımın formdaki oyuncuları')}</div>${lst(benimler, p => `<span class="soluk">${p.ss.a} ${t('maç')} · ${p.ss.g} ${t('gol')}</span> ${(p.ss.r / p.ss.a).toFixed(2)}`, true)}</div>
      </div>`;
  }
  function haberEylem(h) {
    if (!h.x) return '';
    let s = '<div class="satir eylem">';
    if (h.x.pid && G.players[h.x.pid]) s += `<button class="btn" data-go="${h.x.pid}">${t('Oyuncu profili')}</button>`;
    const o = h.x.oid && G.offers.find(x => x.id === h.x.oid);
    if (o && o.durum === 'bekle' && o.from === G.mgr.club) s += `<button class="btn ana" data-pzs="${o.id}">${t('Pazarlık et')}</button><button class="btn yesil" data-kabul="${o.id}">${t('Teklifi kabul et')}</button><button class="btn kirmizi" data-red="${o.id}">${t('Reddet')}</button>`;
    if (o && o.durum === 'pazar' && o.to === G.mgr.club) s += `<button class="btn ana" data-pza="${o.pid}">${t('Görüşmeye devam et')}</button>`;
    if (o && o.durum === 'kabul' && o.to === G.mgr.club) s += `<button class="btn ana" data-soz="${o.pid}" data-oid="${o.id}">${t('Sözleşme görüş')}</button>`;
    return s + '</div>';
  }
  E.gelen_bagla = function () {
    $$('.haber[data-h]').forEach(d => d.onclick = () => { secHaber = +d.dataset.h; CM.ses.tik(); yenile(); });
    $('#hFil').onchange = e => { haberFiltre = HABER_TUR[+e.target.value][0]; secHaber = null; yenile(); };
    $('#hOku').onclick = () => { G.news.forEach(n => n.r = 1); yenile(); };
    teklifButonlari();
  };
  function teklifButonlari() {
    $$('[data-go]').forEach(b => b.onclick = () => git('oyuncu', +b.dataset.go));
    $$('[data-kabul]').forEach(b => b.onclick = () => { CM.teklifCevapla(+b.dataset.kabul, true); degisti = true; bildir(t('Oyuncu satıldı.')); yenile(); });
    $$('[data-red]').forEach(b => b.onclick = () => { CM.teklifCevapla(+b.dataset.red, false); degisti = true; bildir(t('Teklif reddedildi.')); yenile(); });
    $$('[data-soz]').forEach(b => b.onclick = () => git('pazarlik', { tur: 'soz', pid: +b.dataset.soz, oid: +b.dataset.oid }));
    $$('[data-pza]').forEach(b => b.onclick = () => git('pazarlik', { tur: 'alis', pid: +b.dataset.pza }));
    $$('[data-pzs]').forEach(b => b.onclick = () => git('pazarlik', { tur: 'satis', oid: +b.dataset.pzs }));
  }

  /* ================= KADRO ================= */
  let kadroGorunum = 0;
  const GORUNUM = ['Genel', 'Özellikler', 'Kondisyon', 'İstatistik', 'Sözleşme'];
  function oyuncuKolonlari(gor, opt = {}) {
    const me = CM.benim(); const xi = new Set(me.tac.xi), subs = new Set(me.tac.subs);
    const k = [];
    if (opt.durumSutun) k.push(['', p => xi.has(p.id) ? `<span class="rozet-k ilk">${t('İ11')}</span>` : subs.has(p.id) ? `<span class="rozet-k yedek">${t('YDK')}</span>` : '', p => xi.has(p.id) ? 2 : subs.has(p.id) ? 1 : 0]);
    k.push([t('Ad'), p => oyuncuLink(p) + (p.inj > 0 ? ` <span class="kotu" title="${t('Sakat')}">✚</span>` : '') + (p.sus > 0 ? ` <span class="uyari" title="${t('Cezalı')}">■</span>` : '') + (p.tl ? ` <span class="altin" title="${t('Transfer listesinde')}">TL</span>` : ''), p => p.n]);
    k.push([t('Mevki'), p => mevki(p), p => CM.POS_SIRA.indexOf(p.po[0])]);
    if (gor === 1) { for (const a of CM.ATTR) k.push([CM.ok3(a), p => `<span class="${vRenk(CM.at(p, a))}">${CM.at(p, a)}</span>`, p => CM.at(p, a), 'n oz-s', CM.oa(a)]); return k; }
    if (gor === 0) k.push([t('Yaş'), p => yasOf(p), p => yasOf(p), 'n'], [t('Uyruk'), p => ulkeLink(p.na[0] || ''), p => p.na[0] || '', 'gizle-m']);
    if (opt.kulup) k.push([t('Kulüp'), p => p.c > 0 ? kulupLink(p.c) : `<span class="soluk">${t('Serbest')}</span>`, p => p.c > 0 ? G.clubs[p.c].n : '']);
    if (gor === 0) k.push([t('Yetenek'), p => yildiz(CM.clamp((p.ca - 40) / 30, .5, 5)), p => p.ca, 'gizle-m'], [t('Kond'), p => `${bar(p.fit)} ${Math.round(p.fit)}%`, p => p.fit, 'n'], [t('Değer'), p => CM.para(CM.deger(p)), p => CM.deger(p), 'n']);
    if (gor === 2) k.push([t('Kondisyon'), p => `${bar(p.fit)} ${Math.round(p.fit)}%`, p => p.fit, 'n'], [t('Moral'), p => moralAd(p.mor), p => p.mor], [t('Sakatlık'), p => p.inj > 0 ? `<span class="kotu">${t('{0} gün', p.inj)}</span>` : '-', p => p.inj, 'n'], [t('Ceza'), p => p.sus > 0 ? `<span class="uyari">${t('{0} maç', p.sus)}</span>` : '-', p => p.sus, 'n'], [t('Dayanıklılık'), p => CM.at(p, 'day'), p => CM.at(p, 'day'), 'n']);
    if (gor === 3) k.push([t('Maç'), p => p.ss.a, p => p.ss.a, 'n'], [t('Gol'), p => p.ss.g, p => p.ss.g, 'n'], [t('Asist'), p => p.ss.as, p => p.ss.as, 'n'], [t('Ort'), p => ortPuan(p), p => p.ss.a ? p.ss.r / p.ss.a : 0, 'n'], [t('MA'), p => p.ss.mom || 0, p => p.ss.mom || 0, 'n', t('Maçın adamı')], [t('Sarı'), p => p.ss.y || 0, p => p.ss.y || 0, 'n'], [t('Kırmızı'), p => p.ss.k || 0, p => p.ss.k || 0, 'n']);
    if (gor === 4) k.push([t('Maaş'), p => CM.maasYaz(p.w), p => p.w, 'n'], [t('Sözleşme bitişi'), p => p.ce || '-', p => p.ce || '', 'n'], [t('Değer'), p => CM.para(CM.deger(p)), p => CM.deger(p), 'n'], [t('Durum'), p => p.tl ? `<span class="altin">${t('Transfer listesinde')}</span>` : '', p => p.tl || 0]);
    return k;
  }
  let kadroSekme = 'a', kadroStil = 'kart';
  const MVK_GRUP = [['Kaleciler', ['GK']], ['Savunma', ['DC', 'DR', 'DL', 'WBR', 'WBL']], ['Orta saha', ['DM', 'MC', 'MR', 'ML', 'AMC']], ['Hücum', ['AMR', 'AML', 'ST']]];
  const grupBul = p => Math.max(0, MVK_GRUP.findIndex(g => g[1].includes(p.po[0])));
  const yetY = p => yildiz(CM.clamp((p.ca - 40) / 30, .5, 5)), potY = p => yildiz(CM.clamp((p.pa - 40) / 30, .5, 5));
  function oyuncuKart(p, me) {
    const xi = me.tac.xi.includes(p.id), sub = me.tac.subs.includes(p.id);
    const cip = [];
    if (xi) cip.push(`<span class="cip ilk">${t('İlk 11')}</span>`); else if (sub) cip.push(`<span class="cip yed">${t('Yedek')}</span>`);
    if (p.inj > 0) cip.push(`<span class="cip kotu">✚ ${t('{0} gün', p.inj)}</span>`);
    if (p.sus > 0) cip.push(`<span class="cip kotu">${t('Cezalı')}</span>`);
    if (p.tl) cip.push(`<span class="cip tl">${t('Satılık')}</span>`);
    if (p.ce && CM.gunFark(G.date, p.ce) < 200) cip.push(`<span class="cip uyari">${t('Sözleşme bitiyor')}</span>`);
    if (p.genc) cip.push(`<span class="cip gen">${t('Altyapı')}</span>`);
    return `<a class="oy-kart ${xi ? 'ilk11' : sub ? 'yedek' : ''}" data-o="${p.id}">
      <div class="ok-ust"><span class="ok-poz">${CM.pk(p.po[0])}</span><span class="ok-ad">${esc(p.n)}</span><span class="ok-yas">${yasOf(p)}</span></div>
      <div class="ok-orta">${yetY(p)}<span class="ok-deger">${CM.para(CM.deger(p))}</span></div>
      <div class="ok-alt"><span class="ok-fit" title="${t('Kondisyon')}">${bar(p.fit)}</span><span class="ok-ist">${p.ss.a ? `${p.ss.a} ${t('maç')} · ${p.ss.g} ${t('gol')} · ${ortP(p)}` : t('Bu sezon maç yok')}</span></div>
      ${cip.length ? `<div class="ok-cip">${cip.join('')}</div>` : ''}</a>`;
  }
  function gencKart(p) {
    const gel = p.ca - (p.ca0 || p.ca);
    return `<div class="oy-kart genc ${p.harika ? 'harika' : ''}">
      <div class="ok-ust"><span class="ok-poz">${CM.pk(p.po[0])}</span><a class="ok-ad" data-o="${p.id}">${esc(p.n)}</a><span class="ok-yas">${yasOf(p)}</span></div>
      <table class="ok-tab"><tr><th>${t('Yetenek')}</th><td>${yetY(p)}</td></tr><tr><th>${t('Potansiyel')}</th><td>${potY(p)}</td></tr>
        <tr><th>${t('Gelişim')}</th><td class="${gel > 0 ? 'iyi' : ''}">${gel > 0 ? '▲ +' + gel : '—'}</td></tr></table>
      ${p.harika ? `<div class="ok-cip"><span class="cip yildizC">🌟 ${t('Geleceğin yıldızı')}</span></div>` : p.pa >= 150 ? `<div class="ok-cip"><span class="cip gen">${t('Büyük potansiyel')}</span></div>` : ''}
      <div class="ok-dugme"><button class="btn ana kucuk" data-akyuk="${p.id}">${t('A takıma yükselt')}</button>${p.ak === 'U16' ? `<button class="btn kucuk" data-aku19="${p.id}">${t('U19\'a al')}</button>` : ''}<button class="btn kirmizi kucuk" data-akbir="${p.id}">${t('Gönder')}</button></div></div>`;
  }
  const sonrakiAlim = () => { const y = +G.date.slice(0, 4); const d = `${y}-03-15`; return d > G.date ? d : `${y + 1}-03-15`; };
  const AK_ACIK = ['', 'Temel tesis: az sayıda ve sıradan yetenek çıkar.', 'Yeterli tesis: zaman zaman iyi oyuncular çıkar.', 'İyi tesis: düzenli olarak A takıma oyuncu yetişir.', 'Çok iyi tesis: üst düzey yetenekler yetişir.', 'Dünya klasında akademi: geleceğin yıldızları burada yetişir.'];
  E.kadro = function () {
    const me = CM.benim(); const sq = CM.kadro(me.id);
    const u19 = CM.akademi(me.id, 'U19'), u16 = CM.akademi(me.id, 'U16');
    serit(t('Kadro'), t('{0} oyuncu · ortalama yaş {1} · maaşlar {2}/hafta', sq.length, (sq.reduce((s, p) => s + yasOf(p), 0) / (sq.length || 1)).toFixed(1), CM.para(sq.reduce((s, p) => s + p.w, 0))), me.id, 'takim', 'kadro');
    const sek = [['a', t('A Takım') + ` (${sq.length})`], ['U19', `U19 (${u19.length})`], ['U16', `U16 (${u16.length})`], ['ak', '🏫 ' + t('Altyapı')]];
    let h = `<div class="sekmeler ic kadro-sek">${sek.map(([k, a]) => `<button class="sekme ${k === kadroSekme ? 'on' : ''}" data-ks="${k}">${a}</button>`).join('')}</div>`;
    if (kadroSekme === 'a') {
      const xi = sq.filter(p => me.tac.xi.includes(p.id));
      const ort = l => l.length ? (l.reduce((s, p) => s + p.ca, 0) / l.length) : 0;
      h += `<div class="kadro-ozet"><div><span>${t('İlk 11 gücü')}</span><b>${yildiz(CM.clamp((ort(xi) - 40) / 30, .5, 5))}</b></div><div><span>${t('Kadro değeri')}</span><b>${CM.para(sq.reduce((s, p) => s + CM.deger(p), 0))}</b></div><div><span>${t('Sakat / cezalı')}</span><b class="${sq.some(p => p.inj > 0 || p.sus > 0) ? 'kotu' : ''}">${sq.filter(p => p.inj > 0).length} / ${sq.filter(p => p.sus > 0).length}</b></div><div><span>${t('Ortalama kondisyon')}</span><b>%${Math.round(sq.reduce((s, p) => s + p.fit, 0) / (sq.length || 1))}</b></div></div>
        <div class="arac-cubugu">${t('Görünüm')}: <select id="kStil"><option value="kart" ${kadroStil === 'kart' ? 'selected' : ''}>${t('Kartlar (mevkiye göre)')}</option>${GORUNUM.map((g, i) => `<option value="${i}" ${kadroStil === String(i) ? 'selected' : ''}>${t('Tablo')}: ${t(g)}</option>`).join('')}</select> <span class="soluk gizle-m">${t('Oyuncuya tıklayarak profilini açın.')}</span></div>`;
      if (kadroStil === 'kart') {
        h += MVK_GRUP.map(([ad], gi) => { const l = sq.filter(p => grupBul(p) === gi).sort((a, b) => (me.tac.xi.includes(b.id) - me.tac.xi.includes(a.id)) || b.ca - a.ca); return l.length ? `<div class="mvk-grup"><div class="mvk-bas"><b>${t(ad)}</b> <span class="soluk">${l.length} ${t('oyuncu')}</span></div><div class="kart-izgara">${l.map(p => oyuncuKart(p, me)).join('')}</div></div>` : ''; }).join('');
      } else {
        h += tablo(oyuncuKolonlari(+kadroStil, { durumSutun: true }), sq.sort((a, b) => CM.POS_SIRA.indexOf(a.po[0]) - CM.POS_SIRA.indexOf(b.po[0])), { tik: p => p.id, tikla: id => git('oyuncu', +id), sinif: p => me.tac.xi.includes(p.id) ? 'ilk11' : '', sinifT: kadroStil === '1' ? 'yogun' : '' });
      }
    } else if (kadroSekme === 'U19' || kadroSekme === 'U16') {
      const l = (kadroSekme === 'U19' ? u19 : u16).sort((a, b) => b.pa - a.pa);
      h += `<p class="ak-not">${kadroSekme === 'U19' ? t('U19: 17-18 yaşındaki gençler. 19 yaşına girdiklerinde sezon sonunda yeterince iyiyse A takıma yükselir, değilse ayrılır. İstediğiniz zaman A takıma alabilirsiniz.') : t('U16: altyapıya yeni katılan 15-16 yaşındaki gençler. 17 yaşında U19\'a geçerler. Her ay biraz gelişirler; altyapı tesisi ne kadar iyiyse o kadar hızlı.')}</p>`;
      h += l.length ? `<div class="kart-izgara">${l.map(gencKart).join('')}</div>` : `<p class="soluk">${t('Bu takımda oyuncu yok. Yeni gençler her yıl 15 Mart\'ta altyapıya katılır.')}</p>`;
    } else {
      const sev = CM.akSeviye(me); const yetisen = sq.filter(p => p.genc);
      h += `<div class="izgara"><div class="panel"><div class="panel-bas">🏫 ${t('Altyapı tesisi')}</div>
          <div class="ak-seviye">${yildiz(sev)} <b>${t('Seviye {0}/5', sev)}</b></div><p>${t(AK_ACIK[sev])}</p>
          <table class="bilgi"><tr><th>${t('Sonraki genç alımı')}</th><td>${CM.tarih(sonrakiAlim())}</td></tr><tr><th>${t('Yıllık alınan genç')}</th><td>${t('{0}-{1} oyuncu', 4 + sev, 6 + sev)}</td></tr>
            <tr><th>${t('Altyapıdaki oyuncular')}</th><td>U19: ${u19.length} · U16: ${u16.length}</td></tr><tr><th>${t('Kasadaki para')}</th><td>${CM.para(me.bal)}</td></tr></table>
          ${sev < 5 ? `<div class="satir eylem"><button class="btn ana" id="akGel">${t('Tesisi geliştir: Seviye {0} ({1})', sev + 1, CM.para(CM.AK_MALIYET[sev]))}</button></div><p class="soluk kucuk">${t('Geliştirme kasadaki paradan ödenir. Daha iyi tesis: her yıl daha çok ve daha yetenekli genç, daha hızlı gelişim, daha yüksek "geleceğin yıldızı" şansı.')}</p>` : `<p class="iyi">${t('Altyapınız en üst seviyede.')}</p>`}</div>
        <div class="panel p0"><div class="panel-bas">${t('Altyapıdan yetişip A takımda oynayanlar')}</div>${yetisen.length ? `<div class="kart-izgara ic">${yetisen.map(p => oyuncuKart(p, me)).join('')}</div>` : `<p class="soluk pd">${t('Henüz yok. U19\'dan oyuncu yükseltin.')}</p>`}</div></div>`;
    }
    return h;
  };
  E.kadro_bagla = () => {
    $$('[data-ks]').forEach(b => b.onclick = () => { kadroSekme = b.dataset.ks; yenile(); });
    const ks = $('#kStil'); if (ks) ks.onchange = e => { kadroStil = e.target.value; if (kadroStil !== 'kart') kadroGorunum = +kadroStil; yenile(); };
    const ag = $('#akGel'); if (ag) ag.onclick = () => { const c = CM.benim(); const e = CM.akGelistir(c); if (e) return bildir(t(e)); degisti = true; bildir(t('Altyapı tesisi Seviye {0} oldu!', c.akSev)); yenile(); };
    $$('[data-akyuk]').forEach(b => b.onclick = () => { const p = G.players[+b.dataset.akyuk]; CM.akYukselt(p); degisti = true; bildir(t('{0} A takıma yükseldi.', p.n)); CM.haber(['{0} A takıma yükseldi', p.n], ['Altyapıdan {0} A takım kadrosuna alındı. Haftalık maaşı: {1}.', p.n, CM.para(p.w)], 'gen', { pid: p.id }); yenile(); });
    $$('[data-aku19]').forEach(b => b.onclick = () => { const p = G.players[+b.dataset.aku19]; p.ak = 'U19'; CM.indeksle(); degisti = true; yenile(); });
    $$('[data-akbir]').forEach(b => b.onclick = () => { const p = G.players[+b.dataset.akbir]; modal(t('Altyapıdan gönder'), t('{0} altyapıdan gönderilsin mi? Serbest oyuncu olur ve başka kulüpler alabilir.', esc(p.n)), [[t('Vazgeç')], [t('Gönder'), () => { CM.akBirak(p); degisti = true; bildir(t('{0} altyapıdan ayrıldı.', p.n)); yenile(); }, 'kirmizi']]); });
  };

  /* ================= OYUNCU ================= */
  /* ================= OYUNCU ================= */
  let oyuncuSekme = 'kisisel';
  const OYUNCU_SEKME = [['kisisel', 'Kişisel bilgiler'], ['ozellik', 'Özellikler'], ['sozlesme', 'Sözleşme'], ['istatistik', 'İstatistikler'], ['ozgecmis', 'Özgeçmiş']];
  const sezonAd = s => `${s}/${String(s + 1).slice(2)}`;
  function gecmisYukle(cb) {
    if (window.CM_GECMIS) return cb();
    if (gecmisYukle.l) return gecmisYukle.l.push(cb);
    gecmisYukle.l = [cb];
    const s = document.createElement('script'); s.src = 'veri/gecmis.js';
    const bitti = () => { const l = gecmisYukle.l; gecmisYukle.l = null; l.forEach(f => f()); };
    s.onload = bitti; s.onerror = () => { window.CM_GECMIS = { t: {}, p: {}, tr: {} }; bitti(); };
    document.head.appendChild(s);
  }
  const takimAd = id => G.clubs[id] ? kulupLink(id) : esc((window.CM_GECMIS && window.CM_GECMIS.t[id]) || (id ? '?' : t('Serbest')));
  const teklifBul = (p, durumlar) => G.offers.find(o => o.pid === p.id && o.to === G.mgr.club && durumlar.includes(o.durum));
  function oyuncuEylemleri(p) {
    const e = [];
    if (p.c === G.mgr.club && p.ak) e.push(['akyuk', t('A takıma yükselt')], ['akbir', t('Altyapıdan gönder')]);
    else if (p.c === G.mgr.club) { e.push(['tl', p.tl ? t('Transfer listesinden çıkar') : t('Transfer listesine koy')], ['soz', t('Sözleşme yenile')], ['tak', t('Taktikte göster')], ['birak', t('Serbest bırak')]); if (yasOf(p) <= 18) e.push(['aku19', t('U19 takımına gönder')]); }
    else if (!p.emekli) {
      const kabul = teklifBul(p, ['kabul']), pazar = teklifBul(p, ['pazar', 'bekle']);
      if (kabul) e.push(['soz', t('Sözleşme görüş (bonservis {0} kabul edildi)', CM.para(kabul.fee))]);
      else if (pazar) e.push(['pza', t('Görüşmeye devam et')]);
      else if (p.c > 0) e.push(['teklif', t('Transfer teklifi yap')]);
      else e.push(['soz', t('Sözleşme teklif et')]);
    }
    if (p.c > 0 && p.c !== G.mgr.club) e.push(['kulup', t('Kulübüne git: {0}', esc(G.clubs[p.c].n))]);
    if (p.na[0]) e.push(['ulke', t('{0} oyuncuları', esc(CM.ulke(p.na[0])))]);
    return e;
  }
  function oyuncuEylem(p, k) {
    const kabul = teklifBul(p, ['kabul']);
    if (k === 'tl') { p.tl = p.tl ? 0 : 1; degisti = true; bildir(p.tl ? t('Transfer listesine kondu.') : t('Listeden çıkarıldı.')); return yenile(); }
    if (k === 'soz') return git('pazarlik', { tur: 'soz', pid: p.id, oid: kabul ? kabul.id : 0 });
    if (k === 'teklif' || k === 'pza') return git('pazarlik', { tur: 'alis', pid: p.id });
    if (k === 'tak') { const i = CM.benim().tac.xi.indexOf(p.id); takSec = i >= 0 ? { tur: 'xi', i } : null; return git('taktik'); }
    if (k === 'kulup') return git('kulup', p.c);
    if (k === 'akyuk') { CM.akYukselt(p); degisti = true; bildir(t('{0} A takıma yükseldi.', p.n)); return yenile(); }
    if (k === 'aku19') { CM.akGonder(p); degisti = true; bildir(t('{0} U19 takımına gönderildi.', p.n)); return yenile(); }
    if (k === 'akbir') { CM.akBirak(p); degisti = true; bildir(t('{0} altyapıdan ayrıldı.', p.n)); kadroSekme = 'U19'; return git('kadro'); }
    if (k === 'ulke') return git('ulke', p.na[0]);
    if (k === 'birak') {
      const kalan = Math.max(0, CM.gunFark(G.date, p.ce || G.date) / 7); const tz = Math.round(p.w * kalan * .5);
      modal(t('Serbest bırak'), t('{0} serbest bırakılsın mı? Sözleşme tazminatı: {1}', esc(p.n), `<b>${CM.para(tz)}</b>`), [[t('Vazgeç')], [t('Serbest bırak'), () => { CM.serbestBirak(p.id); degisti = true; bildir(t('{0} serbest bırakıldı.', p.n)); git('kadro'); }, 'kirmizi']]);
    }
  }
  const ortP = p => p.ss.a ? (p.ss.r / p.ss.a).toFixed(2) : '-';
  E.oyuncu = function (id) {
    const p = G.players[id]; if (!p) return t('Oyuncu bulunamadı');
    const benim = p.c === G.mgr.club; const val = CM.deger(p); const c = G.clubs[p.c];
    serit(esc(p.n), `${CM.pt(p.po[0])}${p.po[1] ? ' / ' + CM.pt(p.po[1]) : ''} · ${c ? `<a data-k="${c.id}">${esc(c.n)}</a>` : p.emekli ? t('Emekli') : t('Serbest oyuncu')} · ${ulkeLink(p.na[0])}`, p.c > 0 ? p.c : G.mgr.club);
    const ey = oyuncuEylemleri(p);
    const ust = `<div class="oy-ust"><div class="sekmeler ic">${OYUNCU_SEKME.map(([k, a]) => `<button class="sekme ${k === oyuncuSekme ? 'on' : ''}" data-os="${k}">${t(a)}</button>`).join('')}</div>
      <select id="oEylem" class="eylem-sec"><option value="">☰ ${t('Eylemler')}</option>${ey.map(([k, a]) => `<option value="${k}">${a}</option>`).join('')}</select></div>`;
    const harita = () => CM.POS_SIRA.map(pos => { const s = CM.DIZILIS['4-4-2'].concat(CM.DIZILIS['4-2-3-1'], CM.DIZILIS['3-5-2']).find(x => x[0] === pos); const r = CM.posRating(p, pos) / Math.max(1, CM.posRating(p, p.po[0])); return `<i class="mh ${r > .97 ? 'n' : r > .85 ? 'i' : r > .7 ? 'o' : 'z'}" style="left:${s[1]}%;bottom:${s[2] + 2}%" title="${CM.pt(pos)}">${CM.pk(pos)}</i>`; }).join('');
    const oz = CM.ATTR_GRUP.filter(([g]) => g !== 'Kaleci' || p.po[0] === 'GK').map(([g, list]) => `<div class="grup"><b>${t(g)}</b>${list.map(a => { const v = CM.at(p, a); return `<div class="s"><span>${CM.oa(a)}</span><span class="v ${vRenk(v)}">${v}</span></div>`; }).join('')}</div>`).join('');
    const kalanAy = p.ce ? Math.max(0, Math.round(CM.gunFark(G.date, p.ce) / 30.4)) : 0;
    let govde = '';
    if (oyuncuSekme === 'kisisel') {
      govde = `<div class="oyuncu-ust">
        <div class="panel"><div class="panel-bas">${t('Kişisel bilgiler')}</div>
          <table class="bilgi"><tr><th>${t('Kulüp')}</th><td>${p.c > 0 ? kulupLink(p.c) : p.emekli ? t('Emekli') : t('Serbest oyuncu')}</td></tr><tr><th>${t('Yaş')}</th><td>${yasOf(p)} <span class="soluk">(${p.b || '?'})</span></td></tr>
          <tr><th>${t('Uyruk')}</th><td>${p.na.map(ulkeLink).join(' / ')}</td></tr><tr><th>${t('Mevki')}</th><td>${p.po.map(CM.pt).join(', ')}</td></tr><tr><th>${t('Boy')}</th><td>${p.h ? p.h + ' cm' : '-'}</td></tr><tr><th>${t('Ayak')}</th><td>${p.f === 'L' ? t('Sol') : p.f === 'B' ? t('İki ayak') : t('Sağ')}</td></tr>
          <tr><th>${t('Kondisyon')}</th><td>${bar(p.fit)} ${Math.round(p.fit)}%</td></tr><tr><th>${t('Moral')}</th><td>${moralAd(p.mor)}</td></tr>
          ${p.inj > 0 ? `<tr><th>${t('Sakatlık')}</th><td class="kotu">${t('{0} gün', p.inj)}</td></tr>` : ''}${p.sus > 0 ? `<tr><th>${t('Ceza')}</th><td class="uyari">${t('{0} maç', p.sus)}</td></tr>` : ''}</table></div>
        <div class="panel"><div class="panel-bas">${t('Özet')}</div>
          <table class="bilgi"><tr><th>${t('Değer')}</th><td class="altin"><b>${CM.para(val)}</b></td></tr><tr><th>${t('Yetenek')}</th><td>${yildiz(CM.clamp((p.ca - 40) / 30, .5, 5))}</td></tr>${benim || p.gen ? `<tr><th>${t('Potansiyel')}</th><td>${yildiz(CM.clamp((p.pa - 40) / 30, .5, 5))}</td></tr>` : ''}
          <tr><th>${t('Maaş')}</th><td>${CM.maasYaz(p.w, true)}</td></tr><tr><th>${t('Sözleşme bitişi')}</th><td>${p.ce || '-'}</td></tr>
          <tr><th>${t('Bu sezon')}</th><td>${t('{0} maç, {1} gol, {2} asist', p.ss.a, p.ss.g, p.ss.as)} · ${t('ort.')} ${ortP(p)}</td></tr>${p.tl ? `<tr><th>${t('Durum')}</th><td class="uyari">${t('Transfer listesinde')}</td></tr>` : ''}</table></div>
        <div class="panel"><div class="panel-bas">${t('Mevkiler')}</div><div class="mini-saha">${harita()}</div></div></div>`;
    } else if (oyuncuSekme === 'ozellik') {
      govde = `<div class="oz-duzen"><div class="panel"><div class="panel-bas">${t('Özellikler')}</div><div class="oz">${oz}</div></div>
        <div class="panel"><div class="panel-bas">${t('Mevki uygunluğu')}</div><div class="mini-saha buyuk">${harita()}</div>
        <div class="lejant"><span class="mh n">●</span> ${t('Doğal')} <span class="mh i">●</span> ${t('Yetkin')} <span class="mh o">●</span> ${t('Vasat')} <span class="mh z">●</span> ${t('Zayıf')}</div></div></div>`;
    } else if (oyuncuSekme === 'sozlesme') {
      const tk = G.offers.filter(o => o.pid === p.id && o.durum !== 'iptal').slice(-6).reverse();
      govde = `<div class="izgara"><div class="panel"><div class="panel-bas">${t('Sözleşme')}</div><table class="bilgi">
        <tr><th>${t('Kulüp')}</th><td>${p.c > 0 ? kulupLink(p.c) : t('Serbest oyuncu')}</td></tr><tr><th>${t('Haftalık maaş')}</th><td><b>${CM.para(p.w)}</b></td></tr><tr><th>${t('Yıllık')}</th><td>${CM.para(p.w * 52)}</td></tr>
        <tr><th>${t('Sözleşme bitişi')}</th><td>${p.ce || '-'} ${p.ce ? `<span class="${kalanAy < 7 ? 'kotu' : 'soluk'}">(${t('{0} ay kaldı', kalanAy)})</span>` : ''}</td></tr>
        <tr><th>${t('Takımdaki rolü')}</th><td>${p.rol != null ? t(CM.ROLLER[p.rol]) : `<span class="soluk">${t('Belirlenmedi')}</span>`}</td></tr>
        <tr><th>${t('Transfer durumu')}</th><td>${p.tl ? `<span class="uyari">${t('Transfer listesinde')}</span>` : t('Satılık değil')}</td></tr>
        ${p.pay && p.payK ? `<tr><th>${t('Sonraki satıştan pay')}</th><td>%${p.pay} → ${kulupLink(p.payK)}</td></tr>` : ''}
        <tr><th>${t('Değer')}</th><td class="altin"><b>${CM.para(val)}</b></td></tr></table></div>
        <div class="panel p0"><div class="panel-bas">${t('Teklifler')}</div>${tk.length ? tablo([[t('Tarih'), o => CM.tarih(o.d, true)], [t('Kulüp'), o => kulupLink(o.to === p.c ? o.from : o.to)], [t('Bonservis'), o => CM.para(o.fee), null, 'n'], [t('Durum'), o => t({ bekle: 'Bekliyor', pazar: 'Görüşülüyor', kabul: 'Kabul edildi', red: 'Reddedildi', tamam: 'Tamamlandı' }[o.durum] || o.durum)]], tk) : `<p class="soluk pd">${t('Kayıt yok')}</p>`}</div></div>`;
    } else if (oyuncuSekme === 'istatistik') {
      const s = p.ss; const gm = s.a ? (s.g / s.a).toFixed(2) : '-';
      const kutu = (a, v) => `<div class="ist-kutu"><b>${v}</b><span>${a}</span></div>`;
      const kar = (p.kar || []).slice().reverse();
      govde = `<div class="panel"><div class="panel-bas">${t('Bu sezon')} · ${sezonAd(G.season)} ${p.c > 0 ? '· ' + esc(G.clubs[p.c].n) : ''}</div><div class="ist-kutular">${kutu(t('Maç'), s.a)}${kutu(t('Gol'), s.g)}${kutu(t('Asist'), s.as)}${kutu(t('Ort. puan'), ortP(p))}${kutu(t('Maçın adamı'), s.mom || 0)}${kutu(t('Gol / maç'), gm)}${kutu(t('Sarı kart'), s.y || 0)}${kutu(t('Kırmızı kart'), s.k || 0)}</div></div>
        <div class="panel p0"><div class="panel-bas">${t('Önceki sezonlar')}</div><table><thead><tr><th>${t('Sezon')}</th><th>${t('Kulüp')}</th><th class="n">${t('Maç')}</th><th class="n">${t('Gol')}</th><th class="n">${t('Asist')}</th><th class="n">${t('Ort')}</th></tr></thead><tbody>
        ${kar.map(k => `<tr><td>${sezonAd(k[0])}</td><td>${takimAd(k[1])}</td><td class="n">${k[2]}</td><td class="n">${k[3]}</td><td class="n">${k[4]}</td><td class="n">${k[5]}</td></tr>`).join('')}
        ${p.s && p.s[0] ? `<tr><td>2025/26</td><td class="soluk">${t('gerçek veri')}</td><td class="n">${p.s[0]}</td><td class="n">${p.s[1]}</td><td class="n">${p.s[2]}</td><td class="n">-</td></tr>` : ''}
        ${!kar.length && !(p.s && p.s[0]) ? `<tr><td colspan="6" class="soluk">${t('Kayıt yok')}</td></tr>` : ''}</tbody></table><p class="soluk pd">${t('Tüm kariyer için Özgeçmiş sekmesine bakın.')}</p></div>`;
    } else {
      govde = `<div id="oGecmis"><div class="panel"><p class="soluk">${t('Yükleniyor…')}</p></div></div>`;
    }
    return ust + govde;
  };
  function ozgecmisHtml(p) {
    const V = window.CM_GECMIS || { t: {}, p: {}, tr: {} };
    const satir = [];
    if (p.c > 0 || p.ss.a) satir.push({ s: G.season, c: p.c, a: p.ss.a, g: p.ss.g, as: p.ss.as, r: ortP(p), sur: 1 });
    for (const k of (p.kar || []).slice().reverse()) satir.push({ s: k[0], c: k[1], a: k[2], g: k[3], as: k[4], r: k[5] });
    for (const k of (V.p[p.id] || [])) if (k[0] < 2026) satir.push({ s: k[0], c: k[1], a: k[2], g: k[3], as: k[4], r: '-' });
    const top = satir.reduce((x, r) => (x.a += r.a, x.g += r.g, x.as += r.as, x), { a: 0, g: 0, as: 0 });
    const kulupler = [...new Set(satir.map(r => r.c))].length;
    const trs = [];
    for (const h of G.hist.filter(x => x.pid === p.id).slice().reverse()) trs.push({ d: h.d.slice(0, 7), f: h.from, to: h.to, fee: h.fee, k: 0 });
    for (const x of (V.tr[p.id] || [])) trs.push({ d: x[0], f: x[1], to: x[2], fee: x[3], k: x[4] });
    return `<div class="ist-kutular panel">${[[t('Kariyer maçı'), top.a], [t('Kariyer golü'), top.g], [t('Kariyer asisti'), top.as], [t('Kulüp sayısı'), kulupler], [t('Transfer sayısı'), trs.filter(x => !x.k).length]].map(([a, v]) => `<div class="ist-kutu"><b>${v}</b><span>${a}</span></div>`).join('')}</div>
      <div class="izgara oz-gecmis"><div class="panel p0"><div class="panel-bas">${t('Kulüp kariyeri')}</div><div class="tak-kaydir"><table><thead><tr><th>${t('Sezon')}</th><th>${t('Kulüp')}</th><th class="n">${t('Maç')}</th><th class="n">${t('Gol')}</th><th class="n">${t('Asist')}</th><th class="n">${t('Ort')}</th></tr></thead><tbody>
        ${satir.map(r => `<tr class="${r.sur ? 'sur' : ''}"><td>${sezonAd(r.s)}${r.sur ? ' <span class="altin">●</span>' : ''}</td><td>${takimAd(r.c)}</td><td class="n">${r.a}</td><td class="n">${r.g}</td><td class="n">${r.as}</td><td class="n">${r.r}</td></tr>`).join('') || `<tr><td colspan="6" class="soluk">${t('Kayıt yok')}</td></tr>`}
        <tr class="toplam"><td colspan="2"><b>${t('Toplam')}</b></td><td class="n"><b>${top.a}</b></td><td class="n"><b>${top.g}</b></td><td class="n"><b>${top.as}</b></td><td></td></tr></tbody></table></div></div>
      <div class="panel p0"><div class="panel-bas">${t('Transfer geçmişi')}</div><div class="tak-kaydir"><table><thead><tr><th>${t('Tarih')}</th><th>${t('Nereden')}</th><th>${t('Nereye')}</th><th class="n">${t('Bedel')}</th></tr></thead><tbody>
        ${trs.map(x => `<tr><td>${x.d}</td><td>${takimAd(x.f)}</td><td>${takimAd(x.to)}</td><td class="n">${x.k ? `<span class="soluk">${t('Kiralık')}</span>` : x.fee ? CM.para(x.fee) : t('Bedelsiz')}</td></tr>`).join('') || `<tr><td colspan="4" class="soluk">${t('Kayıt yok')}</td></tr>`}</tbody></table></div></div></div>
      <p class="soluk">${t('Geçmiş sezonlar Transfermarkt kaynaklı açık veriden (2010-2026), sonraki sezonlar oyunda oynadıklarınızdan gelir.')}</p>`;
  }
  E.oyuncu_bagla = function (id) {
    teklifButonlari(); const p = G.players[id]; if (!p) return;
    $$('[data-os]').forEach(b => b.onclick = () => { oyuncuSekme = b.dataset.os; CM.ses.tik(); yenile(); });
    $('#oEylem').onchange = e => { const k = e.target.value; e.target.value = ''; if (k) oyuncuEylem(p, k); };
    if (oyuncuSekme === 'ozgecmis') gecmisYukle(() => { const el = $('#oGecmis'); if (el && suanki && suanki[0] === 'oyuncu' && suanki[1] === id) el.innerHTML = ozgecmisHtml(p); });
  };

  /* ================= ÜLKE: o ülkenin futbolcuları ================= */
  let ulkeMvk = '';
  E.ulke = function (ad) {
    const L = G.leagues.filter(l => l.cn === ad).sort((a, b) => a.lvl - b.lvl);
    const ps = Object.values(G.players).filter(p => !p.emekli && !p.ak && p.na.includes(ad) && (!ulkeMvk || p.po.includes(ulkeMvk)));
    const yurtici = ps.filter(p => p.c > 0 && G.clubs[p.c].cn === ad).length;
    serit(esc(CM.ulke(ad)), t('{0} futbolcu · {1} yurt içinde, {2} yurt dışında', ps.length, yurtici, ps.length - yurtici));
    return `<div class="izgara"><div class="panel"><div class="panel-bas">${t('Ligler')}</div>${L.map(l => `<div class="satir"><a data-l="${l.id}">${esc(l.n)}</a> <span class="soluk">${t('{0}. seviye', l.lvl)} · ${t('{0} takım', l.clubs.length)}</span></div>`).join('') || `<p class="soluk">${t('Bu ülkenin ligi oyunda yok.')}</p>`}</div>
      <div class="panel"><div class="panel-bas">${t('Süzgeç')}</div><div class="satir"><span class="et">${t('Mevki')}</span><select id="uMvk"><option value="">${t('Tüm mevkiler')}</option>${CM.POS_SIRA.map(x => `<option value="${x}" ${x === ulkeMvk ? 'selected' : ''}>${CM.pt(x)}</option>`).join('')}</select></div>
      <p class="soluk">${t('En iyi 300 oyuncu yetenek sırasına göre listelenir.')}</p></div></div>
      <div class="panel p0"><div class="panel-bas">${t('Futbolcular')}</div>${tablo(oyuncuKolonlari(0, { kulup: true }), ps.sort((a, b) => b.ca - a.ca).slice(0, 300), { tik: p => p.id, tikla: x => git('oyuncu', +x) })}</div>`;
  };
  E.ulke_bagla = () => { $('#uMvk').onchange = e => { ulkeMvk = e.target.value; yenile(); }; };

  /* ================= PAZARLIK EKRANLARI ================= */
  const yuv25 = x => Math.max(25000, Math.round(x / 25000) * 25000);
  const yuv50 = x => Math.max(50, Math.round(x / 50) * 50);
  const sabirHtml = (n, baslik) => `<div class="sabir"><span>${baslik}</span><div>${[0, 1, 2, 3].map(i => `<i class="${i < n ? 'dolu' : ''} ${n <= 1 ? 'az' : ''}"></i>`).join('')}</div></div>`;
  const pzrLog = x => `<div class="pzr-log" id="pzLog">${(x.log || []).map(l => `<div class="pl ${l.k}"><span>${esc(CM.tf(l.m))}${l.d ? `<small>${CM.tarih(l.d, true)}</small>` : ''}</span></div>`).join('')}</div>`;
  /* hızlı para seçimi: seçilen değer yanındaki kutuya yazılır */
  const paraSec = (hedef, sec) => `<select class="para-sec" data-hedef="${hedef}"><option value="">${t('Hızlı seç')} ▾</option>${sec.filter(x => x).map(([a, v]) => `<option value="${v}">${a} — ${CM.para(v)}</option>`).join('')}</select>`;
  CM.paraSec = paraSec;
  function pzKart(p, ek) {
    const c = G.clubs[p.c]; const kp = CM.ATTR.map(a => [a, CM.at(p, a)]).sort((a, b) => b[1] - a[1]).slice(0, 6);
    return `<div class="panel pz-kart"><div class="pz-kimlik">${c ? `<a data-k="${c.id}">${CM.arma(c, 54)}</a>` : ''}<div><a data-o="${p.id}" class="pz-ad">${esc(p.n)}</a><div class="soluk">${p.po.map(CM.pt).join(', ')}</div><div>${t('Yaş')} ${yasOf(p)} · ${ulkeLink(p.na[0])}</div></div></div>
      <table class="bilgi"><tr><th>${t('Kulüp')}</th><td>${p.c > 0 ? kulupLink(p.c) : t('Serbest oyuncu')}</td></tr><tr><th>${t('Değer')}</th><td class="altin"><b>${CM.para(CM.deger(p))}</b></td></tr>
      <tr><th>${t('Yetenek')}</th><td>${yildiz(CM.clamp((p.ca - 40) / 30, .5, 5))}</td></tr><tr><th>${t('Maaş')}</th><td>${CM.maasYaz(p.w, true)}</td></tr><tr><th>${t('Sözleşme bitişi')}</th><td>${p.ce || '-'}</td></tr>
      <tr><th>${t('Bu sezon')}</th><td>${t('{0} maç, {1} gol, {2} asist', p.ss.a, p.ss.g, p.ss.as)}</td></tr><tr><th>${t('Moral')}</th><td>${moralAd(p.mor)}</td></tr>${ek || ''}</table>
      <div class="alt-baslik">${t('Öne çıkan özellikler')}</div><div class="oz kucuk-oz">${kp.map(([a, v]) => `<div class="s"><span>${CM.oa(a)}</span><span class="v ${vRenk(v)}">${v}</span></div>`).join('')}</div></div>`;
  }
  const ozetSatir = (a, v, cls) => `<tr><th>${a}</th><td class="n ${cls || ''}">${v}</td></tr>`;
  E.pazarlik = function (a) {
    if (!a) return '';
    if (a.tur === 'alis') {
      if (!a.oid) { const r = CM.alisBaslat(a.pid); if (r.hata) { serit(t('Transfer görüşmesi'), ''); return `<div class="panel"><p class="kotu">${esc(CM.tf(r.hata))}</p><button class="btn" data-o="${a.pid}">${t('Oyuncu profili')}</button></div>`; } a.oid = r.o.id; }
      const o = G.offers.find(x => x.id === a.oid);
      if (o && o.durum === 'kabul') { a.tur = 'soz'; return E.pazarlik(a); }
      return pzAlis(a, o);
    }
    if (a.tur === 'satis') return pzSatis(a, G.offers.find(x => x.id === a.oid));
    return pzSoz(a);
  };
  function pzAlis(a, o) {
    const p = G.players[o.pid], sat = G.clubs[o.from], me = CM.benim(), val = CM.deger(p); const acik = o.durum === 'pazar';
    if (o.tahmin == null) o.tahmin = Math.round(o.min * (.88 + Math.random() * .24) / 25000) * 25000;
    serit(t('Transfer görüşmesi: {0}', esc(p.n)), `<a data-k="${sat.id}">${esc(sat.n)}</a> · ${t('Bonservis pazarlığı')}`, sat.id);
    const onem = CM.kadro(sat.id).slice().sort((x, y) => y.ca - x.ca).findIndex(q => q.id === p.id) + 1;
    const ayni = CM.kadro(sat.id).filter(q => q.po[0] === p.po[0]).length;
    const ek = `<tr><th>${t('Kulüpteki yeri')}</th><td>${onem <= 3 ? `<span class="kotu">${t('Kilit oyuncu (kadroda {0}.)', onem)}</span>` : onem <= 11 ? t('İlk 11 oyuncusu (kadroda {0}.)', onem) : t('Yedek / rotasyon (kadroda {0}.)', onem)}</td></tr>
      <tr><th>${t('Aynı mevkide')}</th><td>${t('{0} oyuncu', ayni)}</td></tr><tr><th>${t('Kulübün mali durumu')}</th><td>${sat.bal < 0 ? `<span class="iyi">${t('Borçlu – satmaya hevesli')}</span>` : sat.bal > 50e6 ? t('Güçlü') : t('Normal')}</td></tr>
      ${sat.lg === me.lg ? `<tr><th></th><td class="uyari">${t('Ligdeki rakibinize satmak istemezler')}</td></tr>` : ''}${p.tl ? `<tr><th></th><td class="iyi">${t('Transfer listesinde')}</td></tr>` : ''}`;
    const tahminiMaas = CM.maasTalebi(p, me); const yil = yasOf(p) <= 29 ? 4 : 3;
    const sec = [[t('Değerin %70\'i'), yuv25(val * .7)], [t('Değerin %85\'i'), yuv25(val * .85)], [t('Değeri'), yuv25(val)], [t('Değerin %115\'i'), yuv25(val * 1.15)], [t('Değerin %130\'u'), yuv25(val * 1.3)], [t('Değerin %150\'si'), yuv25(val * 1.5)],
      o.karsi ? [t('Kulübün karşı teklifi'), o.karsi] : null, o.son ? [t('Son teklifiniz +%5'), yuv25(o.son * 1.05)] : null, [t('Gözlemci tahmini'), o.tahmin], [t('Tüm transfer bütçesi'), Math.floor(me.tb / 25000) * 25000]];
    return `<div class="pz-ekran">${pzKart(p, ek)}
      <div class="panel pz-orta"><div class="panel-bas pz-bas">${t('Görüşme')} ${sabirHtml(Math.max(0, o.sabir), t('Kulübün sabrı'))}</div>${pzrLog(o)}
        <div class="pz-ipucu">🔎 ${t('Gözlemcinizin tahmini: kulüp yaklaşık {0} civarında bir rakama ikna olur.', `<b>${CM.para(o.tahmin)}</b>`)}</div></div>
      <div class="panel pz-sag"><div class="panel-bas">${t('Teklifiniz')}</div>
      ${acik ? `<div class="pz-alan"><label>${t('Bonservis (€)')}</label><div class="satir"><input type="number" id="pzFee" step="25000" value="${o.karsi || o.son || val}">${paraSec('pzFee', sec)}</div></div>
        <div class="pz-alan"><label>${t('Sonraki satıştan pay')}</label><select id="pzPay">${[0, 10, 15, 20, 25, 30].map(v => `<option value="${v}" ${v === (o.pay || 0) ? 'selected' : ''}>${v ? '%' + v : t('Yok')}</option>`).join('')}</select><div class="soluk kucuk">${t('Satıcı kulübe oyuncunun ileride satışından pay vermek bonservisi düşürür.')}</div></div>
        <div class="alt-baslik">${t('Anlaşma özeti')}</div><table class="bilgi pz-ozet" id="pzOzet"></table>
        ${CM.transferAcik() ? '' : `<p class="kotu">${t('Transfer dönemi kapalı!')}</p>`}
        <div class="pz-dugme"><button class="btn ana buyuk" id="pzGonder">${t('Teklif gönder')}</button>${o.karsi ? `<button class="btn yesil" id="pzKarsiKabul">${t('Karşı teklifi kabul et')} (${CM.para(o.karsi)})</button>` : ''}<button class="btn kirmizi" id="pzCekil">${t('Görüşmeden çekil')}</button></div>`
      : `<p>${o.durum === 'red' ? `<span class="kotu">${t('Kulüp görüşmeleri kesti.')}</span>` : o.durum === 'tamam' ? `<span class="iyi">${t('Transfer tamamlandı.')}</span>` : t('Görüşme sona erdi.')}</p>`}
      <div class="pz-dugme"><button class="btn" data-o="${p.id}">${t('Oyuncu profili')}</button><button class="btn" data-git="#transfer:teklif">${t('Teklifler')}</button></div>
      <div class="soluk kucuk">${t('Tahmini maaş talebi')}: ${CM.maasYaz(tahminiMaas)} · ${t('{0} yıl', yil)}</div></div></div>`;
  }
  function pzSatis(a, o) {
    if (!o) return '';
    CM.satisHazirla(o); const p = G.players[o.pid], al = G.clubs[o.to], val = CM.deger(p), me = CM.benim(); const acik = o.durum === 'bekle';
    serit(t('Satış görüşmesi: {0}', esc(p.n)), `<a data-k="${al.id}">${esc(al.n)}</a> · ${t('Satış pazarlığı')}`, al.id);
    const sira = CM.kadro(me.id).slice().sort((x, y) => y.ca - x.ca).findIndex(q => q.id === p.id) + 1;
    const ayni = CM.kadro(me.id).filter(q => q.id !== p.id && q.po.includes(p.po[0])).length;
    const ek = `<tr><th>${t('Kadronuzdaki yeri')}</th><td>${t('Kadroda {0}.', sira)}</td></tr><tr><th>${t('Yerine oynayabilecek')}</th><td class="${ayni ? '' : 'kotu'}">${t('{0} oyuncu', ayni)}</td></tr>
      <tr><th>${t('Alıcı kulüp')}</th><td>${kulupLink(al.id)} ${repYildiz(al.rep)}</td></tr>${p.pay && p.payK ? `<tr><th>${t('Sonraki satıştan pay')}</th><td class="uyari">%${p.pay} → ${esc(G.clubs[p.payK].n)}</td></tr>` : ''}`;
    const sec = [[t('Teklif +%10'), yuv25(o.fee * 1.1)], [t('Teklif +%20'), yuv25(o.fee * 1.2)], [t('Teklif +%35'), yuv25(o.fee * 1.35)], [t('Teklif +%50'), yuv25(o.fee * 1.5)], [t('Değeri'), yuv25(val)], [t('Değerin %125\'i'), yuv25(val * 1.25)], [t('Değerin %150\'si'), yuv25(val * 1.5)]];
    return `<div class="pz-ekran">${pzKart(p, ek)}
      <div class="panel pz-orta"><div class="panel-bas pz-bas">${t('Görüşme')} ${sabirHtml(Math.max(0, o.sabir), t('Alıcının sabrı'))}</div>${pzrLog(o)}</div>
      <div class="panel pz-sag"><div class="panel-bas">${t('Masadaki teklif')}: <span class="altin">${CM.para(o.fee)}</span></div>
      ${acik ? `<div class="pz-alan"><label>${t('İstediğiniz bonservis (€)')}</label><div class="satir"><input type="number" id="pzFee" step="25000" value="${yuv25(o.fee * 1.2)}">${paraSec('pzFee', sec)}</div></div>
        <div class="alt-baslik">${t('Anlaşma özeti')}</div><table class="bilgi pz-ozet" id="pzOzet"></table>
        <div class="pz-dugme"><button class="btn ana buyuk" id="pzKarsi">${t('Karşı teklif gönder')}</button><button class="btn yesil" id="pzSatKabul">${t('Kabul et ({0})', CM.para(o.fee))}</button><button class="btn kirmizi" id="pzSatRed">${t('Reddet')}</button></div>`
      : `<p>${o.durum === 'tamam' ? `<span class="iyi">${t('Oyuncu satıldı.')}</span>` : t('Görüşme sona erdi.')}</p>`}
      <div class="pz-dugme"><button class="btn" data-o="${p.id}">${t('Oyuncu profili')}</button><button class="btn" data-git="#transfer:teklif">${t('Teklifler')}</button></div></div></div>`;
  }
  function pzSoz(a) {
    const p = G.players[a.pid], me = CM.benim();
    let s = a.s; if (!s) { const r = CM.sozBaslat(a.pid, a.oid); if (r.hata) { serit(t('Sözleşme görüşmesi: {0}', esc(p.n)), ''); return `<div class="panel"><p class="kotu">${esc(CM.tf(r.hata))}</p><button class="btn" data-o="${p.id}">${t('Oyuncu profili')}</button></div>`; } s = a.s = r.s; }
    const acik = G.soz && G.soz[a.pid] === s; const o = a.oid ? G.offers.find(x => x.id === a.oid) : null;
    if (a.yen == null) a.yen = p.c === me.id; const yas = yasOf(p); const bekR = CM.pzBeklenenRol(p); const son = s.tk || {}; const yenileme = a.yen;
    serit(t('Sözleşme görüşmesi: {0}', esc(p.n)), yenileme ? t('Sözleşme yenileme') : o ? t('Transfer · bonservis {0} kabul edildi', CM.para(o.fee)) : t('Serbest oyuncu'), p.c > 0 ? p.c : me.id);
    const toplam = CM.kadro(me.id).reduce((x, q) => x + q.w, 0) - (yenileme ? p.w : 0);
    const talep = CM.sozGerekli(p, { rol: bekR, yil: yas <= 29 ? 4 : yas <= 32 ? 3 : 2, bonus: 0 }, s.r);
    const roller = CM.ROLLER.map((r, i) => i === 4 && yas > 21 ? '' : `<option value="${i}" ${i === (son.rol != null ? son.rol : bekR) ? 'selected' : ''}>${t(r)}${i === bekR ? ' ★' : ''}</option>`).join('');
    const yil0 = s.karsi ? s.karsi.yil : son.yil || (yas <= 29 ? 4 : yas <= 32 ? 3 : 2);
    const ek = `<tr><th>${t('Beklediği rol')}</th><td>${t(CM.ROLLER[bekR])}</td></tr><tr><th>${t('Tercih ettiği süre')}</th><td>${t('{0} yıl', yas <= 29 ? 4 : yas <= 32 ? 3 : 2)}</td></tr>${o ? `<tr><th>${t('Bonservis')}</th><td class="altin">${CM.para(o.fee)}</td></tr>` : ''}`;
    const msec = [[t('Talebin %80\'i'), yuv50(talep * .8)], [t('Talebin %90\'ı'), yuv50(talep * .9)], [t('Talebi'), yuv50(talep)], [t('Talebin %110\'u'), yuv50(talep * 1.1)], p.w ? [t('Mevcut maaşı'), p.w] : null, p.w ? [t('Mevcut maaş +%10'), yuv50(p.w * 1.1)] : null, p.w ? [t('Mevcut maaş +%25'), yuv50(p.w * 1.25)] : null, s.karsi ? [t('Oyuncunun son talebi'), s.karsi.maas] : null, [t('Kalan maaş bütçesi'), Math.max(50, Math.floor((me.wb - toplam) / 50) * 50)]];
    const bsec = [[t('İmza parası yok'), 0], [t('Küçük'), 100000], [t('Orta'), 250000], [t('İyi'), 500000], [t('Cömert'), 1e6], [t('Büyük'), 2.5e6], [t('Çok büyük'), 5e6], [t('Yıldız seviyesi'), 10e6]].filter(([, v]) => v <= me.tb);
    return `<div class="pz-ekran">${pzKart(p, ek)}
      <div class="panel pz-orta"><div class="panel-bas pz-bas">${t('Görüşme')} ${sabirHtml(Math.max(0, s.sabir), t('Oyuncunun sabrı'))}</div>${pzrLog(s)}
        <div class="pz-ipucu">💡 ${t('Daha önemli bir rol vaat etmek maaş talebini düşürür; imza parası (transfer bütçesinden) da haftalık talebi azaltır. ★ oyuncunun beklediği rol.')}</div></div>
      <div class="panel pz-sag"><div class="panel-bas">${t('Sözleşme teklifiniz')}</div>
      ${acik ? `<div class="pz-alan"><label>${t('Haftalık maaş (€)')}</label><div class="satir"><input type="number" id="pzMaas" step="500" value="${s.karsi ? s.karsi.maas : son.maas || yuv50(talep * .9)}">${paraSec('pzMaas', msec)}</div></div>
        <div class="pz-alan"><label>${t('Süre')}</label><select id="pzYil">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === yil0 ? 'selected' : ''}>${t('{0} yıl', y)}</option>`).join('')}</select></div>
        <div class="pz-alan"><label>${t('İmza parası (€)')}</label><div class="satir"><input type="number" id="pzBonus" step="50000" value="${son.bonus || 0}">${paraSec('pzBonus', bsec)}</div></div>
        <div class="pz-alan"><label>${t('Takımdaki rolü')}</label><select id="pzRol">${roller}</select></div>
        <div class="alt-baslik">${t('Anlaşma özeti')}</div><table class="bilgi pz-ozet" id="pzOzet"></table>
        <div class="pz-dugme"><button class="btn ana buyuk" id="pzSozGonder">${t('Teklif et')}</button>${s.karsi ? `<button class="btn yesil" id="pzTalep">${t('Talebini kabul et')}: ${CM.para(s.karsi.maas)} · ${t('{0} yıl', s.karsi.yil)}</button>` : ''}</div>`
      : `<p>${s.bitti === 'kabul' ? `<span class="iyi">${yenileme ? t('Sözleşme imzalandı.') : t('{0} kulübünüze katıldı!', esc(p.n))}</span>` : `<span class="kotu">${t('Görüşmeler çöktü.')}</span>`}</p>`}
      <div class="pz-dugme"><button class="btn" data-o="${p.id}">${t('Oyuncu profili')}</button></div>
      <div class="soluk kucuk">${t('Maaş bütçesi')}: ${CM.para(toplam)} / ${CM.para(me.wb)} · ${t('Transfer bütçeniz')}: ${CM.para(me.tb)}</div></div></div>`;
  }
  E.pazarlik_bagla = function (a) {
    const l = $('#pzLog'); if (l) l.scrollTop = l.scrollHeight;
    const me = CM.benim(); const sayi = id => Math.max(0, Math.round(+($('#' + id) || {}).value || 0));
    const b = (s, fn) => { const e = $(s); if (e) e.onclick = fn; };
    const ozet = html => { const z = $('#pzOzet'); if (z) z.innerHTML = html; };
    if (!a) return;
    if (a.tur === 'alis') {
      const o = G.offers.find(x => x.id === a.oid); if (!o) return; const p = G.players[o.pid];
      const guncelle = () => { const fee = sayi('pzFee'), pay = +$('#pzPay').value; const tm = CM.maasTalebi(p, me); const yil = yasOf(p) <= 29 ? 4 : 3;
        ozet(ozetSatir(t('Bonservis'), CM.para(fee)) + (pay ? ozetSatir(t('Sonraki satıştan pay'), '%' + pay) : '') + ozetSatir(t('Değerine göre'), `${Math.round(fee / Math.max(1, CM.deger(p)) * 100)}%`) + ozetSatir(t('Bütçede kalan'), CM.para(me.tb - fee), me.tb - fee < 0 ? 'kotu' : '') + ozetSatir(t('Tahmini toplam maliyet ({0} yıl maaşla)', yil), CM.para(fee + tm * 52 * yil), 'altin')); };
      const gonder = fee => { const r = CM.alisTeklif(o, fee, +$('#pzPay').value); if (r.hata) return bildir(CM.tf(r.hata)); degisti = true; if (r.sonuc === 'kabul') bildir(t('{0} teklifinizi kabul etti', G.clubs[o.from].n)); yenile(); };
      if ($('#pzFee')) { $('#pzFee').oninput = guncelle; $('#pzPay').onchange = guncelle; guncelle(); }
      b('#pzGonder', () => gonder(sayi('pzFee'))); b('#pzKarsiKabul', () => gonder(o.karsi));
      b('#pzCekil', () => { CM.alisVazgec(o); degisti = true; yenile(); });
    } else if (a.tur === 'satis') {
      const o = G.offers.find(x => x.id === a.oid); if (!o) return; const p = G.players[o.pid];
      const guncelle = () => { const fee = sayi('pzFee'); const pay = p.pay && p.payK ? Math.round(fee * p.pay / 100) : 0;
        ozet(ozetSatir(t('İstediğiniz'), CM.para(fee)) + ozetSatir(t('Değerine göre'), `${Math.round(fee / Math.max(1, CM.deger(p)) * 100)}%`) + (pay ? ozetSatir(t('Sonraki satış payı'), '-' + CM.para(pay), 'kotu') : '') + ozetSatir(t('Kasaya girecek'), CM.para(fee - pay), 'altin') + ozetSatir(t('Maaştan tasarruf (yıllık)'), CM.para(p.w * 52), 'iyi')); };
      if ($('#pzFee')) { $('#pzFee').oninput = guncelle; guncelle(); }
      b('#pzKarsi', () => { const r = CM.satisKarsi(o, sayi('pzFee')); if (r.hata) return bildir(CM.tf(r.hata)); degisti = true; if (r.sonuc === 'satildi') bildir(t('Oyuncu satıldı.')); yenile(); });
      b('#pzSatKabul', () => { CM.teklifCevapla(o.id, true); degisti = true; bildir(t('Oyuncu satıldı.')); yenile(); });
      b('#pzSatRed', () => { CM.teklifCevapla(o.id, false); degisti = true; bildir(t('Teklif reddedildi.')); git('transfer'); });
    } else {
      const s = a.s; if (!s) return; const p = G.players[a.pid]; const o = a.oid ? G.offers.find(x => x.id === a.oid) : null;
      const guncelle = () => { if (!$('#pzMaas')) return; const m = sayi('pzMaas'), y = +$('#pzYil').value, bn = sayi('pzBonus'); const fee = o ? o.fee : 0;
        const toplam = CM.kadro(me.id).reduce((x, q) => x + q.w, 0) - (p.c === me.id ? p.w : 0); const yuzde = Math.round((toplam + m) / Math.max(1, me.wb) * 100);
        ozet(ozetSatir(t('Haftalık maaş'), CM.para(m)) + ozetSatir(t('Yıllık maaş'), CM.para(m * 52)) + ozetSatir(t('Sözleşme boyunca maaş'), CM.para(m * 52 * y)) + (bn ? ozetSatir(t('İmza parası'), CM.para(bn)) : '') + (fee ? ozetSatir(t('Bonservis'), CM.para(fee)) : '')
          + ozetSatir(t('Toplam maliyet'), CM.para(m * 52 * y + bn + fee), 'altin') + ozetSatir(t('Maaş bütçesi kullanımı'), `${bar(Math.min(yuzde, 100))} ${yuzde}%`, yuzde > 100 ? 'kotu' : '')); };
      ['pzMaas', 'pzBonus'].forEach(id => { const e = $('#' + id); if (e) e.oninput = guncelle; }); ['pzYil', 'pzRol'].forEach(id => { const e = $('#' + id); if (e) e.onchange = guncelle; }); guncelle();
      const gonder = () => { const tk = { maas: sayi('pzMaas'), yil: +$('#pzYil').value, bonus: sayi('pzBonus'), rol: +$('#pzRol').value }; s.tk = tk; const r = CM.sozTeklif(s, tk); if (r.hata) return bildir(CM.tf(r.hata)); degisti = true; if (r.sonuc === 'kabul') bildir(CM.tf(r.m)); yenile(); };
      b('#pzSozGonder', gonder); b('#pzTalep', () => { $('#pzMaas').value = s.karsi.maas; $('#pzYil').value = s.karsi.yil; gonder(); });
    }
  };

  /* ================= TAKTİK ================= */
  let takSec = null, okModu = false;
  function tacHazirla(tac) {
    if (!tac.tal) tac.tal = []; if (!tac.ok) tac.ok = []; if (!tac.dur) tac.dur = {};
    for (const k of ['tempo', 'gen']) if (tac[k] == null) tac[k] = 1;
  }
  const TAL_AD = { sut: 'Şut', pas: 'Pas', dri: 'Top sürme', sert: 'Müdahale', mrk: 'Markaj' };
  const KOSU = [['— seç —', null], ['Yok', 0], ['İleri koşu', [0, 18]], ['Çapraz içeri', 'ic'], ['Kanada aç', 'dis'], ['Geride kal', [0, -10]]];
  E.taktik = function () {
    const me = CM.benim(); const tac = me.tac; tacHazirla(tac);
    const slots = CM.slotlar(me); const g = CM.takimGuc(me.id);
    serit(t('Taktik'), `${tac.f}${tac.yer ? ' (' + t('özel') + ')' : ''} · ${t(CM.ZIHNIYET[tac.men])}`, me.id, 'takim', 'taktik');
    const sq = CM.kadro(me.id);
    const xiSet = new Set(tac.xi), subSet = new Set(tac.subs);
    const rezerv = sq.filter(p => !xiSet.has(p.id) && !subSet.has(p.id)).sort((a, b) => CM.POS_SIRA.indexOf(a.po[0]) - CM.POS_SIRA.indexOf(b.po[0]) || b.ca - a.ca);
    const satir = (p, etiket, tur, i, pos) => {
      const secili = takSec && takSec.tur === tur && (tur === 'res' ? takSec.id === (p && p.id) : takSec.i === i);
      const r = p && pos ? Math.round(CM.posRating(p, pos)) : null;
      return `<tr class="tik ${secili ? 'secili' : ''} ${tur}" data-tur="${tur}" data-i="${i}" ${p ? `data-id="${p.id}"` : ''}><td class="poz">${etiket}</td><td>${p ? esc(p.n) + (p.inj > 0 ? ' <span class="kotu">✚</span>' : '') + (p.sus > 0 ? ' <span class="uyari">■</span>' : '') + (tac.dur.kap === p.id ? ' <span class="kaptan" title="' + t('Kaptan') + '">C</span>' : '') : '<span class="soluk">—</span>'}</td>
        <td class="gizle-m soluk">${p ? mevki(p) : ''}</td><td class="n">${r != null ? `<span class="${r >= 75 ? 'iyi' : r >= 55 ? '' : 'kotu'}">${r}</span>` : ''}</td><td class="n">${p ? bar(p.fit) : ''}</td></tr>`;
    };
    const liste = `<table class="tak-liste"><thead><tr><th>${t('Mvk')}</th><th>${t('Oyuncu')}</th><th class="gizle-m">${t('Mevki')}</th><th class="n" title="${t('Mevki uygunluğu')}">${t('Uyg')}</th><th class="n">${t('Kond')}</th></tr></thead><tbody>
      ${slots.map((s, i) => satir(G.players[tac.xi[i]], CM.pk(s[0]), 'xi', i, s[0])).join('')}
      <tr class="ayrac"><td colspan="5">${t('Yedekler')}</td></tr>
      ${Array.from({ length: 7 }, (_, i) => satir(G.players[tac.subs[i]], 'Y' + (i + 1), 'sub', i, G.players[tac.subs[i]] && G.players[tac.subs[i]].po[0])).join('')}
      <tr class="ayrac"><td colspan="5">${t('Kadro dışı')}</td></tr>
      ${rezerv.map(p => satir(p, '', 'res', 0, p.po[0])).join('')}</tbody></table>`;
    let talPanel = `<p class="soluk">${t('Talimat vermek için sahada ya da listede bir ilk 11 oyuncusu seçin.')}</p>`;
    if (takSec && takSec.tur === 'xi' && G.players[tac.xi[takSec.i]]) {
      const i = takSec.i, p = G.players[tac.xi[i]], tl = tac.tal[i] || {};
      const tsel = (k, arr) => `<div class="satir"><span class="et">${t(TAL_AD[k])}</span><select data-tal="${k}">${arr.map((x, j) => `<option value="${j}" ${(tl[k] != null ? tl[k] : (k === 'mrk' ? 0 : 1)) === j ? 'selected' : ''}>${t(x)}</option>`).join('')}</select></div>`;
      talPanel = `<div class="tal-bas"><b>${esc(p.n)}</b> <span class="soluk">${CM.pt(slots[i][0])}</span></div>
        ${tsel('sut', CM.TAL.sut)}${tsel('pas', CM.TAL.pas)}${tsel('dri', CM.TAL.dri)}${tsel('sert', CM.TAL.sert)}${tsel('mrk', CM.TAL.mrk)}
        <div class="satir"><span class="et">${t('Koşu')}</span><select id="tKosu">${KOSU.map((k, j) => `<option value="${j}">${t(k[0])}</option>`).join('')}</select><button class="btn kucuk" id="tOkSil">${t('Oku sil')}</button></div>`;
    }
    const xiOyn = tac.xi.map(id => G.players[id]).filter(Boolean);
    const dsel = (k, ad) => `<div class="satir"><span class="et">${t(ad)}</span><select data-dur="${k}"><option value="">${t('Otomatik')}</option>${xiOyn.map(p => `<option value="${p.id}" ${tac.dur[k] === p.id ? 'selected' : ''}>${esc(p.n)}</option>`).join('')}</select></div>`;
    const kayitli = G.mgr.taktikler || [];
    return `<div class="taktik">
      <div class="panel tak-sol p0"><div class="panel-bas">${t('Kadro seçimi')} <span class="soluk kucuk-y">${t('İki oyuncuya sırayla tıklayarak yer değiştirin')}</span></div><div class="tak-kaydir">${liste}</div>
        <div class="satir pd"><button class="btn" id="tOto">${t('Otomatik seç')}</button><button class="btn" id="tTemizle">${t('Seçimi kaldır')}</button></div></div>
      <div class="tak-orta">
        <div class="arac-cubugu">${t('Diziliş')} <select id="tF">${Object.keys(CM.DIZILIS).map(f => `<option ${f === tac.f ? 'selected' : ''}>${f}</option>`).join('')}</select>
          <button class="btn ${okModu ? 'on' : ''}" id="tOkModu" title="${t('Oyuncudan sürükleyerek koşu yönü çizin')}">➚ ${t('Ok çiz')}</button><button class="btn" id="tSifir" title="${t('Konumları ve okları sıfırla')}">↺</button></div>
        <div class="saha ${okModu ? 'ok-modu' : ''}" id="saha">${sahaCizgileri()}<svg class="oklar" id="oklar"></svg>${slots.map((s, i) => { const p = G.players[tac.xi[i]]; const r = p ? CM.posRating(p, s[0]) : 0; return `<div class="pul ${takSec && takSec.tur === 'xi' && takSec.i === i ? 'secili' : ''} ${p && r < 55 ? 'zayif' : ''} ${!p ? 'bos' : ''}" data-s="${i}" style="left:${s[1]}%;bottom:${s[2]}%;--f:${me.col[0]};--y:${me.col[1] || '#fff'}"><div class="forma">${CM.pk(s[0])}</div><div class="ad">${p ? esc(p.n.split(' ').slice(-1)[0]) : '—'}</div></div>`; }).join('')}</div>
        <div class="guc-cubuk">${[['Hücum', g.att], ['Orta saha', g.mid], ['Savunma', g.def], ['Kaleci', g.gk]].map(([a, v]) => `<div><span>${t(a)}</span>${bar(v)}<b>${Math.round(v)}</b></div>`).join('')}</div>
      </div>
      <div class="tak-sag">
        <div class="panel"><div class="panel-bas">${t('Takım talimatları')}</div>
          <div class="satir"><span class="et">${t('Oyun anlayışı')}</span>${sel('tM', CM.ZIHNIYET, tac.men)}</div><div class="satir"><span class="et">${t('Pres')}</span>${sel('tP', CM.PRES, tac.pres)}</div>
          <div class="satir"><span class="et">${t('Pas')}</span>${sel('tPas', CM.PAS, tac.pas)}</div><div class="satir"><span class="et">${t('Tempo')}</span>${sel('tTempo', CM.TEMPO, tac.tempo)}</div>
          <div class="satir"><span class="et">${t('Genişlik')}</span>${sel('tGen', CM.GENIS, tac.gen)}</div>
          <label class="satir"><input type="checkbox" id="tOfs" ${tac.ofs ? 'checked' : ''}> ${t('Ofsayt taktiği')}</label><label class="satir"><input type="checkbox" id="tKon" ${tac.kon ? 'checked' : ''}> ${t('Kontra atak')}</label></div>
        <div class="panel"><div class="panel-bas">${t('Oyuncu talimatları')}</div>${talPanel}</div>
        <div class="panel"><div class="panel-bas">${t('Duran toplar')}</div>${dsel('kap', 'Kaptan')}${dsel('pen', 'Penaltı')}${dsel('fk', 'Serbest vuruş')}${dsel('kor', 'Korner')}</div>
        <div class="panel"><div class="panel-bas">${t('Kayıtlı taktikler')}</div>${kayitli.map((k, i) => `<div class="satir"><button class="btn kucuk" data-tyk="${i}">${t('Yükle')}</button><span style="flex:1">${esc(k.ad)}</span><button class="btn kucuk kirmizi" data-tsl="${i}">✕</button></div>`).join('') || `<p class="soluk">${t('Henüz kayıtlı taktik yok.')}</p>`}
          <div class="satir"><button class="btn" id="tKaydet">${t('Bu taktiği kaydet…')}</button></div></div>
      </div></div>`;
  };
  function sahaCizgileri() {
    return `<svg class="cizgi" viewBox="0 0 68 100" preserveAspectRatio="none"><g fill="none" stroke="rgba(255,255,255,.55)" stroke-width=".35">
      <rect x="1" y="1" width="66" height="98"/><line x1="1" y1="50" x2="67" y2="50"/><circle cx="34" cy="50" r="8.5"/><circle cx="34" cy="50" r=".5" fill="#fff"/>
      <rect x="14" y="1" width="40" height="15.5"/><rect x="24.5" y="1" width="19" height="5.5"/><rect x="14" y="83.5" width="40" height="15.5"/><rect x="24.5" y="93.5" width="19" height="5.5"/>
      <path d="M27 16.5 A8 8 0 0 0 41 16.5"/><path d="M27 83.5 A8 8 0 0 1 41 83.5"/><rect x="30" y="-.5" width="8" height="1.5"/><rect x="30" y="99" width="8" height="1.5"/></g></svg>`;
  }
  function okCiz() {
    const svg = $('#oklar'), saha = $('#saha'); if (!svg || !saha) return;
    const me = CM.benim(); const tac = me.tac; const slots = CM.slotlar(me); const R = saha.getBoundingClientRect();
    const W = R.width, H = R.height; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let s = `<defs><marker id="uc" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffd34d"/></marker></defs>`;
    (tac.ok || []).forEach((o, i) => { if (!o) return; const x1 = slots[i][1] / 100 * W, y1 = (1 - slots[i][2] / 100) * H, x2 = (slots[i][1] + o[0]) / 100 * W, y2 = (1 - (slots[i][2] + o[1]) / 100) * H; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffd34d" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#uc)"/>`; });
    if (okCiz.gecici) { const [a, b, c, d] = okCiz.gecici; s += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#fff" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#uc)"/>`; }
    svg.innerHTML = s;
  }
  function takDegisti() { degisti = true; }
  function takasYap(a, b) {
    const me = CM.benim(); const tac = me.tac;
    const al = x => x.tur === 'xi' ? tac.xi[x.i] : x.tur === 'sub' ? tac.subs[x.i] : x.id;
    const koy = (x, id) => { if (x.tur === 'xi') tac.xi[x.i] = id; else if (x.tur === 'sub') { if (id) tac.subs[x.i] = id; else tac.subs.splice(x.i, 1); } };
    const ia = al(a), ib = al(b);
    if (a.tur === 'res' && b.tur === 'res') return;
    if (a.tur === 'res') koy(b, ia);
    else if (b.tur === 'res') koy(a, ib);
    else { koy(a, ib); koy(b, ia); }
    tac.subs = tac.subs.filter((id, i, arr) => id && !tac.xi.includes(id) && arr.indexOf(id) === i).slice(0, 7);
    takDegisti();
  }
  E.taktik_bagla = function () {
    const me = CM.benim(); const tac = me.tac;
    const ayni = (a, b) => a && b && a.tur === b.tur && a.i === b.i && a.id === b.id;
    const secimYap = x => {
      if (takSec && !ayni(takSec, x)) { takasYap(takSec, x); takSec = null; return yenile(); }
      takSec = ayni(takSec, x) ? null : x; yenile();
    };
    $$('.tak-liste tr[data-tur]').forEach(tr => tr.onclick = () => { CM.ses.tik(); secimYap({ tur: tr.dataset.tur, i: +tr.dataset.i, id: tr.dataset.tur === 'res' ? +tr.dataset.id : undefined }); });
    $$('.tak-liste tr[data-id]').forEach(tr => tr.ondblclick = () => git('oyuncu', +tr.dataset.id));
    const saha = $('#saha');
    $$('.pul').forEach(el => {
      el.onpointerdown = e => {
        e.preventDefault(); const i = +el.dataset.s; const R = saha.getBoundingClientRect(); const x0 = e.clientX, y0 = e.clientY; let hareket = false;
        el.setPointerCapture(e.pointerId);
        const slots = CM.slotlar(me); const sx = slots[i][1], sy = slots[i][2];
        el.onpointermove = ev => {
          const dx = ev.clientX - x0, dy = ev.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 5) hareket = true; if (!hareket) return;
          if (okModu) { okCiz.gecici = [sx / 100 * R.width, (1 - sy / 100) * R.height, ev.clientX - R.left, ev.clientY - R.top]; okCiz(); return; }
          if (i === 0) return;
          const nx = CM.clamp((ev.clientX - R.left) / R.width * 100, 4, 96), ny = CM.clamp((1 - (ev.clientY - R.top) / R.height) * 100, 12, 92);
          el.style.left = nx + '%'; el.style.bottom = ny + '%'; el.querySelector('.forma').textContent = CM.pk(CM.bolge(nx, ny)); el.dataset.nx = nx; el.dataset.ny = ny;
        };
        el.onpointerup = ev => {
          el.onpointermove = null; el.onpointerup = null;
          if (!hareket) { CM.ses.tik(); if (takSec && takSec.tur === 'xi' && takSec.i !== i) { takasYap(takSec, { tur: 'xi', i }); takSec = null; return yenile(); } if (takSec && takSec.tur !== 'xi') return secimYap({ tur: 'xi', i }); takSec = takSec && takSec.tur === 'xi' && takSec.i === i ? null : { tur: 'xi', i }; return yenile(); }
          if (okModu) {
            okCiz.gecici = null;
            const ex = (ev.clientX - R.left) / R.width * 100, ey = (1 - (ev.clientY - R.top) / R.height) * 100;
            const dx = ex - sx, dy = ey - sy; const L = Math.hypot(dx, dy);
            if (L < 4) tac.ok[i] = null; else { const k = Math.min(1, 34 / L); tac.ok[i] = [Math.round(dx * k), Math.round(dy * k)]; }
            takDegisti(); return yenile();
          }
          if (i === 0) return;
          if (!tac.yer) tac.yer = CM.DIZILIS[tac.f].map(s => [s[1], s[2]]);
          tac.yer[i] = [Math.round(+el.dataset.nx), Math.round(+el.dataset.ny)];
          takDegisti(); yenile();
        };
      };
    });
    setTimeout(okCiz, 0);
    if (!E.taktik_bagla.rs) { E.taktik_bagla.rs = true; window.addEventListener('resize', () => { if (suanki && suanki[0] === 'taktik') okCiz(); }); }
    $('#tF').onchange = e => { tac.f = e.target.value; tac.yer = null; tac.ok = []; tac.tal = []; CM.otoKadro(me.id, true); takSec = null; takDegisti(); yenile(); };
    $('#tOkModu').onclick = () => { okModu = !okModu; bildir(okModu ? t('Ok modu açık: oyuncudan istediğiniz yöne sürükleyin.') : t('Ok modu kapalı: oyuncuları sürükleyerek yerlerini değiştirebilirsiniz.')); yenile(); };
    $('#tSifir').onclick = () => { tac.yer = null; tac.ok = []; takDegisti(); yenile(); };
    $('#tOto').onclick = () => { CM.otoKadro(me.id, true); takSec = null; takDegisti(); yenile(); };
    $('#tTemizle').onclick = () => { takSec = null; yenile(); };
    const ayar = (id, k) => { const e = $(id); if (e) e.onchange = () => { tac[k] = e.type === 'checkbox' ? (e.checked ? 1 : 0) : +e.value; takDegisti(); yenile(); }; };
    ayar('#tM', 'men'); ayar('#tP', 'pres'); ayar('#tPas', 'pas'); ayar('#tTempo', 'tempo'); ayar('#tGen', 'gen'); ayar('#tOfs', 'ofs'); ayar('#tKon', 'kon');
    $$('[data-tal]').forEach(s => s.onchange = () => { const i = takSec.i; tac.tal[i] = Object.assign({}, tac.tal[i], { [s.dataset.tal]: +s.value }); takDegisti(); });
    const ko = $('#tKosu'); if (ko) ko.onchange = () => {
      const i = takSec.i; const v = KOSU[+ko.value][1]; const s = CM.slotlar(me)[i];
      if (v === null) return; if (v === 0) tac.ok[i] = null;
      else if (v === 'ic') tac.ok[i] = [s[1] > 50 ? -16 : 16, 12]; else if (v === 'dis') tac.ok[i] = [s[1] >= 50 ? 18 : -18, 8]; else tac.ok[i] = v.slice();
      takDegisti(); yenile();
    };
    const os = $('#tOkSil'); if (os) os.onclick = () => { tac.ok[takSec.i] = null; takDegisti(); yenile(); };
    $$('[data-dur]').forEach(s => s.onchange = () => { tac.dur[s.dataset.dur] = s.value ? +s.value : null; takDegisti(); });
    $('#tKaydet').onclick = () => modal(t('Taktiği kaydet'), `<div class="satir">${t('Ad')} <input type="text" id="tAd" value="${esc(tac.f + ' ' + t(CM.ZIHNIYET[tac.men]))}" style="flex:1"></div>`, [[t('Vazgeç')], [t('Kaydet'), () => {
      G.mgr.taktikler = G.mgr.taktikler || [];
    CM.akademiKur(CM.benim());
      const { f, men, pres, pas, tempo, gen, ofs, kon, yer, ok, tal } = tac;
      G.mgr.taktikler.push(JSON.parse(JSON.stringify({ ad: $('#tAd').value || tac.f, f, men, pres, pas, tempo, gen, ofs, kon, yer, ok, tal })));
      if (G.mgr.taktikler.length > 8) G.mgr.taktikler.shift(); takDegisti(); yenile();
    }, 'ana']]);
    $$('[data-tyk]').forEach(b => b.onclick = () => { const k = G.mgr.taktikler[+b.dataset.tyk]; const f0 = tac.f; Object.assign(tac, JSON.parse(JSON.stringify(k))); delete tac.ad; if (f0 !== tac.f) CM.otoKadro(me.id, true); takDegisti(); bildir(t('Taktik yüklendi: {0}', k.ad)); yenile(); });
    $$('[data-tsl]').forEach(b => b.onclick = () => { G.mgr.taktikler.splice(+b.dataset.tsl, 1); yenile(); });
  };

  /* ================= FİKSTÜR ================= */
  E.fikstur = function (cid) {
    cid = cid || G.mgr.club; const c = G.clubs[cid]; const L = CM.lig(c.lg);
    serit(t('Fikstür'), `${esc(c.n)} · ${esc(L.n)}`, cid, cid === G.mgr.club ? 'takim' : null, 'fikstur');
    const ms = L.fx.filter(f => f.h === cid || f.a === cid).sort((a, b) => a.d < b.d ? -1 : 1);
    let g = 0, b = 0, m = 0; ms.forEach(f => { if (f.hg < 0) return; const gf = f.h === cid ? f.hg : f.ag, ga = f.h === cid ? f.ag : f.hg; gf > ga ? g++ : gf < ga ? m++ : b++; });
    return `<div class="arac-cubugu">${t('{0}G {1}B {2}M', g, b, m)}</div>` + tablo([
      [t('Tarih'), f => CM.tarih(f.d, true) + ' ' + f.d.slice(0, 4)], [t('Hf'), f => f.r, null, 'n'], [t('Yer'), f => f.h === cid ? t('İç') : t('Dış')],
      [t('Rakip'), f => kulupLink(f.h === cid ? f.a : f.h)],
      [t('Sonuç'), f => { if (f.hg < 0) return '<span class="soluk">-</span>'; const gf = f.h === cid ? f.hg : f.ag, ga = f.h === cid ? f.ag : f.hg; return `<b class="sonuc ${gf > ga ? 'G' : gf < ga ? 'M' : 'B'}">${gf} - ${ga}</b>`; }],
      [t('Goller'), f => (f.gl || []).filter(x => x[1] === cid).map(x => G.players[x[0]] ? esc(G.players[x[0]].n.split(' ').slice(-1)[0]) + ` ${x[2]}'` : '').join(', '), null, 'gizle-m soluk']
    ], ms, { sinif: f => f.d === G.date ? 'ilk11' : '' });
  };

  /* ================= LİG ================= */
  E.lig = function (id) {
    const L = CM.lig(id || CM.benim().lg); const tb = CM.puanDurumu(L); const n = tb.length;
    const ulkeLigleri = G.leagues.filter(x => x.cn === L.cn).sort((a, b) => a.lvl - b.lvl);
    const ust = ulkeLigleri.find(x => x.lvl === L.lvl - 1), alt = ulkeLigleri.find(x => x.lvl === L.lvl + 1);
    serit(esc(L.n), `${esc(CM.ulke(L.cn))} · ${t('{0}. seviye', L.lvl)} · ${t('{0} takım', n)}`, L.clubs.includes(G.mgr.club) ? G.mgr.club : tb[0].id, 'lig', 'lig');
    suanki[1] = L.id;
    const bolge = i => (ust && i < 3 ? 'yuk' : '') + (alt && i >= n - 3 ? ' dus' : '') + (!ust && i === 0 ? ' sam' : '');
    return `<div class="arac-cubugu"><select id="lgSec">${ulkeLigleri.map(x => `<option value="${x.id}" ${x.id === L.id ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select> <a data-git="#dunya">${t('Başka ülke…')}</a>
      <span class="lejant"><i class="sam"></i>${t('Şampiyon')} ${ust ? `<i class="yuk"></i>${t('Yükselme')}` : ''} ${alt ? `<i class="dus"></i>${t('Düşme')}` : ''}</span></div>
      ${tablo([
        ['#', r => tb.indexOf(r) + 1, null, 'n'], [t('Takım'), r => kulupLink(r.id)], [t('O'), r => r.o, null, 'n'], [t('G'), r => r.g, null, 'n'], [t('B'), r => r.b, null, 'n'], [t('M'), r => r.m, null, 'n'],
        [t('A'), r => r.ag, null, 'n gizle-m'], [t('Y'), r => r.yg, null, 'n gizle-m'], [t('Av'), r => (r.ag - r.yg > 0 ? '+' : '') + (r.ag - r.yg), null, 'n'], [t('P'), r => `<b>${r.p}</b>`, null, 'n'], [t('Form'), r => formHtml(r.form.slice(-5)), null, 'gizle-m']
      ], tb, { sinif: r => (r.id === G.mgr.club ? 'ben ' : '') + bolge(tb.indexOf(r)), sinifT: 'puan' })}`;
  };
  E.lig_bagla = function () { $('#lgSec').onchange = e => { git('lig', e.target.value, true); }; };
  let ligHafta = null;
  E.sonuclar = function (id) {
    const L = CM.lig(id || CM.benim().lg);
    serit(t('Sonuçlar ve Fikstür'), esc(L.n), L.clubs.includes(G.mgr.club) ? G.mgr.club : L.clubs[0], 'lig', 'sonuclar');
    const sonHafta = Math.max(1, ...L.fx.filter(f => f.hg >= 0).map(f => f.r));
    const hafta = ligHafta && ligHafta[0] === L.id ? ligHafta[1] : sonHafta; const maxR = Math.max(...L.fx.map(f => f.r));
    return `<div class="arac-cubugu"><button class="btn kucuk" id="hfOnce">◀</button><select id="lgHf">${Array.from({ length: maxR }, (_, i) => `<option value="${i + 1}" ${i + 1 === hafta ? 'selected' : ''}>${t('{0}. hafta', i + 1)}</option>`).join('')}</select><button class="btn kucuk" id="hfSonra">▶</button></div>
      <div class="panel p0"><table class="sonuc-tablo"><tbody>${L.fx.filter(f => f.r === hafta).map(f => `<tr class="${f.h === G.mgr.club || f.a === G.mgr.club ? 'ben' : ''}"><td class="soluk">${CM.tarih(f.d, true)}</td><td class="sag">${kulupLink(f.h)}</td><td class="skor-h">${f.hg >= 0 ? f.hg + ' - ' + f.ag : 'v'}</td><td>${kulupLink(f.a)}</td><td class="gizle-m soluk">${(f.gl || []).map(x => G.players[x[0]] ? esc(G.players[x[0]].n.split(' ').slice(-1)[0]) + ' ' + x[2] + "'" : '').join(', ')}</td></tr>`).join('')}</tbody></table></div>`;
  };
  E.sonuclar_bagla = function (id) {
    const L = CM.lig(id || CM.benim().lg); const maxR = Math.max(...L.fx.map(f => f.r)); const cur = +$('#lgHf').value;
    const ayarla = h => { ligHafta = [L.id, CM.clamp(h, 1, maxR)]; yenile(); };
    $('#lgHf').onchange = e => ayarla(+e.target.value); $('#hfOnce').onclick = () => ayarla(cur - 1); $('#hfSonra').onclick = () => ayarla(cur + 1);
  };
  E.istatistik = function (id) {
    const L = CM.lig(id || CM.benim().lg); const oyn = L.clubs.flatMap(c => CM.kadro(c));
    serit(t('İstatistikler'), esc(L.n), L.clubs.includes(G.mgr.club) ? G.mgr.club : L.clubs[0], 'lig', 'istatistik');
    const lst = (bas, fn, fmt, filtre) => { const l = oyn.filter(filtre || (p => fn(p) > 0)).sort((a, b) => fn(b) - fn(a)).slice(0, 15); return `<div class="panel p0"><div class="panel-bas">${bas}</div><table><tbody>${l.map((p, i) => `<tr class="${p.c === G.mgr.club ? 'ben' : ''}"><td class="n soluk">${i + 1}</td><td>${oyuncuLink(p)}</td><td class="soluk">${esc(G.clubs[p.c].n)}</td><td class="n"><b>${fmt ? fmt(p) : fn(p)}</b></td></tr>`).join('') || `<tr><td class="soluk">${t('Henüz veri yok')}</td></tr>`}</tbody></table></div>`; };
    return `<div class="izgara">${lst(t('Gol krallığı'), p => p.ss.g)}${lst(t('Asist'), p => p.ss.as)}${lst(t('Ortalama puan (en az 5 maç)'), p => p.ss.r / p.ss.a, p => (p.ss.r / p.ss.a).toFixed(2), p => p.ss.a >= 5)}${lst(t('Maçın adamı'), p => p.ss.mom || 0)}${lst(t('Sarı kart'), p => p.ss.y || 0)}</div>`;
  };

  /* ================= DÜNYA / KULÜP ARA ================= */
  E.dunya = function () {
    serit(t('Dünya'), t('{0} lig · {1} ülke · {2} kulüp', G.leagues.length, new Set(G.leagues.map(l => l.cn)).size, Object.keys(G.clubs).length));
    const ulkeler = {}; for (const L of G.leagues) (ulkeler[L.cn] = ulkeler[L.cn] || []).push(L);
    return `<div class="izgara dunya">` + Object.entries(ulkeler).sort((a, b) => CM.ulke(a[0]).localeCompare(CM.ulke(b[0]), CM.ayar.dil)).map(([cn, ls]) => `<div class="panel p0"><div class="panel-bas">${esc(CM.ulke(cn))}</div><div class="pd">${ls.sort((a, b) => a.lvl - b.lvl).map(L => `<div><a data-l="${L.id}">${esc(L.n)}</a> <span class="soluk">${L.clubs.length}</span></div>`).join('')}</div></div>`).join('') + '</div>';
  };
  let kAra = '';
  E.kulupAra = function () {
    serit(t('Kulüp Ara'), '');
    const q = kAra.toLocaleLowerCase(); const r = q.length < 2 ? [] : Object.values(G.clubs).filter(c => c.n.toLocaleLowerCase().includes(q)).sort((a, b) => b.rep - a.rep).slice(0, 100);
    return `<div class="arac-cubugu"><input type="search" id="kaQ" value="${esc(kAra)}" placeholder="${t('Kulüp adı (en az 2 harf)')}"><button class="btn ana" id="kaB">${t('Ara')}</button></div>` +
      tablo([[t('Kulüp'), c => kulupLink(c.id)], [t('Lig'), c => `<a data-l="${c.lg}">${esc(CM.lig(c.lg).n)}</a>`], [t('Ülke'), c => esc(CM.ulke(c.cn))], [t('İtibar'), c => repYildiz(c.rep), c => c.rep]], r);
  };
  E.kulupAra_bagla = () => { const a = () => { kAra = $('#kaQ').value; yenile(); }; $('#kaB').onclick = a; $('#kaQ').onkeydown = e => { if (e.key === 'Enter') a(); }; $('#kaQ').focus(); };

  /* ================= TRANSFER ================= */
  let trSekme = 'ara', trFiltre = { ad: '', mvk: '', yasMin: 15, yasMax: 40, deger: 0, ulke: '', lig: '', liste: false, serbest: false };
  E.transfer = function () {
    const me = CM.benim();
    serit(t('Transferler'), `${t('Bütçe')} ${CM.para(me.tb)} · ${CM.transferAcik() ? `<b>${t('Transfer dönemi açık')}</b>` : t('Transfer dönemi kapalı')}`, me.id, 'transfer', 'transfer:' + trSekme);
    let h = '';
    if (trSekme === 'ara') {
      const f = trFiltre; const ligler = G.leagues.slice().sort((a, b) => b.str - a.str);
      h += `<div class="panel filtre"><div class="satir"><input type="search" id="fAd" placeholder="${t('İsim')}" value="${esc(f.ad)}"><select id="fMvk"><option value="">${t('Tüm mevkiler')}</option>${CM.POS_SIRA.map(p => `<option value="${p}" ${f.mvk === p ? 'selected' : ''}>${CM.pt(p)}</option>`).join('')}</select>
        ${t('Yaş')} <input type="number" id="fYmin" value="${f.yasMin}" class="kisa"> - <input type="number" id="fYmax" value="${f.yasMax}" class="kisa">
        ${t('Maks. değer')} <select id="fDeg">${[0, 5e5, 1e6, 3e6, 5e6, 1e7, 2e7, 5e7, 1e8].map(v => `<option value="${v}" ${f.deger === v ? 'selected' : ''}>${v ? CM.para(v) : t('Sınırsız')}</option>`).join('')}</select></div>
        <div class="satir"><select id="fUlke"><option value="">${t('Tüm uyruklar')}</option>${[...new Set(Object.values(G.players).map(p => p.na[0]).filter(Boolean))].sort((a, b) => CM.ulke(a).localeCompare(CM.ulke(b), CM.ayar.dil)).map(u => `<option value="${esc(u)}" ${f.ulke === u ? 'selected' : ''}>${esc(CM.ulke(u))}</option>`).join('')}</select>
        <select id="fLig"><option value="">${t('Tüm ligler')}</option>${ligler.map(L => `<option value="${L.id}" ${f.lig === L.id ? 'selected' : ''}>${esc(CM.ulke(L.cn))} – ${esc(L.n)}</option>`).join('')}</select>
        <label><input type="checkbox" id="fListe" ${f.liste ? 'checked' : ''}> ${t('Transfer listesi')}</label> <label><input type="checkbox" id="fSerbest" ${f.serbest ? 'checked' : ''}> ${t('Serbest')}</label>
        <button class="btn ana" id="fAra">${t('Ara')}</button></div></div>`;
      const sonuc = trAra();
      h += `<div class="arac-cubugu">${t('Görünüm')}: ${sel('trGor', GORUNUM, kadroGorunum)} <span class="soluk">${sonuc.length >= 300 ? t('İlk 300 sonuç') : t('{0} sonuç', sonuc.length)}</span></div>` + tablo(oyuncuKolonlari(kadroGorunum, { kulup: true }), sonuc, { tik: p => p.id, tikla: id => git('oyuncu', +id), limit: 300, sinifT: kadroGorunum === 1 ? 'yogun' : '' });
    } else if (trSekme === 'teklif') {
      const os = G.offers.filter(o => (o.to === G.mgr.club || o.from === G.mgr.club)).slice().reverse();
      const durum = { pazar: `<span class="uyari">${t('Görüşülüyor')}</span>`, bekle: t('Bekliyor'), kabul: `<span class="iyi">${t('Kabul edildi')}</span>`, red: `<span class="kotu">${t('Reddedildi')}</span>`, tamam: `<span class="altin">${t('Tamamlandı')}</span>`, iptal: `<span class="soluk">${t('Düştü')}</span>` };
      h += tablo([[t('Oyuncu'), o => G.players[o.pid] ? oyuncuLink(G.players[o.pid]) : '?'], [t('Yön'), o => o.to === G.mgr.club ? t('Alış') : t('Satış')], [t('Karşı taraf'), o => kulupLink(o.to === G.mgr.club ? o.from : o.to)],
        [t('Bonservis'), o => CM.para(o.fee), null, 'n'], [t('Durum'), o => durum[o.durum] + (o.karsi ? ` <span class="soluk">(${t('beklenti')} ${CM.para(o.karsi)})</span>` : '')],
        ['', o => o.durum === 'pazar' && o.to === G.mgr.club ? `<button class="btn ana kucuk" data-pza="${o.pid}">${t('Görüş')}</button>` : o.durum === 'bekle' && o.from === G.mgr.club ? `<button class="btn ana kucuk" data-pzs="${o.id}">${t('Pazarlık')}</button> <button class="btn yesil kucuk" data-kabul="${o.id}">${t('Kabul')}</button> <button class="btn kirmizi kucuk" data-red="${o.id}">${t('Red')}</button>` : o.durum === 'kabul' && o.to === G.mgr.club ? `<button class="btn ana kucuk" data-soz="${o.pid}" data-oid="${o.id}">${t('Sözleşme')}</button>` : '']], os);
    } else if (trSekme === 'liste') {
      h += tablo(oyuncuKolonlari(0, {}), CM.kadro(G.mgr.club).filter(p => p.tl), { tik: p => p.id, tikla: id => git('oyuncu', +id) });
    } else {
      h += tablo([[t('Tarih'), x => CM.tarih(x.d, true)], [t('Oyuncu'), x => G.players[x.pid] ? oyuncuLink(G.players[x.pid]) : esc(x.n)], [t('Nereden'), x => x.from ? kulupLink(x.from) : t('Serbest')], [t('Nereye'), x => kulupLink(x.to)], [t('Bonservis'), x => x.fee ? CM.para(x.fee) : t('Bedelsiz'), null, 'n']],
        G.hist.filter(x => x.pid).slice(-200).reverse());
    }
    return h;
  };
  function trAra() {
    const f = trFiltre; const ad = f.ad.toLocaleLowerCase('tr'); const out = [];
    const ligKulup = f.lig ? new Set(CM.lig(f.lig).clubs) : null;
    for (const p of Object.values(G.players)) {
      if (p.emekli || p.ak || p.c === G.mgr.club || p.c < 0) continue;
      if (f.serbest && p.c) continue; if (f.liste && !p.tl) continue;
      if (f.mvk && !p.po.includes(f.mvk)) continue; if (f.ulke && !p.na.includes(f.ulke)) continue;
      if (ligKulup && !ligKulup.has(p.c)) continue;
      if (ad && !p.n.toLocaleLowerCase('tr').includes(ad)) continue;
      const y = yasOf(p); if (y < f.yasMin || y > f.yasMax) continue;
      if (f.deger && CM.deger(p) > f.deger) continue;
      out.push(p);
    }
    out.sort((a, b) => b.ca - a.ca);
    return out.slice(0, 300);
  }
  E.transfer_bagla = function () {
    teklifButonlari();
    const g = $('#trGor'); if (g) g.onchange = e => { kadroGorunum = +e.target.value; yenile(); };
    const ara = $('#fAra'); if (!ara) return;
    const oku = () => { trFiltre = { ad: $('#fAd').value, mvk: $('#fMvk').value, yasMin: +$('#fYmin').value || 15, yasMax: +$('#fYmax').value || 45, deger: +$('#fDeg').value, ulke: $('#fUlke').value, lig: $('#fLig').value, liste: $('#fListe').checked, serbest: $('#fSerbest').checked }; yenile(); };
    ara.onclick = oku; $('#fAd').onkeydown = e => { if (e.key === 'Enter') oku(); };
  };

  /* ================= KULÜP / FİNANS / MENAJER ================= */
  E.kulup = function (id) {
    const c = G.clubs[id || G.mgr.club]; const benim = c.id === G.mgr.club; const L = CM.lig(c.lg); const tb = CM.puanDurumu(L);
    const sira = tb.findIndex(r => r.id === c.id) + 1; const sq = CM.kadro(c.id);
    serit(esc(c.n), `${ulkeLink(c.cn)} · <a data-l="${L.id}">${esc(L.n)}</a>`, c.id, benim ? 'takim' : null, 'kulup');
    const sm = CM.sonrakiMac(c.id);
    return `<div class="izgara"><div class="panel"><div class="panel-bas">${t('Kulüp bilgisi')}</div><table class="bilgi"><tr><th>${t('İtibar')}</th><td>${repYildiz(c.rep)}</td></tr><tr><th>${t('Lig sırası')}</th><td><b>${sira}.</b> (${t('{0} puan', tb[sira - 1].p)})</td></tr>
        <tr><th>${t('Stadyum')}</th><td>${(c.cap || 0).toLocaleString()} ${t('kişilik')}</td></tr><tr><th>${t('Kadro değeri')}</th><td>${CM.para(sq.reduce((s, p) => s + CM.deger(p), 0))}</td></tr>
        <tr><th>${t('Diziliş')}</th><td>${c.tac.f}</td></tr>${sm ? `<tr><th>${t('Sonraki maç')}</th><td>${CM.tarih(sm.d, true)} – ${kulupLink(sm.h === c.id ? sm.a : sm.h)}</td></tr>` : ''}</table>
        <div class="satir eylem"><button class="btn" data-git="#fikstur:${c.id}">${t('Fikstür')}</button></div></div>
      ${benim ? '' : `<div class="panel"><div class="panel-bas">${t('En iyi oyuncular')}</div>${sq.slice().sort((a, b) => b.ca - a.ca).slice(0, 6).map(p => `<div class="satir">${oyuncuLink(p)} <span class="soluk">${mevki(p)} · ${CM.para(CM.deger(p))}</span></div>`).join('')}</div>`}</div>
      <div class="panel p0"><div class="panel-bas">${t('Kadro')} (${sq.length})</div>${tablo(oyuncuKolonlari(0, {}), sq.sort((a, b) => CM.POS_SIRA.indexOf(a.po[0]) - CM.POS_SIRA.indexOf(b.po[0])), { tik: p => p.id, tikla: x => git('oyuncu', +x) })}</div>`;
  };
  E.finans = function () {
    const c = CM.benim(); const sq = CM.kadro(c.id); const maas = sq.reduce((s, p) => s + p.w, 0);
    serit(t('Finans'), esc(c.n), c.id, 'takim', 'finans');
    const bos = c.wb - maas; const oran = c.wb ? maas / c.wb : 1; const net = (c.gelir || 0) - (c.gider || 0);
    const mik = E.finans.mik || 1e6;
    const kart = (ikon, bas, deger, acik, cls, ek) => `<div class="fin-kart ${cls || ''}"><div class="fin-ikon">${ikon}</div><div><div class="fin-bas">${bas}</div><div class="fin-deger">${deger}</div><div class="fin-acik">${acik}</div>${ek || ''}</div></div>`;
    const kalanAy = p => { if (!p.ce) return 0; return Math.max(0, Math.round(CM.gunFark(G.date, p.ce) / 30.4)); };
    return `<div class="fin-kartlar">
        ${kart('🏦', t('Kasadaki para (banka)'), `<span class="${c.bal < 0 ? 'kotu' : 'iyi'}">${CM.para(c.bal)}</span>`, c.bal < 0 ? t('Kulüp borçta! Gelirler önce borcu kapatır.') : t('Kulübün elindeki toplam nakit. Maaşlar her hafta buradan ödenir.'), c.bal < 0 ? 'uyari' : '')}
        ${kart('💼', t('Transfer bütçesi'), CM.para(c.tb), t('Oyuncu satın alırken ve imza parası öderken harcayabileceğiniz para. Oyuncu sattığınızda artar.'))}
        ${kart('👕', t('Maaş bütçesi'), `${CM.maasYaz(c.wb)}`, bos >= 0 ? t('Haftalık {0} kullanılıyor, {1} boşta. Yeni oyuncuların maaşı bu boşluktan karşılanır.', CM.para(maas), `<b class="iyi">${CM.para(bos)}</b>`) : t('Maaşlar bütçeyi {0} aşıyor! Yeni maaş teklifi yapamazsınız.', `<b class="kotu">${CM.para(-bos)}</b>`), bos < 0 ? 'uyari' : '', `<div class="fin-bar"><i style="width:${Math.min(100, oran * 100)}%;background:${oran > 1 ? 'var(--bad)' : oran > .9 ? 'var(--warn)' : 'var(--ok)'}"></i></div><div class="soluk kucuk">${t('Doluluk')}: %${Math.round(oran * 100)}</div>`)}
        ${kart('📈', t('Bu sezon'), `<span class="${net >= 0 ? 'iyi' : 'kotu'}">${net >= 0 ? '+' : ''}${CM.para(net)}</span>`, `${t('Gelir')}: <b class="iyi">${CM.para(c.gelir || 0)}</b> · ${t('Gider')}: <b class="kotu">${CM.para(c.gider || 0)}</b>`, '', `<div class="soluk kucuk">${t('Gelirler: maç günü bilet satışları, sezon sonu yayın ve sıralama ödülleri. Giderler: haftalık maaşlar.')}</div>`)}
      </div>
      <div class="izgara">
        <div class="panel"><div class="panel-bas">${t('Bütçeler arasında para aktar')}</div>
          <p>${t('Transfer bütçesinden maaş bütçesine (ya da tersine) para aktarabilirsiniz.')}</p>
          <p class="fin-oran">${t('Kur')}: <b>${CM.para(1e6)}</b> ${t('transfer bütçesi')} = <b>${CM.maasYaz(1e4)}</b> ${t('maaş bütçesi')}</p>
          <div class="satir"><span class="et">${t('Aktarılacak tutar')}</span><select id="bMik">${[5e5, 1e6, 2e6, 5e6, 10e6, 25e6, 50e6].map(v => `<option value="${v}" ${v === mik ? 'selected' : ''}>${CM.para(v)} ⇄ ${CM.maasYaz(v / 100)}</option>`).join('')}</select></div>
          <div class="fin-onizle">
            <div><b>${t('Transfer → maaş')}</b><br>${t('Transfer bütçesi')}: ${CM.para(c.tb)} → <b>${CM.para(c.tb - mik)}</b><br>${t('Maaş bütçesi')}: ${CM.maasYaz(c.wb)} → <b>${CM.maasYaz(c.wb + mik / 100)}</b><br><button class="btn" id="bT2M" ${c.tb < mik ? 'disabled' : ''}>${t('Transfer → maaş')}</button></div>
            <div><b>${t('Maaş → transfer')}</b><br>${t('Maaş bütçesi')}: ${CM.maasYaz(c.wb)} → <b>${CM.maasYaz(c.wb - mik / 100)}</b><br>${t('Transfer bütçesi')}: ${CM.para(c.tb)} → <b>${CM.para(c.tb + mik)}</b><br><button class="btn" id="bM2T" ${c.wb - mik / 100 < maas ? 'disabled' : ''}>${t('Maaş → transfer')}</button></div>
          </div></div>
        <div class="panel"><div class="panel-bas">${t('Haftalık para akışı (tahmini)')}</div><table class="bilgi">
          <tr><th>${t('Maaş ödemesi')}</th><td class="kotu">-${CM.maasYaz(maas)}</td></tr>
          <tr><th>${t('Yıllık maaş yükü')}</th><td class="kotu">-${CM.para(maas * 52)}</td></tr>
          <tr><th>${t('Kasa kaç hafta maaş öder')}</th><td>${maas > 0 && c.bal > 0 ? t('{0} hafta', Math.floor(c.bal / maas)) : '-'}</td></tr>
          <tr><th>${t('Kadro')}</th><td>${t('{0} oyuncu, kişi başı ortalama {1}', sq.length, CM.maasYaz(sq.length ? maas / sq.length : 0))}</td></tr></table></div>
      </div>
      <div class="panel p0"><div class="panel-bas">${t('En yüksek maaşlar')}</div>${tablo([[t('Oyuncu'), p => oyuncuLink(p)], [t('Haftalık'), p => CM.para(p.w), p => p.w, 'n'], [t('Yıllık'), p => CM.para(p.w * 52), p => p.w, 'n'], [t('Sözleşme bitişi'), p => p.ce || '-', p => p.ce || '', 'n gizle-m'], [t('Kalan sözleşme maliyeti'), p => CM.para(p.w * 52 / 12 * kalanAy(p)), p => p.w * kalanAy(p), 'n gizle-m'], [t('Kadro payı'), p => '%' + (maas ? Math.round(p.w / maas * 100) : 0), p => p.w, 'n']], sq.sort((a, b) => b.w - a.w).slice(0, 15))}</div>`;
  };
  E.finans_bagla = function () {
    const c = CM.benim(); const mik = () => E.finans.mik = +$('#bMik').value;
    $('#bMik').onchange = () => { mik(); yenile(); };
    $('#bT2M').onclick = () => { const m = mik(), d = m / 100; if (c.tb < m) return bildir(t('Transfer bütçeniz yetersiz.')); c.tb -= m; c.wb += d; degisti = true; bildir(t('{0} transfer bütçesinden maaş bütçesine aktarıldı.', CM.para(m))); yenile(); };
    $('#bM2T').onclick = () => { const m = mik(), d = m / 100; if (c.wb - d < CM.kadro(c.id).reduce((s, p) => s + p.w, 0)) return bildir(t('Maaş bütçesi mevcut maaşların altına inemez.')); c.wb -= d; c.tb += m; degisti = true; bildir(t('{0} maaş bütçesinden transfer bütçesine aktarıldı.', CM.maasYaz(d))); yenile(); };
  };
  E.menajer = function () {
    const me = CM.benim();
    serit(esc(G.mgr.ad), t('Teknik direktör · {0}', esc(me.n)), me.id, 'takim');
    let g = 0, b = 0, m = 0; const L = CM.lig(me.lg); L.fx.forEach(f => { if (f.hg < 0 || (f.h !== me.id && f.a !== me.id)) return; const gf = f.h === me.id ? f.hg : f.ag, ga = f.h === me.id ? f.ag : f.hg; gf > ga ? g++ : gf < ga ? m++ : b++; });
    return `<div class="izgara"><div class="panel"><div class="panel-bas">${t('Menajer')}</div><table class="bilgi"><tr><th>${t('Ad')}</th><td>${esc(G.mgr.ad)}</td></tr><tr><th>${t('Kulüp')}</th><td>${kulupLink(me.id)}</td></tr>
      <tr><th>${t('Yönetim hedefi')}</th><td>${me.hedef ? t('{0}. sıra civarı', me.hedef) : '-'}</td></tr><tr><th>${t('Bu sezon')}</th><td>${t('{0}G {1}B {2}M', g, b, m)}</td></tr></table></div>
      <div class="panel p0"><div class="panel-bas">${t('Kariyer geçmişi')}</div><table><thead><tr><th>${t('Sezon')}</th><th>${t('Kulüp')}</th><th>${t('Lig')}</th><th class="n">${t('Sıra')}</th></tr></thead><tbody>${(G.mgr.gecmis || []).map(x => `<tr><td>${x.sezon}</td><td>${esc(x.kulup)}</td><td>${esc(x.lig)}</td><td class="n">${x.sira}</td></tr>`).join('') || `<tr><td colspan="4" class="soluk">${t('İlk sezonunuz')}</td></tr>`}</tbody></table></div></div>`;
  };

  /* ================= AYARLAR ================= */
  function ayarlarHtml() {
    const A = CM.ayar; const ml = CM.muzik.liste();
    const kay = (id, v) => `<input type="range" id="${id}" min="0" max="1" step="0.05" value="${v}">`;
    return `<div class="izgara ayarlar">
      <div class="panel"><div class="panel-bas">${t('Genel')}</div>
        <div class="satir"><span class="et">${t('Dil')}</span><select id="aDil"><option value="tr" ${A.dil === 'tr' ? 'selected' : ''}>Türkçe</option><option value="en" ${A.dil === 'en' ? 'selected' : ''}>English</option></select></div>
        <div class="satir"><span class="et">${t('Yazı boyutu')}</span><select id="aYazi">${[[.9, 'Küçük'], [1, 'Normal'], [1.12, 'Büyük'], [1.25, 'Çok büyük']].map(([v, a]) => `<option value="${v}" ${+A.yazi === v ? 'selected' : ''}>${t(a)}</option>`).join('')}</select></div>
        ${(window.CM_LOGOLAR || []).length ? `<label class="satir"><input type="checkbox" id="aLogo" ${A.gercekLogo !== false ? 'checked' : ''}> ${t('Gerçek kulüp logolarını göster ({0} kulüp)', window.CM_LOGOLAR.length)}</label>` : ''}
        <div class="satir"><span class="et">${t('Otomatik kayıt')}</span><select id="aOto">${[[0, 'Kapalı'], [1, 'Her gün'], [7, 'Haftada bir'], [30, 'Ayda bir']].map(([v, a]) => `<option value="${v}" ${+A.otoKayit === v ? 'selected' : ''}>${t(a)}</option>`).join('')}</select></div></div>
      ${bulutAyarHtml()}
      <div class="panel"><div class="panel-bas">${t('Maç')}</div>
        <div class="satir"><span class="et">${t('Varsayılan maç hızı')}</span>${sel('aHiz', HIZLAR, +A.macHiz)}</div>
        <label class="satir"><input type="checkbox" id="aTek" ${A.anlatimTek ? 'checked' : ''}> ${t('Büyük anlatım satırı göster')}</label></div>
      <div class="panel"><div class="panel-bas">${t('Ses')}</div>
        <label class="satir"><input type="checkbox" id="aSes" ${A.ses ? 'checked' : ''}> ${t('Sesler açık')}</label>
        <label class="satir"><input type="checkbox" id="aTik" ${A.tikSes ? 'checked' : ''}> ${t('Tıklama sesi (yumuşak)')}</label>
        <div class="satir"><span class="et">${t('Efektler (düdük, tıklama)')}</span>${kay('aEf', A.efekt)}</div>
        <div class="satir"><span class="et">${t('Seyirci')}</span>${kay('aSey', A.seyirci)}</div>
        <div class="satir"><button class="btn kucuk" id="aDene">🔊 ${t('Dene')}</button></div></div>
      <div class="panel"><div class="panel-bas">🎙 ${t('Sesli spiker')}</div>${CM.spiker.destek ? `
        <label class="satir"><input type="checkbox" id="aSpk" ${A.spiker ? 'checked' : ''}> ${t('Maç anlatımını sesli oku')}</label>
        <label class="satir"><input type="checkbox" id="aSpkAz" ${A.spikerAz ? 'checked' : ''}> ${t('Yalnızca önemli anları oku (gol, şut, kart)')}</label>
        <div class="satir"><span class="et">${t('Spiker sesi')}</span><select id="aSpkSes">${CM.spiker.liste().map(v => `<option value="${esc(v.name)}" ${CM.spiker.secili() === v ? 'selected' : ''}>${esc(v.name.replace(/^Microsoft /, ''))}</option>`).join('') || `<option>${t('Bu dilde ses bulunamadı')}</option>`}</select></div>
        <div class="satir"><span class="et">${t('Konuşma hızı')}</span><input type="range" id="aSpkHiz" min="0.7" max="1.6" step="0.05" value="${A.spikerHiz}"></div>
        <div class="satir"><span class="et">${t('Spiker ses düzeyi')}</span>${kay('aSpkSev', A.spikerSeviye)}</div>
        <div class="satir"><button class="btn kucuk" id="aSpkDene">🎙 ${t('Dene')}</button></div>
        <p class="soluk">${t('Sesler cihazınızın konuşma motorundan gelir. Windows\'ta Edge tarayıcısı, iPhone\'da Safari en doğal sesleri sunar.')}</p>` : `<p class="soluk">${t('Bu tarayıcı sesli okumayı desteklemiyor.')}</p>`}</div>
      <div class="panel"><div class="panel-bas">${t('Müzik')}</div>
        <label class="satir"><input type="checkbox" id="aMz" ${A.muzikAcik ? 'checked' : ''}> ${t('Menülerde müzik çal')}</label>
        <div class="satir"><span class="et">${t('Müzik sesi')}</span>${kay('aMzS', A.muzik)}</div>
        <div class="muzik-liste">${ml.map((m, i) => `<div class="satir"><span style="flex:1">♪ ${esc(m.ad)}</span><button class="btn kucuk kirmizi" data-msil="${i}">✕</button></div>`).join('') || `<p class="soluk">${t('Henüz müzik eklenmedi. Bilgisayarınızdan / telefonunuzdan MP3, M4A gibi ses dosyaları ekleyebilirsiniz.')}</p>`}</div>
        <div class="satir"><button class="btn" id="aMzEkle">+ ${t('Müzik dosyası ekle')}</button>${ml.length ? `<button class="btn" id="aMzCal">▶ ${t('Çal / sonraki')}</button><button class="btn" id="aMzDur">■</button>` : ''}</div></div></div>`;
  }
  function ayarlarBagla(yeniden) {
    const A = CM.ayar; const kaydetA = () => { CM.ayarKaydet(); CM.ses.seviyeGuncelle(); CM.muzik.ses(); };
    $('#aDil').onchange = e => { A.dil = e.target.value; kaydetA(); yeniden(true); };
    $('#aYazi').onchange = e => { A.yazi = +e.target.value; kaydetA(); yaziUygula(); yeniden(); };
    if ($('#aLogo')) $('#aLogo').onchange = e => { A.gercekLogo = e.target.checked; kaydetA(); yeniden(); };
    bulutAyarBagla();
    $('#aOto').onchange = e => { A.otoKayit = +e.target.value; kaydetA(); };
    $('#aHiz').onchange = e => { A.macHiz = +e.target.value; kaydetA(); };
    $('#aTek').onchange = e => { A.anlatimTek = e.target.checked; kaydetA(); };
    $('#aSes').onchange = e => { A.ses = e.target.checked; kaydetA(); };
    $('#aTik').onchange = e => { A.tikSes = e.target.checked; kaydetA(); CM.ses.tik(); };
    $('#aEf').oninput = e => { A.efekt = +e.target.value; kaydetA(); };
    $('#aSey').oninput = e => { A.seyirci = +e.target.value; kaydetA(); };
    if ($('#aSpk')) { $('#aSpk').onchange = e => { A.spiker = e.target.checked; kaydetA(); }; $('#aSpkAz').onchange = e => { A.spikerAz = e.target.checked; kaydetA(); }; $('#aSpkSes').onchange = e => { A.spikerSes = e.target.value; kaydetA(); CM.spiker.dene(); }; $('#aSpkHiz').onchange = e => { A.spikerHiz = +e.target.value; kaydetA(); CM.spiker.dene(); }; $('#aSpkSev').onchange = e => { A.spikerSeviye = +e.target.value; kaydetA(); }; $('#aSpkDene').onclick = () => { CM.ses.baslat(); CM.spiker.dene(); }; }
    $('#aDene').onclick = () => { CM.ses.baslat(); CM.ses.duduk([.3]); setTimeout(() => CM.ses.gol(true), 600); };
    $('#aMz').onchange = e => { A.muzikAcik = e.target.checked; kaydetA(); if (A.muzikAcik) CM.muzik.cal(); };
    $('#aMzS').oninput = e => { A.muzik = +e.target.value; kaydetA(); };
    $('#aMzEkle').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/*'; i.multiple = true; i.onchange = async () => { if (!i.files.length) return; bekle(true); await CM.muzik.ekle([...i.files]); bekle(false); CM.muzik.cal(); yeniden(); }; i.click(); };
    const c = $('#aMzCal'); if (c) c.onclick = () => { if (CM.muzik.caliyor()) CM.muzik.sonraki(); else CM.muzik.cal(); };
    const d = $('#aMzDur'); if (d) d.onclick = () => CM.muzik.dur();
    $$('[data-msil]').forEach(b => b.onclick = async () => { await CM.muzik.sil(+b.dataset.msil); yeniden(); });
  }
  function yaziUygula() { document.documentElement.style.setProperty('--olcek', CM.ayar.yazi || 1); }
  E.ayarlar = function () { serit(t('Ayarlar'), t('Ayarlar bu cihazda saklanır ve tüm kariyerlerde geçerlidir.')); return ayarlarHtml(); };
  E.ayarlar_bagla = () => ayarlarBagla(dilDegisti => { if (dilDegisti) { const s = suanki; iskelet(); suanki = null; git(s[0], s[1], true); } else yenile(); });

  /* ================= MAÇ ================= */
  function macOncesi(L, f) {
    const me = CM.benim(); CM.kadroKontrol(me.id);
    const rakip = G.clubs[f.h === me.id ? f.a : f.h]; CM.kadroKontrol(rakip.id);
    if (suanki) gecmis.push(suanki);
    suanki = ['macOncesi', null];
    serit(t('Maç Günü'), `${esc(L.n)} · ${t('{0}. hafta', f.r)} · ${CM.tarih(f.d)}`, me.id);
    const xiHtml = c => CM.slotlar(c).map((s, i) => { const p = G.players[c.tac.xi[i]]; return `<tr><td class="poz">${CM.pk(s[0])}</td><td>${p ? oyuncuLink(p) : '—'}</td><td class="n">${p ? bar(p.fit) : ''}</td></tr>`; }).join('');
    const g1 = CM.takimGuc(f.h), g2 = CM.takimGuc(f.a);
    const kar = (a, b) => `<div class="kars"><span>${Math.round(a)}</span><div><i style="width:${a / (a + b) * 100}%"></i></div><span>${Math.round(b)}</span></div>`;
    $('#ekran').innerHTML = `<div class="skorbord on-mac"><div class="tk" style="--k:${G.clubs[f.h].col[0]}">${CM.arma(G.clubs[f.h], 40)}<a data-k="${f.h}">${esc(G.clubs[f.h].n)}</a></div><div class="sk">v</div><div class="tk sag" style="--k:${G.clubs[f.a].col[0]}"><a data-k="${f.a}">${esc(G.clubs[f.a].n)}</a>${CM.arma(G.clubs[f.a], 40)}</div></div>
      <div class="izgara"><div class="panel p0"><div class="panel-bas">${esc(G.clubs[f.h].n)} <span class="soluk">${G.clubs[f.h].tac.f}</span></div><table>${xiHtml(G.clubs[f.h])}</table></div>
        <div class="panel"><div class="panel-bas">${t('Güç karşılaştırması')}</div>${[['Hücum', 'att'], ['Orta saha', 'mid'], ['Savunma', 'def'], ['Kaleci', 'gk']].map(([a, k]) => `<div class="kars-ad">${t(a)}</div>${kar(g1[k], g2[k])}`).join('')}
          <div class="satir eylem dikey"><button class="btn" id="mTak">${t('Taktik / Kadro')}</button><button class="btn ana buyuk" id="mBas">${t('Maça başla')} ▸</button><button class="btn" id="mSim">${t('Hızlı sonuç (izlemeden)')}</button></div></div>
        <div class="panel p0"><div class="panel-bas">${esc(G.clubs[f.a].n)} <span class="soluk">${G.clubs[f.a].tac.f}</span></div><table>${xiHtml(G.clubs[f.a])}</table></div></div>`;
    $('#mTak').onclick = () => git('taktik');
    $('#mBas').onclick = () => canliMac(L, f, false);
    $('#mSim').onclick = () => canliMac(L, f, true);
    ustGuncelle();
  }

  function canliMac(L, f, anlik) {
    const m = new CM.Mac(L, f); const me = G.mgr.club; const benSira = f.h === me ? 0 : 1;
    let durdu = false, timer = null, sekme = 'anlatim', bekleEk = 0, devreBekliyor = false;
    const hiz = () => [1100, 520, 170, 35][CM.ayar.macHiz];
    macta = true; $('#devam').disabled = true; degisti = true;
    const diger = CM.bugunMaclar().filter(([L2, f2]) => L2 === L && f2 !== f);
    for (const [L2, f2] of diger) CM.sonucIsle(L2, f2, CM.hizliMac(f2));
    const digerGoller = diger.flatMap(([, f2]) => (f2.gl || []).map(g => ({ f: f2, p: g[0], c: g[1], dk: g[2] })));
    const c0 = m.c[0], c1 = m.c[1];
    serit(`${esc(c0.n)} - ${esc(c1.n)}`, `${esc(L.n)} · ${t('{0}. hafta', f.r)}`, me);
    $('#ekran').innerHTML = `<div class="skorbord"><div class="tk" style="--k:${c0.col[0]}">${CM.arma(c0, 40)}<span>${esc(c0.n)}</span></div><div class="sk"><span id="mSkor">0 - 0</span><small id="mDk">0'</small></div><div class="tk sag" style="--k:${c1.col[0]}"><span>${esc(c1.n)}</span>${CM.arma(c1, 40)}</div></div>
      <div class="anlatim-buyuk ${CM.ayar.anlatimTek ? '' : 'gizli'}" id="mBuyuk"></div>
      <div class="arac-cubugu mac-arac"><button class="btn" id="mDur">❚❚ ${t('Duraklat')}</button>${sel('mHiz', HIZLAR, +CM.ayar.macHiz)}<button class="btn ana" id="mDeg">${t('Taktik / Değişiklik')}</button><button class="btn" id="mSon">${t('Sona atla')} ⏭</button><button class="btn kucuk" id="mSes" title="${t('Ses')}">${CM.ayar.ses ? '🔊' : '🔇'}</button>${CM.spiker.destek ? `<button class="btn kucuk ${CM.ayar.spiker ? 'acik' : ''}" id="mSpk" title="${t('Sesli spiker')}">🎙 ${t('Spiker')}</button>` : ''}</div>
      <div class="sekmeler mac-sekme">${[['anlatim', 'Anlatım'], ['istat', 'İstatistik'], ['oyuncu', 'Oyuncular'], ['puan', 'Puan durumu'], ['diger', 'Diğer maçlar']].map(([k, a]) => `<button class="sekme ${k === sekme ? 'on' : ''}" data-ms="${k}">${t(a)}</button>`).join('')}</div>
      <div id="mIcerik"></div><div id="mAlt"></div>`;
    const log = document.createElement('div'); log.className = 'anlatim'; log.style.setProperty('--c0', c0.col[0]); log.style.setProperty('--c1', c1.col[0]);
    let yazilan = 0;
    const istatHtml = () => {
      const top = m.top[0] + m.top[1] || 1;
      const s = (ad, a, b) => { const tt = (+a || 0) + (+b || 0) || 1; return `<div class="ist"><b>${a}</b><div><span>${t(ad)}</span><div class="ib"><i style="width:${(+a || 0) / tt * 100}%;background:${c0.col[0]}"></i><i style="width:${(+b || 0) / tt * 100}%;background:${c1.col[0]}"></i></div></div><b>${b}</b></div>`; };
      return `<div class="panel">${s('Topla oynama', Math.round(m.top[0] / top * 100), Math.round(m.top[1] / top * 100))}${s('Şut', m.sut[0], m.sut[1])}${s('İsabetli şut', m.isabet[0], m.isabet[1])}${s('Korner', m.korner[0], m.korner[1])}${s('Faul', m.faul[0], m.faul[1])}${s('Ofsayt', m.ofs[0], m.ofs[1])}${s('Kart', m.kartS[0], m.kartS[1])}
        <div class="goller">${m.ev.gol.map(g => `<div class="${g[2] === c0.id ? '' : 'sag'}">⚽ ${esc(G.players[g[0]].n)} ${g[3]}'</div>`).join('')}</div></div>`;
    };
    const kadroHtml = () => [0, 1].map(i => { const c = m.c[i]; const sl = CM.slotlar(c); return `<div class="panel p0"><div class="panel-bas">${esc(c.n)}</div><table>${c.tac.xi.map((id, k) => { const p = G.players[id]; if (!p) return ''; const kart = m.ev.kart.filter(x => x[0] === id).map(x => x[1] === 2 ? '<span class="kk">▮</span>' : '<span class="sk2">▮</span>').join(''); const gl = m.ev.gol.filter(x => x[0] === id).length; return `<tr class="${m.atilan.has(id) ? 'soluk' : ''}"><td class="poz">${CM.pk(sl[k][0])}</td><td>${esc(p.n)} ${'⚽'.repeat(gl)}${kart}</td><td class="n">${bar(p.fit)}</td><td class="n"><b>${CM.clamp(m.ev.puan[id] || 6.3, 3, 10).toFixed(1)}</b></td></tr>`; }).join('')}</table></div>`; }).join('');
    /* oyuncu istatistikleri: puan, gol, asist, şut, kart, kondisyon */
    const oyuncuHtml = () => `<div class="izgara mac-oyuncu">${[0, 1].map(i => {
      const c = m.c[i]; const sl = CM.slotlar(c); const sahada = c.tac.xi;
      const ids = [...sahada, ...[...m.ev.oyn[i]].filter(id => !sahada.includes(id))];
      const sat = ids.map(id => {
        const p = G.players[id]; if (!p) return '';
        const k = sahada.indexOf(id); const cikti = k < 0; const atildi = m.atilan.has(id);
        const gl = m.ev.gol.filter(x => x[0] === id).length, as = m.ev.gol.filter(x => x[1] === id).length; const ps = m.ev.ps[id] || { s: 0, i: 0 };
        const kart = m.ev.kart.filter(x => x[0] === id).map(x => x[1] === 2 ? '<span class="kk">▮</span>' : '<span class="sk2">▮</span>').join('');
        const sak = (m.sakatlar || []).some(x => x[1] === id) ? ' <span class="kotu" title="' + t('Sakat') + '">✚</span>' : '';
        const pu = CM.clamp(m.ev.puan[id] || 6.3, 3, 10);
        return `<tr class="${cikti || atildi ? 'soluk' : ''}"><td class="poz">${cikti ? '↩' : CM.pk(sl[k][0])}</td><td>${oyuncuLink(p)}${sak}${m.degisenler && m.degisenler.has(id) ? ' <span class="iyi">↑</span>' : ''}</td><td class="n"><b class="puan-r ${pu >= 7.5 ? 'iyi' : pu < 6 ? 'kotu' : ''}">${pu.toFixed(1)}</b></td><td class="n">${gl || ''}</td><td class="n">${as || ''}</td><td class="n gizle-m">${ps.s ? ps.i + '/' + ps.s : ''}</td><td class="n">${kart}</td><td class="n gizle-m">${cikti ? '' : bar(p.fit)}</td></tr>`;
      }).join('');
      return `<div class="panel p0"><div class="panel-bas">${CM.arma(c, 18, true)} ${esc(c.n)} <span class="soluk">${c.tac.f}</span></div><div class="tablo-kap"><table><thead><tr><th></th><th>${t('Oyuncu')}</th><th class="n">${t('Puan')}</th><th class="n" title="${t('Gol')}">⚽</th><th class="n" title="${t('Asist')}">${t('As')}</th><th class="n gizle-m">${t('Şut')}</th><th class="n">${t('Kart')}</th><th class="n gizle-m">${t('Kondisyon')}</th></tr></thead><tbody>${sat}</tbody></table></div></div>`;
    }).join('')}</div>`;
    /* canlı puan durumu: bugünkü maçlar o anki skorlarıyla */
    const canliPuanHtml = () => {
      const tab = {}; for (const id of L.clubs) tab[id] = Object.assign({}, L.tab[id]);
      const ekle = (h, a, hg, ag, isaret) => { const th = tab[h], ta = tab[a]; th.o += isaret; ta.o += isaret; th.ag += hg * isaret; th.yg += ag * isaret; ta.ag += ag * isaret; ta.yg += hg * isaret; if (hg > ag) th.p += 3 * isaret; else if (hg < ag) ta.p += 3 * isaret; else { th.p += isaret; ta.p += isaret; } };
      const oncesi = {};
      for (const [, f2] of diger) ekle(f2.h, f2.a, f2.hg, f2.ag, -1);
      for (const id of L.clubs) oncesi[id] = Object.assign({}, tab[id]);
      const sira = o => L.clubs.slice().sort((a, b) => o[b].p - o[a].p || (o[b].ag - o[b].yg) - (o[a].ag - o[a].yg) || o[b].ag - o[a].ag || G.clubs[a].n.localeCompare(G.clubs[b].n));
      const once = sira(oncesi);
      for (const [, f2] of diger) { const gl = digerGoller.filter(x => x.f === f2 && x.dk <= m.dk); ekle(f2.h, f2.a, gl.filter(x => x.c === f2.h).length, gl.filter(x => x.c === f2.a).length, 1); }
      ekle(f.h, f.a, m.skor[0], m.skor[1], 1);
      const simdi = sira(tab); const oynayan = new Set([f.h, f.a, ...diger.flatMap(([, f2]) => [f2.h, f2.a])]);
      return `<div class="panel p0"><div class="panel-bas">${t('Canlı puan durumu')} <span class="soluk">${m.bitti ? t('Maç sonu') : m.dk + "'"}</span></div><div class="tablo-kap"><table class="puan"><thead><tr><th class="n">#</th><th></th><th>${t('Takım')}</th><th class="n">${t('O')}</th><th class="n">${t('Av')}</th><th class="n">${t('P')}</th></tr></thead><tbody>${simdi.map((id, i) => {
        const r = tab[id]; const fark = once.indexOf(id) - i; const av = r.ag - r.yg;
        return `<tr class="${id === G.mgr.club ? 'ben' : ''}"><td class="n">${i + 1}</td><td class="n">${fark > 0 ? '<span class="iyi">▲</span>' : fark < 0 ? '<span class="kotu">▼</span>' : ''}</td><td>${kulupLink(id)}${oynayan.has(id) ? ' <span class="canli-n">●</span>' : ''}</td><td class="n">${r.o}</td><td class="n">${av > 0 ? '+' : ''}${av}</td><td class="n"><b>${r.p}</b></td></tr>`;
      }).join('')}</tbody></table></div></div>`;
    };
    const digerHtml = () => diger.length ? `<div class="panel p0"><table class="sonuc-tablo">${diger.map(([, f2]) => { const gl = digerGoller.filter(x => x.f === f2 && x.dk <= m.dk); const hg = gl.filter(x => x.c === f2.h).length, ag = gl.filter(x => x.c === f2.a).length; return `<tr><td class="sag">${esc(G.clubs[f2.h].n)}</td><td class="skor-h">${hg} - ${ag}</td><td>${esc(G.clubs[f2.a].n)}</td></tr>`; }).join('')}</table></div>` : `<p class="soluk">${t('Bu hafta ligde başka maç yok.')}</p>`;
    const icerik = () => {
      const el = $('#mIcerik'); if (!el) return;
      if (sekme === 'anlatim') { if (log.parentNode !== el) { el.innerHTML = ''; el.appendChild(log); } }
      else el.innerHTML = sekme === 'istat' ? istatHtml() : sekme === 'kadro' || sekme === 'oyuncu' ? oyuncuHtml() : sekme === 'puan' ? canliPuanHtml() : digerHtml();
    };
    let sonDigerDk = 0;
    const ciz = (sesli) => {
      $('#mSkor').textContent = `${m.skor[0]} - ${m.skor[1]}`; $('#mDk').textContent = m.dk + "'";
      for (; yazilan < m.log.length; yazilan++) {
        const l = m.log[yazilan]; const d = document.createElement('div'); d.className = (l.k || '') + (l.ta >= 0 ? ' t' + l.ta : ''); d.innerHTML = `<span class="dk">${l.dk}'</span>${esc(l.t)}`; log.prepend(d);
        const b = $('#mBuyuk'); if (b) { b.className = 'anlatim-buyuk ' + (CM.ayar.anlatimTek ? '' : 'gizli') + ' ' + l.k + (l.ta >= 0 ? ' t' + l.ta : ''); b.style.setProperty('--k', l.ta >= 0 ? m.c[l.ta].col[0] : '#888'); b.innerHTML = `<span>${l.dk}'</span>${esc(l.t)}`; }
        if (sesli) { CM.spiker.soyle(l.s || l.t, l.k, l.ta === benSira); CM.ses.olay(l.k, l.ta === benSira); if (l.k === 'gol') bekleEk += 2200; else if (l.k === 'pen' || l.k === 'kir') bekleEk += 900; }
      }
      for (const x of digerGoller) if (x.dk > sonDigerDk && x.dk <= m.dk) { const gl = digerGoller.filter(y => y.f === x.f && y.dk <= x.dk); const d = document.createElement('div'); d.className = 'diger'; d.innerHTML = `<span class="dk">${x.dk}'</span>${esc(t('GOL: {0} {1} - {2} {3} ({4})', G.clubs[x.f.h].n, gl.filter(y => y.c === x.f.h).length, gl.filter(y => y.c === x.f.a).length, G.clubs[x.f.a].n, G.players[x.p] ? G.players[x.p].n : ''))}`; log.prepend(d); }
      sonDigerDk = m.dk;
      if (sekme !== 'anlatim') icerik();
    };
    let sesliBitis = false;
    const bitir = () => {
      clearTimeout(timer); CM.ses.seyirciDur(); if (!sesliBitis) CM.spiker.sus();
      const res = m.sonuc(); CM.sonucIsle(L, f, res);
      const mom = m.mom(); if (mom) mom.ss.mom = (mom.ss.mom || 0) + 1;
      for (const [id, k] of m.ev.kart) { const p = G.players[id]; if (p) { if (k === 2) p.ss.k = (p.ss.k || 0) + 1; else p.ss.y = (p.ss.y || 0) + 1; } }
      ciz(false); sekme = 'oyuncu'; $$('[data-ms]').forEach(b => b.classList.toggle('on', b.dataset.ms === sekme)); icerik();
      const gf = m.skor[benSira], ga = m.skor[1 - benSira];
      $('#mAlt').innerHTML = `<div class="panel mac-sonu ${gf > ga ? 'G' : gf < ga ? 'M' : 'B'}"><div><b>${gf > ga ? t('Galibiyet!') : gf < ga ? t('Mağlubiyet') : t('Beraberlik')}</b> · ${t('Maçın adamı')}: <b class="altin">${mom ? esc(mom.n) : '-'}</b> · ${t('Seyirci')}: ${(f.seyirci || 0).toLocaleString()}</div><button class="btn ana buyuk" id="mBitti">${t('Devam')} ▸</button></div>`;
      $('#mDur').disabled = $('#mDeg').disabled = $('#mSon').disabled = true;
      CM.haber(['{0} {1}-{2} {3}', m.c[0].n, m.skor[0], m.skor[1], m.c[1].n], [gf > ga ? 'Galibiyet! {0} {1}. hafta.\n\nGoller: {2}\nMaçın adamı: {3}' : gf < ga ? 'Mağlubiyet. {0} {1}. hafta.\n\nGoller: {2}\nMaçın adamı: {3}' : 'Beraberlik. {0} {1}. hafta.\n\nGoller: {2}\nMaçın adamı: {3}', L.n, f.r, m.ev.gol.map(g => `${G.players[g[0]].n} ${g[3]}'`).join(', ') || '-', mom ? mom.n : '-'], 'mac');
      $('#mBitti').onclick = () => { macta = false; $('#devam').disabled = false; CM.gunuBitir(); otoKaydet(); secHaber = null; git('gelen'); };
    };
    const adim = () => {
      if (durdu) return;
      bekleEk = 0;
      const son = m.adim(); ciz(true);
      if (son) { sesliBitis = true; return bitir(); }
      if (m.devre) { m.devre = false; durdu = true; devreBekliyor = true; $('#mDur').innerHTML = '▶ ' + t('İkinci yarıya başla'); CM.ses.seyirciDur(); return; }
      const sonraki = () => { timer = setTimeout(adim, hiz() + bekleEk * (CM.ayar.macHiz >= 3 ? .2 : 1)); };
      if (CM.ayar.spiker && CM.ayar.ses && CM.ayar.macHiz < 3 && CM.spiker.konusuyor()) { const t0 = Date.now(); const bekleS = () => { if (durdu) return; if (CM.spiker.konusuyor() && Date.now() - t0 < 7000) timer = setTimeout(bekleS, 120); else sonraki(); }; timer = setTimeout(bekleS, 120); } else sonraki();
    };
    const surdur = () => { durdu = false; devreBekliyor = false; $('#mDur').innerHTML = '❚❚ ' + t('Duraklat'); CM.ses.seyirciBasla(); adim(); };
    if (anlik) { while (!m.adim()) { m.devre = false; } return bitir(); }
    icerik();
    $$('[data-ms]').forEach(b => b.onclick = () => { sekme = b.dataset.ms; $$('[data-ms]').forEach(x => x.classList.toggle('on', x === b)); icerik(); });
    $('#mDur').onclick = () => { if (durdu) surdur(); else { durdu = true; clearTimeout(timer); CM.spiker.sus(); $('#mDur').innerHTML = '▶ ' + t('Devam et'); } };
    $('#mHiz').onchange = e => { CM.ayar.macHiz = +e.target.value; CM.ayarKaydet(); };
    const spk = $('#mSpk'); if (spk) spk.onclick = () => { CM.ayar.spiker = !CM.ayar.spiker; CM.ayarKaydet(); spk.classList.toggle('acik', CM.ayar.spiker); if (!CM.ayar.spiker) CM.spiker.sus(); };
    $('#mSes').onclick = () => { CM.ayar.ses = !CM.ayar.ses; CM.ayarKaydet(); if (!CM.ayar.ses) CM.spiker.sus(); CM.ses.seviyeGuncelle(); $('#mSes').textContent = CM.ayar.ses ? '🔊' : '🔇'; if (CM.ayar.ses && !durdu) CM.ses.seyirciBasla(); };
    $('#mSon').onclick = () => { durdu = true; clearTimeout(timer); while (!m.adim()) { m.devre = false; } bitir(); };
    $('#mDeg').onclick = () => {
      const oncekiDurdu = durdu; durdu = true; clearTimeout(timer); CM.spiker.sus();
      const c = m.c[benSira]; tacHazirla(c.tac);
      let secCik = null, secGir = null; m.degisenler = m.degisenler || new Set();
      const ciz2 = () => {
        const slots = CM.slotlar(c); const kalan = 5 - m.degisim[benSira];
        const sakat = new Set((m.sakatlar || []).filter(x => x[0] === benSira).map(x => x[1]));
        const pozK = secCik ? slots[c.tac.xi.indexOf(secCik)][0] : null;
        const sahada = c.tac.xi.map((id, k) => { const p = G.players[id]; if (!p) return ''; const at = m.atilan.has(id); const pu = CM.clamp(m.ev.puan[id] || 6.3, 3, 10); const kart = m.ev.kart.filter(x => x[0] === id).map(x => x[1] === 2 ? '<span class="kk">▮</span>' : '<span class="sk2">▮</span>').join('');
          return `<button class="deg-oy ${secCik === id ? 'sec' : ''} ${at ? 'pasif' : ''}" data-dc="${id}" ${at ? 'disabled' : ''}><span class="poz">${CM.pk(slots[k][0])}</span><span class="ad">${esc(p.n)}${sakat.has(id) ? ' <span class="kotu">✚</span>' : ''}${kart}</span><span class="fit">${bar(p.fit)}</span><b class="${pu >= 7.5 ? 'iyi' : pu < 6 ? 'kotu' : ''}">${pu.toFixed(1)}</b></button>`; }).join('');
        const yedek = c.tac.subs.map(id => G.players[id]).filter(Boolean).map(p => { const uy = CM.uygun(p); const pr = pozK ? CM.posRating(p, pozK) : 0;
          return `<button class="deg-oy ${secGir === p.id ? 'sec' : ''} ${uy ? '' : 'pasif'}" data-dg="${p.id}" ${uy && kalan > 0 ? '' : 'disabled'}><span class="poz">${CM.pk(p.po[0])}</span><span class="ad">${esc(p.n)}${uy ? '' : ' <span class="kotu">' + t('Sakat') + '</span>'}</span><span class="fit">${bar(p.fit)}</span>${pozK ? `<span class="uyum" title="${t('Bu mevkiye uygunluk')}">${yildiz(CM.clamp((pr - 30) / 10, .5, 5))}</span>` : `<span class="uyum">${yildiz(CM.clamp((p.ca - 40) / 30, .5, 5))}</span>`}</button>`; }).join('') || `<p class="soluk">${t('Yedek oyuncu yok.')}</p>`;
        const yapilan = m.log.filter(l => l.k === 'deg' && l.ta === benSira).map(l => `<div>${l.dk}' ${esc(l.t)}</div>`).join('');
        $('#mDegIc').innerHTML = `<div class="deg-ust"><div class="satir"><span class="et">${t('Oyun anlayışı')}</span>${sel('dMen', CM.ZIHNIYET, c.tac.men)}</div><div class="satir"><span class="et">${t('Pres')}</span>${sel('dPres', CM.PRES, c.tac.pres)}</div><div class="satir"><span class="et">${t('Tempo')}</span>${sel('dTempo', CM.TEMPO, c.tac.tempo)}</div><div class="satir"><span class="et">${t('Pas')}</span>${sel('dPas', CM.PAS, c.tac.pas)}</div></div>
          <div class="deg-bilgi ${kalan ? '' : 'uyari'}">${kalan ? (secCik ? t('Şimdi yedeklerden girecek oyuncuya dokunun.') : t('Önce sahadan çıkacak oyuncuya dokunun.')) : t('Değişiklik hakkınız bitti.')} <b>${t('Kalan değişiklik: {0}', kalan)}</b></div>
          <div class="deg-izgara"><div><div class="alt-baslik">${t('Sahada')}</div>${sahada}</div><div id="degYedek"><div class="alt-baslik">${t('Yedekler')}${pozK ? ' · ' + t('{0} mevkisine uygunluk', CM.pk(pozK)) : ''}</div>${yedek}</div></div>
          ${yapilan ? `<div class="alt-baslik">${t('Yapılan değişiklikler')}</div><div class="deg-log">${yapilan}</div>` : ''}`;
        const taktikOku = () => { c.tac.pres = +$('#dPres').value; c.tac.tempo = +$('#dTempo').value; c.tac.pas = +$('#dPas').value; m.zihniyet(benSira, +$('#dMen').value); m.g = null; };
        ['#dMen', '#dPres', '#dTempo', '#dPas'].forEach(q => $(q).onchange = taktikOku);
        $$('[data-dc]').forEach(b => b.onclick = () => { secCik = +b.dataset.dc === secCik ? null : +b.dataset.dc; ciz2(); const y = $('#degYedek'); if (secCik && y && window.innerWidth <= 700) y.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
        $$('[data-dg]').forEach(b => b.onclick = () => {
          if (!secCik) { bildir(t('Önce sahadan çıkacak oyuncuya dokunun.')); return; }
          const e = m.degistir(benSira, secCik, +b.dataset.dg); if (e) { bildir(e); return; }
          m.degisenler.add(+b.dataset.dg); bildir(t('Değişiklik yapıldı: {0} ↔ {1}', G.players[secCik].n, G.players[+b.dataset.dg].n)); secCik = null; ciz(false); ciz2();
        });
      };
      modal(t('Taktik ve oyuncu değişikliği'), '<div id="mDegIc"></div>', [[t('Maça dön') + ' ▸', () => { ciz(false); if (!oncekiDurdu && !devreBekliyor) surdur(); }, 'ana']], true);
      $('#mX').onclick = () => { modalKapat(); if (!oncekiDurdu && !devreBekliyor) surdur(); };
      ciz2();
    };
    CM.muzik.dur(); CM.ses.seyirciBasla();
    ciz(true); timer = setTimeout(adim, 900);
  }

  /* ================= BAŞLANGIÇ EKRANI ================= */
  CM.baslat = async function () {
    G = null; macta = false; degisti = false; yaziUygula();
    await CM.muzik.yukle().catch(() => { }); await CM.logoYukle();
    CM.muzik.cal();
    const db = window.CM_DB;
    document.body.innerHTML = `<div class="giris"><div class="logo-buyuk">CM<b>26/27</b></div><div class="giris-alt">${t('Futbol Menajerliği')} · ${t('{0} lig · {1} kulüp · {2} oyuncu', db.leagues.length, db.clubs.length.toLocaleString(), db.players.length.toLocaleString())}</div>
      <div class="giris-menu"><button class="btn ana" id="gYeni">${t('Yeni Oyun')}</button><button class="btn" id="gYukle">${t('Oyun Yükle')}</button><button class="btn" id="gBulut">☁ ${t('Buluttan Yükle')}</button><button class="btn" id="gDosya">${t('Dosyadan Yükle')}</button><button class="btn" id="gAyar">${t('Ayarlar')}</button><button class="btn" id="gEditor">${t('Editör')}</button>
        <div class="dil-sec"><a data-dil="tr" class="${CM.ayar.dil === 'tr' ? 'on' : ''}">Türkçe</a> · <a data-dil="en" class="${CM.ayar.dil === 'en' ? 'on' : ''}">English</a></div></div>
      <div id="gAlt"></div><p class="giris-not">${t('Veri: Transfermarkt kaynaklı açık veri seti (2025/26 kadroları). Oyuncu yetenek puanları tahminidir; Editör\'den değiştirebilirsiniz.')}</p></div>
      <div id="modal"></div><div id="bekle"><div><div class="donen"></div><span></span></div></div><div id="bildirim"></div>`;
    $('#gYeni').onclick = yeniKariyer;
    $('#gEditor').onclick = () => location.href = 'editor.html';
    $('#gDosya').onclick = dosyadanYukle;
    $('#gBulut').onclick = bulutYukleMenu;
    $$('[data-dil]').forEach(a => a.onclick = () => { CM.ayar.dil = a.dataset.dil; CM.ayarKaydet(); CM.baslat(); });
    $('#gAyar').onclick = () => { const ac = (d) => { if (d) return CM.baslat().then(() => $('#gAyar').click()); $('#gAlt').innerHTML = `<div class="panel-bas">${t('Ayarlar')}</div>` + ayarlarHtml(); ayarlarBagla(ac); }; ac(); };
    $('#gYukle').onclick = async () => { const ac = async () => { $('#gAlt').innerHTML = `<div class="panel"><div class="panel-bas">${t('Kayıtlı oyunlar')}</div>${await kayitListesiHtml()}</div>`; kayitListesiBagla(ac); }; ac(); };
  };
  async function yeniKariyer() {
    bekle(true, t('Veritabanı hazırlanıyor…')); const DB = await CM.kayit.veritabani(); bekle(false);
    const ulkeler = [...new Set(DB.leagues.map(L => L.cn))].sort((a, b) => CM.ulke(a).localeCompare(CM.ulke(b), CM.ayar.dil));
    const cl = {}; DB.clubs.forEach(c => cl[c.id] = c);
    $('#gAlt').innerHTML = `<div class="panel yeni-oyun"><div class="panel-bas">${t('Yeni Oyun')}</div><div class="satir"><span class="et">${t('Menajer adı')}</span><input type="text" id="yAd" value="${esc(localStorage.getItem('cm2627_ad') || t('Menajer'))}" maxlength="30"></div>
      <div class="satir"><span class="et">${t('Ülke')}</span><select id="yUlke">${ulkeler.map(u => `<option value="${esc(u)}" ${u === 'Türkiye' ? 'selected' : ''}>${esc(CM.ulke(u))}</option>`).join('')}</select></div><div class="satir"><span class="et">${t('Lig')}</span><select id="yLig"></select></div><div id="yKulup"></div></div>`;
    const ligDoldur = () => { const u = $('#yUlke').value; $('#yLig').innerHTML = DB.leagues.filter(L => L.cn === u).sort((a, b) => a.lvl - b.lvl).map(L => `<option value="${L.id}">${esc(L.n)}</option>`).join(''); kulupDoldur(); };
    const kulupDoldur = () => {
      const L = DB.leagues.find(x => x.id === $('#yLig').value); if (!L) return;
      const cs = L.clubs.map(id => cl[id]).filter(Boolean).sort((a, b) => b.rep - a.rep);
      $('#yKulup').innerHTML = `<div class="tablo-kap"><table><thead><tr><th>${t('Kulüp')}</th><th>${t('İtibar')}</th><th class="n">${t('Transfer bütçesi')}</th><th></th></tr></thead><tbody>` +
        cs.map(c => `<tr><td>${renkKutu(c)}${esc(c.n)}</td><td>${repYildiz(c.rep)}</td><td class="n">${CM.para(c.tb)}</td><td><button class="btn ana kucuk" data-sec="${c.id}">${t('Seç')}</button></td></tr>`).join('') + '</tbody></table></div>';
      $$('[data-sec]').forEach(b => b.onclick = () => {
        bekle(true, t('Dünya oluşturuluyor…')); localStorage.setItem('cm2627_ad', $('#yAd').value.trim());
        setTimeout(() => { try { const st = CM.yeniOyun(DB, $('#yAd').value.trim() || t('Menajer'), +b.dataset.sec); oyunuAc(st, true); } catch (e) { console.error(e); bildir(t('Hata: {0}', e.message)); bekle(false); } }, 30);
      });
    };
    $('#yUlke').onchange = ligDoldur; $('#yLig').onchange = kulupDoldur; ligDoldur();
  }
  function oyunuAc(state, yeni) {
    if (!yeni) CM.yukle(state);
    G = CM.G(); gecmis = []; ileri = []; suanki = null;
    /* eski kayıtlarda adı boş kalan oyuncular: güncel veritabanından tamamla */
    const bosAd = Object.values(G.players).filter(p => !p.n); if (bosAd.length && window.CM_DB) { const ad = {}; for (const p of [...CM_DB.players, ...(CM_DB.free || [])]) if (p.n) ad[p.id] = p.n; for (const p of bosAd) p.n = ad[p.id] || ('#' + p.id); } degisti = !!yeni; otoSon = G.date; secHaber = null; takSec = null;
    G.mgr.taktikler = G.mgr.taktikler || [];
    CM.akademiKur(CM.benim());
    iskelet(); git('gelen');
  }
})();
