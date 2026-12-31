/* CM 26-27 — kayıt: IndexedDB (adlandırılmış kariyer kayıtları, editör veritabanı, müzik dosyaları) */
'use strict';
(function () {
  const CM = window.CM;
  const DBN = 'cm2627', VER = 1;
  let baglanti = null;
  function ac() {
    if (baglanti) return Promise.resolve(baglanti);
    return new Promise((ok, no) => {
      const r = indexedDB.open(DBN, VER);
      r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('kayit')) d.createObjectStore('kayit'); if (!d.objectStoreNames.contains('veri')) d.createObjectStore('veri'); };
      r.onsuccess = () => { baglanti = r.result; ok(baglanti); }; r.onerror = () => no(r.error);
    });
  }
  async function islem(store, mode, fn) {
    const d = await ac();
    return new Promise((ok, no) => { const tx = d.transaction(store, mode); const s = tx.objectStore(store); const r = fn(s); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => no(tx.error); tx.onabort = () => no(tx.error); });
  }
  CM.kayit = {
    /* slot: serbest metin ad (ör. "Sezon 1", "oto") */
    async kaydet(slot, G) {
      const ozet = { slot, ad: G.mgr.ad, kulup: G.clubs[G.mgr.club].n, tarih: G.date, zaman: Date.now() };
      G.kayitAdi = slot === 'oto' ? (G.kayitAdi || null) : slot;
      await islem('kayit', 'readwrite', s => { s.put(G, 'oyun_' + slot); s.put(ozet, 'ozet_' + slot); });
    },
    async yukle(slot) { return islem('kayit', 'readonly', s => s.get('oyun_' + slot)); },
    async sil(slot) { return islem('kayit', 'readwrite', s => { s.delete('oyun_' + slot); s.delete('ozet_' + slot); }); },
    async liste() {
      const anahtar = await islem('kayit', 'readonly', s => s.getAllKeys());
      const out = [];
      for (const k of anahtar || []) if (String(k).startsWith('ozet_')) { const o = await islem('kayit', 'readonly', s => s.get(k)); if (o) out.push(o); }
      return out.sort((a, b) => b.zaman - a.zaman);
    },
    async veritabani() { const e = await islem('veri', 'readonly', s => s.get('db')); return e || window.CM_DB; },
    async veritabaniKaydet(db) { return islem('veri', 'readwrite', s => s.put(db, 'db')); },
    async veritabaniSifirla() { return islem('veri', 'readwrite', s => s.delete('db')); },
    async duzenlenmisMi() { const e = await islem('veri', 'readonly', s => s.count('db')); return !!e; },
    async muzikListe() { return islem('veri', 'readonly', s => s.get('muzik')); },
    async muzikKaydet(l) { return islem('veri', 'readwrite', s => s.put(l, 'muzik')); },
    async logolar() { return islem('veri', 'readonly', s => s.get('logolar')); },
    async logolarKaydet(l) { return islem('veri', 'readwrite', s => s.put(l, 'logolar')); }
  };
  CM.indir = function (ad, veri) {
    const b = new Blob([JSON.stringify(veri)], { type: 'application/json' }); const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = ad; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  CM.dosyaOku = function () {
    return new Promise((ok, no) => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
      i.onchange = () => { const f = i.files[0]; if (!f) return no(); const r = new FileReader(); r.onload = () => { try { ok(JSON.parse(r.result)); } catch (e) { no(e); } }; r.readAsText(f); };
      i.click();
    });
  };
})();
