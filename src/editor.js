/* CM 26-27 — Editör: oyuncu / kulüp / lig düzenleme. Değişiklikler tarayıcıda (IndexedDB) saklanır; yeni kariyerler bu veriyi kullanır. */
'use strict';
(function () {
  const CM = window.CM; const esc = CM.esc;
  const $ = s => document.querySelector(s);
  let DB, P, C, L, degisti = false, sekme = 'oyuncu', secili = null, ara = { ad: '', kulup: '', lig: '', mvk: '' };
  const BUGUN = '2026-07-01';

  /* hızlı para seçimi: seçilen değer data-f alanına yazılır */
  const PARA = { w: [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 200000, 400000], v: [100e3, 500e3, 1e6, 2.5e6, 5e6, 10e6, 25e6, 50e6, 100e6, 150e6, 200e6], bal: [-10e6, 0, 1e6, 5e6, 10e6, 25e6, 50e6, 100e6, 250e6, 500e6], tb: [0, 500e3, 1e6, 5e6, 10e6, 25e6, 50e6, 100e6, 200e6, 300e6] };
  const paraSec = k => `<select class="para-sec" data-pf="${k}"><option value="">Hızlı seç ▾</option>${PARA[k].map(v => `<option value="${v}">${CM.para(v)}</option>`).join('')}</select>`;
  document.addEventListener('change', e => { const sc = e.target.closest('select.para-sec'); if (!sc || !sc.value) return; const i = document.querySelector(`[data-f="${sc.dataset.pf}"]`); if (i) i.value = sc.value; sc.value = ''; });
  function bildir(t) { const b = $('#bildirim'); b.textContent = t; b.style.display = 'block'; clearTimeout(bildir.t); bildir.t = setTimeout(() => b.style.display = 'none', 3000); }
  function indeks() {
    P = new Map(); C = new Map(); L = new Map();
    DB.players.forEach(p => P.set(p.id, p)); DB.free = DB.free || []; DB.clubs.forEach(c => C.set(c.id, c)); DB.leagues.forEach(l => L.set(l.id, l));
  }
  const kirli = () => { degisti = true; $('#eKaydet').classList.add('ana'); $('#eKaydet').textContent = 'Kaydet *'; };
  const kulupAd = id => C.has(id) ? C.get(id).n : 'Serbest';
  const kulupSecenek = sec => '<option value="0">— Serbest —</option>' + DB.clubs.slice().sort((a, b) => a.n.localeCompare(b.n, 'tr')).map(c => `<option value="${c.id}" ${c.id === sec ? 'selected' : ''}>${esc(c.n)}</option>`).join('');
  const ligSecenek = sec => DB.leagues.slice().sort((a, b) => (CM.ulke(a.cn) + a.lvl).localeCompare(CM.ulke(b.cn) + b.lvl, 'tr')).map(l => `<option value="${l.id}" ${l.id === sec ? 'selected' : ''}>${esc(CM.ulke(l.cn))} – ${esc(l.n)}</option>`).join('');

  async function basla() {
    DB = await CM.kayit.veritabani();
    DB = JSON.parse(JSON.stringify(DB)); /* çalışma kopyası */
    indeks(); await CM.logoYukle();
    const duz = await CM.kayit.duzenlenmisMi();
    document.body.innerHTML = `<div id="app"><header><div class="logo">CM <span>Editör</span></div><div class="kulup soluk">${duz ? 'Düzenlenmiş veritabanı' : 'Orijinal veritabanı'}</div>
      <div class="satir" style="margin:0 0 0 auto"><button class="btn" id="eKaydet">Kaydet</button><button class="btn" id="eOyun">Oyuna dön</button></div></header>
      <nav><a data-s="oyuncu">Oyuncular</a><a data-s="kulup">Kulüpler</a><a data-s="lig">Ligler</a><div class="ayrac"></div><a data-s="dosya">Dışa / İçe aktar</a></nav><main id="ekran"></main></div>
      <div id="modal"></div><div id="bekle">İşleniyor…</div><div id="bildirim"></div>`;
    document.querySelectorAll('nav a').forEach(a => a.onclick = () => { if (sekme !== a.dataset.s) ara.ad = ''; sekme = a.dataset.s; secili = null; ciz(); });
    $('#eKaydet').onclick = kaydet;
    $('#eOyun').onclick = () => { if (degisti && !confirm('Kaydedilmemiş değişiklikler var. Çıkılsın mı?')) return; location.href = 'index.html'; };
    window.onbeforeunload = () => degisti ? 'x' : undefined;
    ciz();
  }
  async function kaydet() {
    $('#bekle').classList.add('ac');
    try { await CM.kayit.veritabaniKaydet(DB); degisti = false; $('#eKaydet').classList.remove('ana'); $('#eKaydet').textContent = 'Kaydet'; bildir('Kaydedildi. Yeni kariyerler bu veritabanını kullanacak.'); }
    catch (e) { bildir('Kayıt hatası: ' + e.message); }
    $('#bekle').classList.remove('ac');
  }
  function ciz() {
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.s === sekme));
    const el = $('#ekran');
    if (sekme === 'oyuncu') el.innerHTML = secili != null ? oyuncuForm(secili) : oyuncuListe();
    else if (sekme === 'kulup') el.innerHTML = secili != null ? kulupForm(secili) : kulupListe();
    else if (sekme === 'lig') el.innerHTML = secili != null ? ligForm(secili) : ligListe();
    else el.innerHTML = dosyaEkran();
    el.scrollTop = 0; window.scrollTo(0, 0);
    bagla();
  }

  /* ---------- OYUNCULAR ---------- */
  function oyuncuBul() {
    const ad = ara.ad.toLocaleLowerCase('tr'); const kul = +ara.kulup || 0; const lgK = ara.lig ? new Set(L.get(ara.lig).clubs) : null;
    const out = [];
    for (const p of DB.players) {
      if (ad && !p.n.toLocaleLowerCase('tr').includes(ad)) continue;
      if (kul && p.c !== kul) continue;
      if (ara.kulup === 'serbest' && p.c) continue;
      if (lgK && !lgK.has(p.c)) continue;
      if (ara.mvk && !p.po.includes(ara.mvk)) continue;
      out.push(p); if (out.length >= 400) break;
    }
    return out.sort((a, b) => b.ca - a.ca);
  }
  function oyuncuListe() {
    const r = oyuncuBul();
    return `<h1>Oyuncular <span class="alt">${DB.players.length.toLocaleString('tr')} oyuncu</span> <button class="btn" id="yeniO">+ Yeni oyuncu</button></h1>
      <div class="panel satir"><input type="search" id="aAd" placeholder="İsim ara" value="${esc(ara.ad)}"><select id="aLig"><option value="">Tüm ligler</option>${ligSecenek(ara.lig)}</select>
      <select id="aKul"><option value="">Tüm kulüpler</option><option value="serbest" ${ara.kulup === 'serbest' ? 'selected' : ''}>Serbest oyuncular</option>${(ara.lig ? L.get(ara.lig).clubs.map(id => C.get(id)) : DB.clubs).filter(Boolean).sort((a, b) => a.n.localeCompare(b.n, 'tr')).map(c => `<option value="${c.id}" ${String(c.id) === ara.kulup ? 'selected' : ''}>${esc(c.n)}</option>`).join('')}</select>
      <select id="aMvk"><option value="">Tüm mevkiler</option>${CM.POS_SIRA.map(x => `<option value="${x}" ${ara.mvk === x ? 'selected' : ''}>${CM.POS_TAM[x]}</option>`).join('')}</select><button class="btn ana" id="aAra">Ara</button></div>
      <p class="soluk">${r.length >= 400 ? 'İlk 400 sonuç gösteriliyor' : r.length + ' sonuç'} · düzenlemek için tıklayın</p>
      <div class="tablo-kap"><table><thead><tr><th>Ad</th><th>Mvk</th><th class="n">Yaş</th><th>Uyruk</th><th>Kulüp</th><th class="n">Yetenek</th><th class="n">Potansiyel</th><th class="n gizle-m">Değer</th></tr></thead><tbody>
      ${r.map(p => `<tr class="tik" data-p="${p.id}"><td>${esc(p.n)}${p.gen ? ' <span class="soluk" title="Üretilmiş oyuncu">*</span>' : ''}</td><td>${p.po.map(x => CM.pa(x)).join(', ')}</td><td class="n">${CM.yas(p.b, BUGUN)}</td><td>${esc(CM.ulke(p.na[0] || ''))}</td><td>${esc(kulupAd(p.c))}</td><td class="n">${p.ca}</td><td class="n">${p.pa}</td><td class="n gizle-m">${CM.para(p.v)}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function oyuncuForm(id) {
    const p = P.get(id); if (!p) return 'Bulunamadı';
    const inp = (k, v, t = 'text', ek = '') => `<input type="${t}" data-f="${k}" value="${esc(v)}" ${ek}>`;
    const oz = CM.ATTR_GRUP.map(([g, list]) => `<div class="grup"><b>${g}</b>${list.map(a => `<div class="s"><span>${CM.ATTR_AD[a]}</span><input type="number" min="1" max="20" data-at="${a}" value="${CM.at(p, a)}" style="width:58px;padding:2px 4px"></div>`).join('')}</div>`).join('');
    return `<h1><button class="btn" id="geri">◂ Liste</button> ${esc(p.n)} <span class="alt">id ${p.id}</span></h1>
      <div class="izgara"><div class="panel">
        <div class="satir">Ad ${inp('n', p.n, 'text', 'style="flex:1"')}</div>
        <div class="satir">Doğum tarihi ${inp('b', p.b || '', 'date')}</div>
        <div class="satir">Uyruk(lar) ${inp('na', p.na.join(', '), 'text', 'style="flex:1" title="Virgülle ayırın, İngilizce ülke adı (örn. Turkey, Germany)"')}</div>
        <div class="satir">Mevkiler <select data-f="po" multiple size="5">${CM.POS_SIRA.map(x => `<option value="${x}" ${p.po.includes(x) ? 'selected' : ''}>${CM.POS_TAM[x]}</option>`).join('')}</select></div>
        <div class="satir">Ayak <select data-f="f">${[['R', 'Sağ'], ['L', 'Sol'], ['B', 'İki ayak']].map(([k, a]) => `<option value="${k}" ${p.f === k ? 'selected' : ''}>${a}</option>`).join('')}</select> Boy ${inp('h', p.h || '', 'number', 'style="width:80px"')} cm</div>
      </div><div class="panel">
        <div class="satir">Kulüp <select data-f="c" style="max-width:260px">${kulupSecenek(p.c)}</select></div>
        <div class="satir">Sözleşme bitişi ${inp('ce', p.ce || '', 'date')}</div>
        <div class="satir">Haftalık maaş € ${inp('w', p.w, 'number')} ${paraSec('w')}</div>
        <div class="satir">Piyasa değeri € ${inp('v', p.v, 'number')} ${paraSec('v')}</div>
        <div class="satir">Mevcut yetenek (1-200) ${inp('ca', p.ca, 'number', 'min="1" max="200" style="width:80px"')}</div>
        <div class="satir">Potansiyel (1-200) ${inp('pa', p.pa, 'number', 'min="1" max="200" style="width:80px"')}</div>
      </div></div>
      <div class="satir"><button class="btn ana" id="oUygula">Değişiklikleri uygula</button><button class="btn" id="oOlcek">Özellikleri yeteneğe göre ölçekle</button><button class="btn kirmizi" id="oSil">Oyuncuyu sil</button></div>
      <h2>Özellikler (1-20)</h2><div class="oz">${oz}</div>`;
  }
  function oyuncuUygula(p) {
    const f = k => document.querySelector(`[data-f="${k}"]`);
    p.n = f('n').value.trim() || p.n; p.b = f('b').value || p.b;
    p.na = f('na').value.split(',').map(s => s.trim()).filter(Boolean);
    const po = [...f('po').selectedOptions].map(o => o.value); if (po.length) p.po = CM.POS_SIRA.filter(x => po.includes(x)).sort((a, b) => p.po.indexOf(a) < 0 ? 1 : p.po.indexOf(b) < 0 ? -1 : p.po.indexOf(a) - p.po.indexOf(b));
    p.f = f('f').value; p.h = +f('h').value || p.h;
    const yeniC = +f('c').value;
    if (yeniC !== p.c) { p.c = yeniC; delete p.lo; DB.free = DB.free.filter(x => x !== p.id); if (!yeniC) DB.free.push(p.id); }
    p.ce = f('ce').value || null; p.w = Math.max(0, +f('w').value | 0); p.v = Math.max(0, +f('v').value | 0);
    p.ca = CM.clamp(+f('ca').value | 0, 1, 200); p.pa = CM.clamp(Math.max(+f('pa').value | 0, p.ca), 1, 200);
    document.querySelectorAll('[data-at]').forEach(i => CM.setAt(p, i.dataset.at, +i.value));
    kirli();
  }

  /* ---------- KULÜPLER ---------- */
  function kulupListe() {
    const ad = ara.ad.toLocaleLowerCase('tr');
    const r = DB.clubs.filter(c => (!ad || c.n.toLocaleLowerCase('tr').includes(ad)) && (!ara.lig || c.lg === ara.lig)).sort((a, b) => b.rep - a.rep).slice(0, 400);
    return `<h1>Kulüpler <span class="alt">${DB.clubs.length} kulüp</span></h1>
      <div class="panel satir"><input type="search" id="aAd" placeholder="Kulüp ara" value="${esc(ara.ad)}"><select id="aLig"><option value="">Tüm ligler</option>${ligSecenek(ara.lig)}</select><button class="btn ana" id="aAra">Ara</button></div>
      <div class="tablo-kap"><table><thead><tr><th>Kulüp</th><th>Lig</th><th class="n">İtibar</th><th class="n">Banka</th><th class="n">Transfer bütçesi</th><th class="n gizle-m">Stadyum</th></tr></thead><tbody>
      ${r.map(c => `<tr class="tik" data-c="${c.id}"><td><span class="arma-k">${CM.arma(c, 18, true)}</span>${esc(c.n)}</td><td>${esc(L.get(c.lg) ? L.get(c.lg).n : '-')}</td><td class="n">${c.rep}</td><td class="n">${CM.para(c.bal)}</td><td class="n">${CM.para(c.tb)}</td><td class="n gizle-m">${(c.cap || 0).toLocaleString('tr')}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function kulupForm(id) {
    const c = C.get(id); const sq = DB.players.filter(p => p.c === id).sort((a, b) => CM.POS_SIRA.indexOf(a.po[0]) - CM.POS_SIRA.indexOf(b.po[0]));
    const inp = (k, v, t = 'text', ek = '') => `<input type="${t}" data-f="${k}" value="${esc(v)}" ${ek}>`;
    return `<h1><button class="btn" id="geri">◂ Liste</button> ${esc(c.n)}</h1>
      <div class="izgara"><div class="panel">
        <div class="satir">Ad ${inp('n', c.n, 'text', 'style="flex:1"')}</div>
        <div class="satir">Lig <select data-f="lg" style="max-width:280px">${ligSecenek(c.lg)}</select></div>
        <div class="satir">Renkler ${inp('c0', c.col[0], 'color')} ${inp('c1', c.col[1] || '#ffffff', 'color')}</div>
        <div class="satir">İtibar (1-10000) ${inp('rep', c.rep, 'number')}</div>
      </div><div class="panel logo-panel"><div class="logo-onizle">${CM.arma(c, 96)}</div><div>
        <p class="soluk">${CM.LOGO[c.id] ? 'Kendi yüklediğiniz logo kullanılıyor.' : (window.CM_LOGOLAR || []).includes(c.id) ? 'İndirilmiş gerçek logo kullanılıyor (kişisel kullanım).' : 'Kulüp renklerinden üretilmiş arma kullanılıyor.'} Kendi logo resminizi (PNG/JPG/SVG) ekleyebilirsiniz; yalnızca bu cihazda saklanır.</p>
        <div class="satir"><button class="btn ana" id="kLogo">Logo yükle…</button>${CM.LOGO[c.id] ? '<button class="btn kirmizi" id="kLogoSil">Logoyu kaldır</button>' : ''}</div></div></div><div class="panel">
        <div class="satir">Banka € ${inp('bal', c.bal, 'number')} ${paraSec('bal')}</div>
        <div class="satir">Transfer bütçesi € ${inp('tb', c.tb, 'number')} ${paraSec('tb')}</div>
        <div class="satir">Stadyum kapasitesi ${inp('cap', c.cap, 'number')}</div>
      </div></div>
      <div class="satir"><button class="btn ana" id="kUygula">Değişiklikleri uygula</button></div>
      <h2>Kadro (${sq.length})</h2><div class="tablo-kap"><table><thead><tr><th>Ad</th><th>Mvk</th><th class="n">Yaş</th><th class="n">Yetenek</th><th></th></tr></thead><tbody>
      ${sq.map(p => `<tr><td><a data-po="${p.id}">${esc(p.n)}</a></td><td>${p.po.map(x => CM.pa(x)).join(', ')}</td><td class="n">${CM.yas(p.b, BUGUN)}</td><td class="n">${p.ca}</td><td><button class="btn kirmizi" data-cik="${p.id}">Kadrodan çıkar</button></td></tr>`).join('')}</tbody></table></div>
      <div class="satir" style="margin-top:10px"><input type="search" id="kEkleAra" placeholder="Kadroya eklenecek oyuncu adı"><button class="btn" id="kEkle">Ara ve ekle</button></div><div id="kEkleSonuc"></div>`;
  }
  function kulupUygula(c) {
    const f = k => document.querySelector(`[data-f="${k}"]`);
    c.n = f('n').value.trim() || c.n; c.col = [f('c0').value, f('c1').value];
    c.rep = CM.clamp(+f('rep').value | 0, 1, 10000); c.bal = +f('bal').value | 0; c.tb = Math.max(0, +f('tb').value | 0); c.cap = Math.max(0, +f('cap').value | 0);
    const yeniLg = f('lg').value;
    if (yeniLg !== c.lg) { const eski = L.get(c.lg); if (eski) eski.clubs = eski.clubs.filter(x => x !== c.id); L.get(yeniLg).clubs.push(c.id); c.lg = yeniLg; c.cn = L.get(yeniLg).cn; }
    kirli();
  }

  /* ---------- LİGLER ---------- */
  function ligListe() {
    return `<h1>Ligler <span class="alt">${DB.leagues.length} lig</span></h1><div class="tablo-kap"><table><thead><tr><th>Ülke</th><th>Lig</th><th class="n">Seviye</th><th class="n">Takım</th><th class="n">Güç</th></tr></thead><tbody>
      ${DB.leagues.slice().sort((a, b) => (CM.ulke(a.cn) + a.lvl).localeCompare(CM.ulke(b.cn) + b.lvl, 'tr')).map(l => `<tr class="tik" data-l="${l.id}"><td>${esc(CM.ulke(l.cn))}</td><td>${esc(l.n)}</td><td class="n">${l.lvl}</td><td class="n">${l.clubs.length}</td><td class="n">${l.str.toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function ligForm(id) {
    const l = L.get(id);
    return `<h1><button class="btn" id="geri">◂ Liste</button> ${esc(l.n)}</h1><div class="panel">
      <div class="satir">Ad <input type="text" data-f="n" value="${esc(l.n)}" style="flex:1"></div>
      <div class="satir">Ülke (İngilizce) <input type="text" data-f="cn" value="${esc(l.cn)}"></div>
      <div class="satir">Seviye <input type="number" data-f="lvl" value="${l.lvl}" min="1" max="10" style="width:70px"> Güç (0.35-1) <input type="number" data-f="str" value="${l.str}" step="0.01" min="0.35" max="1" style="width:90px"></div>
      <div class="satir"><button class="btn ana" id="lUygula">Değişiklikleri uygula</button></div></div>
      <h2>Takımlar (${l.clubs.length})</h2><div class="panel">${l.clubs.map(cid => C.get(cid)).filter(Boolean).map(c => `<div><a data-co="${c.id}">${esc(c.n)}</a></div>`).join('')}</div>
      <p class="soluk">Takım taşımak için kulübü açıp ligini değiştirin. Fikstür için ligde en az 2 takım olmalı; çift sayı önerilir.</p>`;
  }

  /* ---------- DOSYA ---------- */
  function dosyaEkran() {
    return `<h1>Dışa / İçe aktar</h1><div class="izgara">
      <div class="panel"><h2 style="margin-top:0">Dışa aktar</h2><p>Tüm veritabanını (oyuncular, kulüpler, ligler) JSON dosyası olarak indirir. Yedek almak ya da başka cihaza taşımak için.</p><button class="btn ana" id="dDisa">Veritabanını indir</button></div>
      <div class="panel"><h2 style="margin-top:0">İçe aktar</h2><p>Daha önce indirdiğiniz bir veritabanı dosyasını yükler (kaydetmeyi unutmayın).</p><button class="btn" id="dIce">Dosya seç</button></div>
      <div class="panel"><h2 style="margin-top:0">Toplu logo yükle</h2><p>Birden çok resim seçin. Dosya adı kulüp numarası (ör. <code>141.png</code>) ya da kulüp adı (ör. <code>Galatasaray.png</code>) olmalı. Yüklü logo: <b>${Object.keys(CM.LOGO).length}</b></p><div class="satir"><button class="btn ana" id="dLogo">Resimleri seç</button>${Object.keys(CM.LOGO).length ? '<button class="btn kirmizi" id="dLogoSil">Tüm logoları sil</button>' : ''}</div></div>
      <div class="panel"><h2 style="margin-top:0">Sıfırla</h2><p>Tüm editör değişikliklerini siler, orijinal veritabanına döner. Kayıtlı kariyerler etkilenmez.</p><button class="btn kirmizi" id="dSifir">Orijinale dön</button></div></div>
      <p class="soluk">Not: Editör değişiklikleri yalnızca <b>yeni başlatılan kariyerlere</b> uygulanır.</p>`;
  }

  /* ---------- olaylar ---------- */
  function bagla() {
    const b = (s, fn) => { const e = $(s); if (e) e.onclick = fn; };
    b('#geri', () => { secili = null; ciz(); });
    const araOku = () => { ara.ad = $('#aAd').value; if ($('#aLig')) { if (ara.lig !== $('#aLig').value) ara.kulup = ''; ara.lig = $('#aLig').value; } if ($('#aKul') && ara.lig === ($('#aLig') || {}).value) ara.kulup = $('#aKul').value || ara.kulup; if ($('#aMvk')) ara.mvk = $('#aMvk').value; ciz(); };
    b('#aAra', araOku); if ($('#aAd')) $('#aAd').onkeydown = e => { if (e.key === 'Enter') araOku(); };
    if ($('#aLig')) $('#aLig').onchange = () => { ara.lig = $('#aLig').value; ara.kulup = ''; ciz(); };
    if ($('#aKul')) $('#aKul').onchange = () => { ara.kulup = $('#aKul').value; ciz(); };
    document.querySelectorAll('tr[data-p]').forEach(t => t.onclick = () => { secili = +t.dataset.p; ciz(); });
    document.querySelectorAll('tr[data-c]').forEach(t => t.onclick = () => { secili = +t.dataset.c; ciz(); });
    document.querySelectorAll('tr[data-l]').forEach(t => t.onclick = () => { secili = t.dataset.l; ciz(); });
    document.querySelectorAll('a[data-po]').forEach(a => a.onclick = () => { sekme = 'oyuncu'; secili = +a.dataset.po; ciz(); });
    document.querySelectorAll('a[data-co]').forEach(a => a.onclick = () => { sekme = 'kulup'; secili = +a.dataset.co; ciz(); });
    b('#yeniO', () => {
      const id = Math.max(...DB.players.map(p => p.id)) + 1;
      const p = { id, n: 'Yeni Oyuncu', b: '2004-01-01', na: ['Turkey'], po: ['MC'], f: 'R', h: 180, c: 0, v: 500000, ce: null, ca: 80, pa: 120, a: 'J'.repeat(CM.ATTR.length), s: [0, 0, 0], w: 3000 };
      DB.players.push(p); DB.free.push(id); P.set(id, p); secili = id; kirli(); ciz();
    });
    b('#oUygula', () => { oyuncuUygula(P.get(secili)); bildir('Uygulandı (kalıcı olması için Kaydet).'); ciz(); });
    b('#oOlcek', () => {
      const p = P.get(secili); oyuncuUygula(p);
      const ort = CM.ATTR.reduce((s, a) => s + CM.at(p, a), 0) / CM.ATTR.length; const hedef = CM.clamp(p.ca / 10 + 1, 3, 19);
      CM.ATTR.forEach(a => CM.setAt(p, a, CM.at(p, a) * hedef / ort)); bildir('Özellikler yetenek puanına göre ölçeklendi.'); ciz();
    });
    b('#oSil', () => { if (!confirm('Oyuncu silinsin mi?')) return; DB.players = DB.players.filter(p => p.id !== secili); DB.free = DB.free.filter(x => x !== secili); P.delete(secili); secili = null; kirli(); ciz(); });
    b('#kUygula', () => { kulupUygula(C.get(secili)); bildir('Uygulandı (kalıcı olması için Kaydet).'); ciz(); });
    document.querySelectorAll('[data-cik]').forEach(x => x.onclick = () => { const p = P.get(+x.dataset.cik); p.c = 0; DB.free.push(p.id); kirli(); ciz(); });
    b('#kEkle', () => {
      const q = $('#kEkleAra').value.toLocaleLowerCase('tr'); if (q.length < 2) return;
      const r = DB.players.filter(p => p.n.toLocaleLowerCase('tr').includes(q) && p.c !== secili).slice(0, 20);
      $('#kEkleSonuc').innerHTML = r.map(p => `<div class="satir"><button class="btn yesil" data-ekle="${p.id}">Ekle</button>${esc(p.n)} <span class="soluk">${esc(kulupAd(p.c))} · ${p.ca}</span></div>`).join('') || '<p class="soluk">Bulunamadı</p>';
      document.querySelectorAll('[data-ekle]').forEach(x => x.onclick = () => { const p = P.get(+x.dataset.ekle); p.c = secili; delete p.lo; DB.free = DB.free.filter(i => i !== p.id); kirli(); ciz(); });
    });
    b('#lUygula', () => {
      const l = L.get(secili); const f = k => document.querySelector(`[data-f="${k}"]`);
      l.n = f('n').value.trim() || l.n; l.cn = f('cn').value.trim() || l.cn; l.lvl = CM.clamp(+f('lvl').value | 0, 1, 10); l.str = CM.clamp(+f('str').value, .35, 1);
      l.clubs.forEach(id => { const c = C.get(id); if (c) c.cn = l.cn; });
      kirli(); bildir('Uygulandı (kalıcı olması için Kaydet).'); ciz();
    });
    const resimSec = coklu => new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = coklu; i.onchange = () => ok([...i.files]); i.click(); });
    const logoKaydet = async () => { await CM.kayit.logolarKaydet(CM.LOGO); };
    b('#kLogo', async () => { const fl = await resimSec(false); if (!fl.length) return; try { CM.LOGO[secili] = await CM.logoHazirla(fl[0]); await logoKaydet(); bildir('Logo kaydedildi.'); } catch (e) { bildir('Resim okunamadı'); } ciz(); });
    b('#kLogoSil', async () => { delete CM.LOGO[secili]; await logoKaydet(); bildir('Logo kaldırıldı.'); ciz(); });
    b('#dLogoSil', async () => { if (!confirm('Tüm logolar silinsin mi?')) return; CM.LOGO = {}; await logoKaydet(); ciz(); });
    b('#dLogo', async () => {
      const fl = await resimSec(true); if (!fl.length) return;
      const norm = x => x.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
      const adla = new Map(); DB.clubs.forEach(c => { const k = norm(c.n); if (!adla.has(k)) adla.set(k, c.id); });
      $('#bekle').classList.add('ac'); let n = 0; const olmayan = [];
      for (const dosya of fl) {
        const ad = dosya.name.replace(/\.[^.]+$/, ''); const id = /^\d+$/.test(ad) && C.get(+ad) ? +ad : adla.get(norm(ad));
        if (!id) { olmayan.push(dosya.name); continue; }
        try { CM.LOGO[id] = await CM.logoHazirla(dosya); n++; } catch (e) { olmayan.push(dosya.name); }
      }
      await logoKaydet(); $('#bekle').classList.remove('ac');
      bildir(n + ' logo yüklendi' + (olmayan.length ? ', eşleşmeyen: ' + olmayan.slice(0, 5).join(', ') + (olmayan.length > 5 ? '…' : '') : '')); ciz();
    });
    b('#dDisa', () => CM.indir('cm2627_veritabani.json', DB));
    b('#dIce', async () => { try { const d = await CM.dosyaOku(); if (!d.players || !d.clubs || !d.leagues) throw 0; DB = d; indeks(); kirli(); bildir('Yüklendi. Kalıcı olması için Kaydet.'); ciz(); } catch (e) { bildir('Geçersiz dosya'); } });
    b('#dSifir', async () => { if (!confirm('Tüm editör değişiklikleri silinsin mi?')) return; await CM.kayit.veritabaniSifirla(); degisti = false; location.reload(); });
  }
  basla();
})();
