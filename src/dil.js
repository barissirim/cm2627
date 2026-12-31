/* CM 26-27 — ayarlar (cihazda saklanır) + dil desteği (Türkçe / English). Anahtar = Türkçe metin. */
'use strict';
(function () {
  const CM = window.CM;
  const VARSAYILAN = { dil: 'tr', ses: true, efekt: .8, seyirci: .6, muzik: .5, muzikAcik: true, macHiz: 1, yazi: 1, otoKayit: 7, anlatimTek: true, haberMac: true, spiker: true, spikerAz: false, spikerHiz: 1.05, spikerSeviye: 1, spikerSes: '', tikSes: false };
  let kayitli = {};
  try { kayitli = JSON.parse(localStorage.getItem('cm2627_ayar') || '{}'); } catch (e) { }
  CM.ayar = Object.assign({}, VARSAYILAN, kayitli);
  CM.ayarKaydet = () => { try { localStorage.setItem('cm2627_ayar', JSON.stringify(CM.ayar)); } catch (e) { } };
  CM.EN = CM.EN || {};

  /* çeviri: CM.t('Metin {0}', arg) */
  CM.t = function (s, ...a) {
    let r = (CM.ayar.dil === 'en' && CM.EN[s]) || s;
    return a.length ? r.replace(/\{(\d+)\}/g, (m, i) => a[+i] != null ? a[+i] : '') : r;
  };
  /* kayıtlı şablonları çevir: 'metin' | ['şablon {0}', arg, {t:'çevrilecek'}, {d:'2026-08-08'}, {u:'Germany'}] */
  const arg = a => a == null ? '' : Array.isArray(a) ? CM.tf(a) : typeof a === 'object' ? (a.t != null ? CM.t(a.t) : a.d ? CM.tarih(a.d) : a.u ? CM.ulke(a.u) : '') : String(a);
  CM.tf = x => x == null ? '' : Array.isArray(x) ? CM.t(x[0]).replace(/\{(\d+)\}/g, (m, i) => arg(x[+i + 1])) : typeof x === 'object' ? arg(x) : CM.t(String(x));

  /* ülke adı: İngilizce kaynak veri, Türkçede çevrilir */
  CM.ulke = n => CM.ayar.dil === 'en' ? n : (CM.ULKE[n] || n);

  const AY_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const GUN_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  CM.tarih = (d, kisa) => {
    const t = new Date(d + 'T12:00:00Z'); const en = CM.ayar.dil === 'en';
    const ay = (en ? AY_EN : CM.AYLAR)[t.getUTCMonth()], gun = (en ? GUN_EN : CM.GUNLER)[t.getUTCDay()];
    if (kisa) return en ? `${ay.slice(0, 3)} ${t.getUTCDate()}` : `${t.getUTCDate()} ${ay.slice(0, 3)}`;
    return en ? `${gun} ${t.getUTCDate()} ${ay} ${t.getUTCFullYear()}` : `${gun} ${t.getUTCDate()} ${ay} ${t.getUTCFullYear()}`;
  };

  /* mevki adları */
  const KISA_EN = { GK: 'GK', DC: 'DC', DR: 'DR', DL: 'DL', WBR: 'WBR', WBL: 'WBL', DM: 'DM', MC: 'MC', MR: 'MR', ML: 'ML', AMC: 'AMC', AMR: 'AMR', AML: 'AML', ST: 'ST' };
  const TAM_EN = { GK: 'Goalkeeper', DC: 'Centre Back', DR: 'Right Back', DL: 'Left Back', WBR: 'Right Wing Back', WBL: 'Left Wing Back', DM: 'Defensive Midfielder', MC: 'Central Midfielder', MR: 'Right Midfielder', ML: 'Left Midfielder', AMC: 'Attacking Midfielder', AMR: 'Right Winger', AML: 'Left Winger', ST: 'Striker' };
  const LISTE_EN = { GK: 'GK', DC: 'D C', DR: 'D R', DL: 'D L', WBR: 'WB R', WBL: 'WB L', DM: 'DM', MC: 'M C', MR: 'M R', ML: 'M L', AMC: 'AM C', AMR: 'AM R', AML: 'AM L', ST: 'ST' };
  CM.pk = p => CM.ayar.dil === 'en' ? KISA_EN[p] : CM.POS_KISA[p];      /* sahada kısa */
  CM.pa = p => CM.ayar.dil === 'en' ? LISTE_EN[p] : CM.POS_KISA[p];       /* listelerde */
  CM.pt = p => CM.ayar.dil === 'en' ? TAM_EN[p] : CM.POS_TAM[p];        /* tam ad */
  /* özellik adları ve kısaltmalar */
  const ATTR_EN = { ref: 'Reflexes', hav: 'Aerial Ability', bir: 'One on Ones', ell: 'Handling', deg: 'Kicking', bit: 'Finishing', pas: 'Passing', ort: 'Crossing', dri: 'Dribbling', tek: 'Technique', kaf: 'Heading', uza: 'Long Shots', mar: 'Marking', kap: 'Tackling', dur: 'Set Pieces', poz: 'Positioning', tsz: 'Off the Ball', yar: 'Creativity', kar: 'Decisions', azm: 'Determination', cal: 'Work Rate', lid: 'Leadership', sog: 'Composure', hiz: 'Pace', day: 'Stamina', guc: 'Strength', cev: 'Agility' };
  const KIS_TR = { ref: 'Ref', hav: 'Hav', bir: 'Bir', ell: 'TTu', deg: 'Deg', bit: 'Bit', pas: 'Pas', ort: 'Ort', dri: 'Sür', tek: 'Tek', kaf: 'Kaf', uza: 'Uzk', mar: 'Mrk', kap: 'Kap', dur: 'DTo', poz: 'Poz', tsz: 'Tsz', yar: 'Yar', kar: 'Kar', azm: 'Azm', cal: 'Çal', lid: 'Lid', sog: 'Soğ', hiz: 'Hız', day: 'Day', guc: 'Güç', cev: 'Çev' };
  const KIS_EN = { ref: 'Ref', hav: 'Aer', bir: '1v1', ell: 'Han', deg: 'Kic', bit: 'Fin', pas: 'Pas', ort: 'Cro', dri: 'Dri', tek: 'Tec', kaf: 'Hea', uza: 'Lon', mar: 'Mar', kap: 'Tck', dur: 'SP', poz: 'Pos', tsz: 'OtB', yar: 'Cre', kar: 'Dec', azm: 'Det', cal: 'Wor', lid: 'Ldr', sog: 'Cmp', hiz: 'Pac', day: 'Sta', guc: 'Str', cev: 'Agi' };
  CM.oa = a => CM.ayar.dil === 'en' ? ATTR_EN[a] : CM.ATTR_AD[a];
  CM.ok3 = a => (CM.ayar.dil === 'en' ? KIS_EN : KIS_TR)[a];
})();
