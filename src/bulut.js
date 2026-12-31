/* CM 26-27 — bulut kayıt: kayıtları kullanıcının GİZLİ GitHub deposunda saklar (PC ↔ iPhone eşitleme).
   Ayarlar bu cihazda localStorage 'cm2627_bulut' içinde tutulur: { kullanici, depo, anahtar, oto }.
   Erişim anahtarı yalnızca bu cihazda saklanır, hiçbir yere gönderilmez (yalnızca api.github.com'a). */
'use strict';
(function () {
  const CM = window.CM; const AN = 'cm2627_bulut'; const KLASOR = 'kayitlar';
  const ayar = () => { try { return Object.assign({ kullanici: '', depo: 'cm2627-kayitlar', anahtar: '', oto: true }, JSON.parse(localStorage.getItem(AN) || '{}')); } catch (e) { return { kullanici: '', depo: 'cm2627-kayitlar', anahtar: '', oto: true }; } };
  const ayarYaz = a => localStorage.setItem(AN, JSON.stringify(a));
  const hazir = () => { const a = ayar(); return !!(a.kullanici && a.depo && a.anahtar); };
  const dosyaAdi = slot => String(slot).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 60) || 'kayit';

  /* ---- sıkıştırma (gzip) + base64 ---- */
  async function sikistir(nesne) {
    const akis = new Blob([JSON.stringify(nesne)]).stream().pipeThrough(new CompressionStream('gzip'));
    return new Uint8Array(await new Response(akis).arrayBuffer());
  }
  async function ac(baytlar) {
    const akis = new Blob([baytlar]).stream().pipeThrough(new DecompressionStream('gzip'));
    return JSON.parse(await new Response(akis).text());
  }
  function b64(baytlar) { let s = ''; const P = 0x8000; for (let i = 0; i < baytlar.length; i += P) s += String.fromCharCode.apply(null, baytlar.subarray(i, i + P)); return btoa(s); }
  const metinB64 = m => b64(new TextEncoder().encode(m));

  /* ---- GitHub API ---- */
  async function api(yol, secenek = {}) {
    const a = ayar(); if (!hazir()) throw new Error(CM.t('Bulut kayıt ayarlanmadı (Ayarlar > Bulut kayıt).'));
    const r = await fetch(`https://api.github.com/repos/${encodeURIComponent(a.kullanici)}/${encodeURIComponent(a.depo)}${yol}`, Object.assign({ cache: 'no-store' }, secenek, {
      headers: Object.assign({ Authorization: 'Bearer ' + a.anahtar, 'X-GitHub-Api-Version': '2022-11-28', Accept: 'application/vnd.github+json' }, secenek.headers || {})
    }));
    if (r.status === 401) throw new Error(CM.t('Erişim anahtarı geçersiz ya da süresi dolmuş.'));
    if (r.status === 403) throw new Error(CM.t('Erişim anahtarının bu depoya yazma izni yok.'));
    return r;
  }
  async function shaAl(yol) { const r = await api('/contents/' + yol); if (r.status === 404) return null; if (!r.ok) throw new Error('GitHub ' + r.status); return (await r.json()).sha; }
  async function yaz(yol, icerikB64, mesaj) {
    const sha = await shaAl(yol);
    const r = await api('/contents/' + yol, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ message: mesaj, content: icerikB64 }, sha ? { sha } : {})) });
    if (!r.ok) throw new Error('GitHub ' + r.status + ': ' + ((await r.json().catch(() => ({}))).message || ''));
  }
  async function hamOku(yol) { const r = await api('/contents/' + yol, { headers: { Accept: 'application/vnd.github.raw' } }); if (r.status === 404) return null; if (!r.ok) throw new Error('GitHub ' + r.status); return new Uint8Array(await r.arrayBuffer()); }
  async function dizin() { const b = await hamOku(KLASOR + '/index.json'); if (!b) return {}; try { return JSON.parse(new TextDecoder().decode(b)); } catch (e) { return {}; } }
  const cihaz = () => /iPhone|iPad|Android/i.test(navigator.userAgent) ? 'mobil' : 'pc';

  CM.bulut = {
    ayar, ayarYaz, hazir, sikistir, ac,
    async dene() {
      const r = await api(''); if (r.status === 404) throw new Error(CM.t('Depo bulunamadı. Kullanıcı adını ve depo adını kontrol edin.')); if (!r.ok) throw new Error('GitHub ' + r.status);
      const d = await r.json(); return { gizli: d.private, yazma: !d.permissions || d.permissions.push };
    },
    async kaydet(slot, G) {
      const ad = dosyaAdi(slot); const baytlar = await sikistir(G);
      await yaz(`${KLASOR}/${ad}.json.gz`, b64(baytlar), `Kayıt: ${slot}`);
      const d = await dizin();
      d[ad] = { slot, ad: G.mgr.ad, kulup: G.clubs[G.mgr.club].n, tarih: G.date, zaman: Date.now(), boyut: baytlar.length, cihaz: cihaz() };
      await yaz(`${KLASOR}/index.json`, metinB64(JSON.stringify(d, null, 1)), `Dizin: ${slot}`);
      return baytlar.length;
    },
    async liste() { const d = await dizin(); return Object.entries(d).map(([dosya, o]) => Object.assign({ dosya }, o)).sort((a, b) => b.zaman - a.zaman); },
    async yukle(dosya) { const b = await hamOku(`${KLASOR}/${dosya}.json.gz`); if (!b) throw new Error(CM.t('Kayıt bulutta bulunamadı.')); return ac(b); },
    async sil(dosya) {
      const yol = `${KLASOR}/${dosya}.json.gz`; const sha = await shaAl(yol);
      if (sha) await api('/contents/' + yol, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: 'Sil: ' + dosya, sha }) });
      const d = await dizin(); delete d[dosya]; await yaz(`${KLASOR}/index.json`, metinB64(JSON.stringify(d, null, 1)), 'Dizin: sil ' + dosya);
    }
  };
  /* sıkıştırılmış kayıt dosyası (yedek yol: dosyayla taşıma) */
  CM.dosyayaKaydet = async function (ad, G) {
    const b = await sikistir(G); const u = URL.createObjectURL(new Blob([b], { type: 'application/gzip' }));
    const a = document.createElement('a'); a.href = u; a.download = dosyaAdi(ad) + '.cm2627'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    return b.length;
  };
  /* dosyadan yükle: hem eski .json hem sıkıştırılmış .cm2627 */
  CM.dosyaOku = function () {
    return new Promise((ok, no) => {
      const i = document.createElement('input'); i.type = 'file';
      i.onchange = async () => {
        const f = i.files[0]; if (!f) return no();
        try { const b = new Uint8Array(await f.arrayBuffer()); ok(b[0] === 0x1f && b[1] === 0x8b ? await ac(b) : JSON.parse(new TextDecoder().decode(b))); } catch (e) { no(e); }
      };
      i.click();
    });
  };
})();
