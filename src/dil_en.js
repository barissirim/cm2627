/* CM 26-27 — English dictionary (key = Turkish text) */
'use strict';
window.CM.EN = Object.assign(window.CM.EN || {}, {
  /* genel */
  'Kapat': 'Close', 'İşleniyor…': 'Processing…', 'Serbest': 'Free', 'Çok iyi': 'Superb', 'İyi': 'Good', 'Normal': 'Normal', 'Düşük': 'Low', 'Çok düşük': 'Very low',
  'Kayıt yok': 'No records', 'Geri': 'Back', 'İleri': 'Forward', 'Devam': 'Continue', 'Maç sürerken başka ekrana geçemezsiniz.': 'You cannot leave the match screen during a match.',
  'Maç Günü': 'Match Day', 'Gelen Kutusu': 'Inbox', 'Sonraki maç': 'Next match', 'İç saha': 'Home', 'Deplasman': 'Away', 'Transfer bütçesi': 'Transfer budget', 'Banka': 'Bank',
  'yeni mesaj': 'new messages', 'Kaydedilmemiş ilerleme': 'Unsaved progress', 'Kaydediliyor…': 'Saving…', 'Oyun kaydedildi: {0}': 'Game saved: {0}', 'Kayıt hatası: {0}': 'Save error: {0}',
  'Farklı Kaydet': 'Save As', 'Kayıt adı': 'Save name', 'Mevcut kayıtlar (üzerine yazmak için tıklayın)': 'Existing saves (click to overwrite)', 'Vazgeç': 'Cancel', 'Kaydet': 'Save',
  'Geçerli bir ad yazın.': 'Please enter a valid name.', 'Otomatik kayıt': 'Autosave', 'Kaydedilme': 'Saved', 'Yükle': 'Load', 'Sil': 'Delete', 'Kayıtlı oyun yok.': 'No saved games.',
  'Yükleniyor…': 'Loading…', '"{0}" kaydı silinsin mi?': 'Delete save "{0}"?', 'Oyun Yükle': 'Load Game', 'Kaydedilmemiş ilerlemeniz kaybolacak.': 'Your unsaved progress will be lost.',
  'Dosyadan yükle…': 'Load from file…', 'Dosya okunamadı': 'Could not read file', 'Son kayıttan bu yana yaptığınız ilerleme kaydedilmedi. Ne yapmak istersiniz?': 'Your progress since the last save has not been saved. What would you like to do?',
  'Kaydetmeden çık': 'Quit without saving', 'Kaydet ve çık': 'Save and quit', 'Oyundan çıktınız. Bu sekmeyi kapatabilirsiniz.': 'You have quit the game. You can close this tab.',
  'Ana Menü': 'Main Menu', 'Oyun ilerliyor…': 'Processing days…', 'Hata: {0}': 'Error: {0}', 'Tümünü okundu say': 'Mark all read', 'Mesaj yok': 'No messages',
  'Oyuncu profili': 'Player profile', 'Teklifi kabul et': 'Accept offer', 'Reddet': 'Reject', 'Sözleşme görüş': 'Negotiate contract', 'Oyuncu satıldı.': 'Player sold.', 'Teklif reddedildi.': 'Offer rejected.',
  /* menüler */
  'Oyun': 'Game', 'Takımım': 'My Team', 'Lig': 'League', 'Transfer': 'Transfers', 'Dünya': 'World', 'Farklı Kaydet…': 'Save As…', 'Yükle…': 'Load…', 'Ayarlar…': 'Preferences…',
  'Editör': 'Editor', 'Çıkış': 'Quit', 'Kadro': 'Squad', 'Taktik': 'Tactics', 'Fikstür': 'Fixtures', 'Kulüp Bilgisi': 'Club Info', 'Finans': 'Finances', 'Menajer Profili': 'Manager Profile',
  'Puan Durumu': 'Table', 'Sonuçlar ve Fikstür': 'Results & Fixtures', 'İstatistikler': 'Statistics', 'Diğer Ligler': 'Other Leagues', 'Oyuncu Ara': 'Player Search', 'Teklifler': 'Offers',
  'Transfer Listem': 'My Transfer List', 'Son Transferler': 'Latest Transfers', 'Ülkeler ve Ligler': 'Nations & Leagues', 'Kulüp Ara': 'Club Search', 'Kulüp': 'Club', 'Sonuçlar': 'Results',
  /* kadro */
  'Hepsi': 'All', 'Yönetim': 'Board', 'Maç': 'Match', 'Sakatlık': 'Injury', 'Genel': 'General', 'Özellikler': 'Attributes', 'Kondisyon': 'Condition', 'İstatistik': 'Stats', 'Sözleşme': 'Contract',
  'İ11': 'XI', 'YDK': 'SUB', 'Ad': 'Name', 'Sakat': 'Injured', 'Cezalı': 'Suspended', 'Transfer listesinde': 'Transfer listed', 'Mevki': 'Position', 'Yaş': 'Age', 'Uyruk': 'Nationality',
  'Yetenek': 'Ability', 'Kond': 'Cond', 'Değer': 'Value', 'Moral': 'Morale', '{0} gün': '{0} days', 'Ceza': 'Ban', '{0} maç': '{0} matches', 'Dayanıklılık': 'Stamina',
  'Gol': 'Gls', 'Asist': 'Ast', 'Ort': 'Av R', 'MA': 'PoM', 'Maçın adamı': 'Player of the Match', 'Sarı': 'Yel', 'Kırmızı': 'Red', 'Maaş': 'Wage', '/hf': '/wk', 'Sözleşme bitişi': 'Contract expires', 'Durum': 'Status',
  '{0} oyuncu · ortalama yaş {1} · maaşlar {2}/hafta': '{0} players · average age {1} · wages {2}/week', 'Görünüm': 'View',
  'Başlığa tıklayarak sıralayın, oyuncuya tıklayarak profilini açın.': 'Click a header to sort, click a player to open his profile.',
  /* oyuncu */
  'Oyuncu bulunamadı': 'Player not found', 'Emekli': 'Retired', 'Serbest oyuncu': 'Free agent', 'Transfer listesinden çıkar': 'Remove from transfer list', 'Transfer listesine koy': 'Add to transfer list',
  'Sözleşme yenile': 'Renew contract', 'Taktikte göster': 'Show in tactics', 'Serbest bırak': 'Release', 'Sözleşme görüş (bonservis {0} kabul edildi)': 'Negotiate contract (fee {0} accepted)',
  'Teklifiniz ({0}) değerlendiriliyor…': 'Your offer ({0}) is being considered…', 'Transfer teklifi yap': 'Make transfer offer', 'Sözleşme teklif et': 'Offer contract', 'Kişisel bilgiler': 'Personal details',
  'Boy': 'Height', 'Ayak': 'Foot', 'Sol': 'Left', 'İki ayak': 'Either', 'Sağ': 'Right', 'Sözleşme ve değer': 'Contract & value', 'Potansiyel': 'Potential', 'Bu sezon': 'This season',
  '{0} maç, {1} gol, {2} asist': '{0} apps, {1} goals, {2} assists', 'ort.': 'avg.', 'Mevkiler': 'Positions', 'Transfer listesine kondu.': 'Added to transfer list.', 'Listeden çıkarıldı.': 'Removed from list.',
  '{0} serbest bırakılsın mı? Sözleşme tazminatı: {1}': 'Release {0}? Compensation: {1}', '{0} serbest bırakıldı.': '{0} has been released.', 'Teklif: {0}': 'Bid: {0}', 'Tahmini değer': 'Estimated value',
  'Transfer bütçeniz': 'Your transfer budget', 'Bonservis teklifi (€)': 'Transfer fee (€)', 'Transfer dönemi kapalı!': 'The transfer window is closed!', 'Teklif gönder': 'Submit bid',
  'Teklif gönderildi. Cevap birkaç gün içinde gelecek.': 'Bid submitted. You will get a reply within a few days.', 'Sözleşme: {0}': 'Contract: {0}', 'Oyuncunun beklentisi: yaklaşık {0}/hafta': 'Player expects about {0}/week',
  'Maaş bütçesi': 'Wage budget', 'Haftalık maaş (€)': 'Weekly wage (€)', 'Süre': 'Length', '{0} yıl': '{0} years', 'Teklif et': 'Offer',
  'Kaleci': 'Goalkeeping', 'Teknik': 'Technical', 'Zihinsel': 'Mental', 'Fiziksel': 'Physical',
  /* taktik */
  'özel': 'custom', 'Kaptan': 'Captain', 'Mvk': 'Pos', 'Oyuncu': 'Player', 'Mevki uygunluğu': 'Position suitability', 'Uyg': 'Fit', 'Yedekler': 'Substitutes', 'Kadro dışı': 'Reserves',
  'Talimat vermek için sahada ya da listede bir ilk 11 oyuncusu seçin.': 'Select a starting player on the pitch or in the list to give instructions.', 'Koşu': 'Run', 'Oku sil': 'Clear arrow', 'Otomatik': 'Automatic',
  'Kadro seçimi': 'Team selection', 'İki oyuncuya sırayla tıklayarak yer değiştirin': 'Click two players in turn to swap them', 'Otomatik seç': 'Auto pick', 'Seçimi kaldır': 'Deselect', 'Diziliş': 'Formation',
  'Oyuncudan sürükleyerek koşu yönü çizin': 'Drag from a player to draw a run', 'Ok çiz': 'Draw arrows', 'Konumları ve okları sıfırla': 'Reset positions and arrows', 'Takım talimatları': 'Team instructions',
  'Oyun anlayışı': 'Mentality', 'Pres': 'Pressing', 'Pas': 'Passing', 'Tempo': 'Tempo', 'Genişlik': 'Width', 'Ofsayt taktiği': 'Offside trap', 'Kontra atak': 'Counter attack',
  'Oyuncu talimatları': 'Player instructions', 'Duran toplar': 'Set pieces', 'Kayıtlı taktikler': 'Saved tactics', 'Henüz kayıtlı taktik yok.': 'No saved tactics yet.', 'Bu taktiği kaydet…': 'Save this tactic…',
  'Ok modu açık: oyuncudan istediğiniz yöne sürükleyin.': 'Arrow mode on: drag from a player in the direction you want.', 'Ok modu kapalı: oyuncuları sürükleyerek yerlerini değiştirebilirsiniz.': 'Arrow mode off: drag players to move them.',
  'Taktiği kaydet': 'Save tactic', 'Taktik yüklendi: {0}': 'Tactic loaded: {0}', 'Penaltı': 'Penalties', 'Serbest vuruş': 'Free kicks', 'Korner': 'Corners',
  'Şut': 'Shooting', 'Top sürme': 'Dribbling', 'Müdahale': 'Tackling', 'Markaj': 'Marking',
  '— seç —': '— choose —', 'Yok': 'None', 'İleri koşu': 'Forward run', 'Çapraz içeri': 'Cut inside', 'Kanada aç': 'Go wide', 'Geride kal': 'Hold back',
  'Çok Defansif': 'Very Defensive', 'Defansif': 'Defensive', 'Dengeli': 'Balanced', 'Hücum': 'Attacking', 'Çok Hücum': 'All-out Attack', 'Yüksek': 'High',
  'Kısa': 'Short', 'Karışık': 'Mixed', 'Uzun': 'Long', 'Yavaş': 'Slow', 'Hızlı': 'Fast', 'Çok hızlı': 'Very fast', 'Dar': 'Narrow', 'Geniş': 'Wide',
  'Az şut': 'Shoot less', 'Sık şut': 'Shoot more', 'Temkinli': 'Easy', 'Sert': 'Hard', 'Az': 'Less', 'Sık': 'More', 'Alan': 'Zonal', 'Sıkı adam': 'Tight man-marking',
  'Orta saha': 'Midfield', 'Savunma': 'Defence',
  /* fikstür / lig */
  '{0}G {1}B {2}M': '{0}W {1}D {2}L', 'Tarih': 'Date', 'Hf': 'Rd', 'Yer': 'Venue', 'İç': 'H', 'Dış': 'A', 'Rakip': 'Opponent', 'Sonuç': 'Result', 'Goller': 'Goals',
  '{0}. seviye': 'tier {0}', '{0} takım': '{0} teams', 'Başka ülke…': 'Other nations…', 'Şampiyon': 'Champions', 'Yükselme': 'Promotion', 'Düşme': 'Relegation', 'Takım': 'Team',
  'O': 'P', 'G': 'W', 'B': 'D', 'M': 'L', 'A': 'F', 'Y': 'A', 'Av': 'GD', 'P': 'Pts', 'Form': 'Form', '{0}. hafta': 'Round {0}', 'Henüz veri yok': 'No data yet', 'Gol krallığı': 'Top scorers',
  'Ortalama puan (en az 5 maç)': 'Average rating (min. 5 apps)', 'Sarı kart': 'Yellow cards', '{0} lig · {1} ülke · {2} kulüp': '{0} leagues · {1} nations · {2} clubs',
  'Kulüp adı (en az 2 harf)': 'Club name (min. 2 letters)', 'Ara': 'Search', 'Ülke': 'Nation', 'İtibar': 'Reputation',
  /* transfer */
  'Transferler': 'Transfers', 'Bütçe': 'Budget', 'Transfer dönemi açık': 'Transfer window open', 'Transfer dönemi kapalı': 'Transfer window closed', 'İsim': 'Name', 'Tüm mevkiler': 'All positions',
  'Maks. değer': 'Max. value', 'Sınırsız': 'Any', 'Tüm uyruklar': 'All nationalities', 'Tüm ligler': 'All leagues', 'Transfer listesi': 'Transfer listed', 'İlk 300 sonuç': 'First 300 results', '{0} sonuç': '{0} results',
  'Bekliyor': 'Pending', 'Kabul edildi': 'Accepted', 'Reddedildi': 'Rejected', 'Tamamlandı': 'Completed', 'Düştü': 'Expired', 'Yön': 'Type', 'Alış': 'Buy', 'Satış': 'Sale', 'Karşı taraf': 'Other club',
  'Bonservis': 'Fee', 'beklenti': 'asking', 'Kabul': 'Accept', 'Red': 'Reject', 'Nereden': 'From', 'Nereye': 'To', 'Bedelsiz': 'Free',
  /* kulüp / finans / menajer */
  'Kulüp bilgisi': 'Club information', 'Lig sırası': 'League position', '{0} puan': '{0} pts', 'Stadyum': 'Stadium', 'kişilik': 'seats', 'Kadro değeri': 'Squad value', 'En iyi oyuncular': 'Best players',
  'Genel durum': 'Overview', 'Mevcut maaşlar': 'Current wages', 'Sezon geliri': 'Season income', 'Sezon gideri': 'Season expenditure', 'Bütçe ayarı': 'Budget adjustment',
  'Transfer bütçesinin bir kısmını maaş bütçesine (ya da tersine) aktarabilirsiniz. €1M transfer parası ≈ haftalık €10K maaş.': 'You can move part of the transfer budget to the wage budget (or back). €1M transfer money ≈ €10K weekly wages.',
  '€1M transfer → maaş': '€1M transfer → wages', 'Maaş → €1M transfer': 'Wages → €1M transfer', 'En yüksek maaşlar': 'Highest earners', 'Yıllık': 'Yearly',
  'Transfer bütçeniz yetersiz.': 'Your transfer budget is not sufficient.', 'Maaş bütçesi mevcut maaşların altına inemez.': 'The wage budget cannot go below current wages.',
  'Teknik direktör · {0}': 'Manager · {0}', 'Menajer': 'Manager', 'Yönetim hedefi': 'Board expectation', '{0}. sıra civarı': 'around {0}th place', 'Kariyer geçmişi': 'Career history', 'Sezon': 'Season', 'Sıra': 'Pos', 'İlk sezonunuz': 'Your first season',
  /* ayarlar */
  'Dil': 'Language', 'Yazı boyutu': 'Text size', 'Küçük': 'Small', 'Büyük': 'Large', 'Çok büyük': 'Extra large', 'Kapalı': 'Off', 'Her gün': 'Every day', 'Haftada bir': 'Weekly', 'Ayda bir': 'Monthly',
  'Varsayılan maç hızı': 'Default match speed', 'Büyük anlatım satırı göster': 'Show large commentary line', 'Ses': 'Sound', 'Sesler açık': 'Sound on', 'Efektler (düdük, tıklama)': 'Effects (whistle, clicks)',
  'Seyirci': 'Crowd', 'Dene': 'Test', 'Müzik': 'Music', 'Menülerde müzik çal': 'Play music in menus', 'Müzik sesi': 'Music volume',
  'Henüz müzik eklenmedi. Bilgisayarınızdan / telefonunuzdan MP3, M4A gibi ses dosyaları ekleyebilirsiniz.': 'No music added yet. You can add audio files such as MP3 or M4A from your computer or phone.',
  'Müzik dosyası ekle': 'Add music file', 'Çal / sonraki': 'Play / next', 'Ayarlar': 'Preferences', 'Ayarlar bu cihazda saklanır ve tüm kariyerlerde geçerlidir.': 'Preferences are stored on this device and apply to all careers.',
  /* maç */
  'Güç karşılaştırması': 'Strength comparison', 'Taktik / Kadro': 'Tactics / Squad', 'Maça başla': 'Start match', 'Hızlı sonuç (izlemeden)': 'Instant result (no watching)', 'Duraklat': 'Pause',
  'Taktik / Değişiklik': 'Tactics / Subs', 'Sona atla': 'Skip to end', 'Bu hafta ligde başka maç yok.': 'No other league matches this round.', 'GOL: {0} {1} - {2} {3} ({4})': 'GOAL: {0} {1} - {2} {3} ({4})',
  'Galibiyet!': 'Victory!', 'Mağlubiyet': 'Defeat', 'Beraberlik': 'Draw', 'İkinci yarıya başla': 'Start second half', 'Devam et': 'Resume', 'Taktik ve değişiklik ({0}/5)': 'Tactics and substitutions ({0}/5)',
  'Oyuncu değişikliği': 'Substitution', 'Çıkan': 'Off', 'Giren': 'On', 'Uygula': 'Apply', 'Anlatım': 'Commentary', 'Kadrolar': 'Line-ups', 'Diğer maçlar': 'Other matches',
  'En fazla 5 değişiklik yapılabilir.': 'A maximum of 5 substitutions is allowed.', 'Bu oyuncu oyunda değil.': 'This player is not on the pitch.', 'Bu oyuncu yedeklerde değil.': 'This player is not on the bench.',
  /* giriş */
  'Futbol Menajerliği': 'Football Management', '{0} lig · {1} kulüp · {2} oyuncu': '{0} leagues · {1} clubs · {2} players', 'Yeni Oyun': 'New Game', 'Dosyadan Yükle': 'Load from File',
  "Veri: Transfermarkt kaynaklı açık veri seti (2025/26 kadroları). Oyuncu yetenek puanları tahminidir; Editör'den değiştirebilirsiniz.": 'Data: open dataset derived from Transfermarkt (2025/26 squads). Player ability ratings are estimates; you can change them in the Editor.',
  'Kayıtlı oyunlar': 'Saved games', 'Veritabanı hazırlanıyor…': 'Preparing database…', 'Menajer adı': 'Manager name', 'Seç': 'Select', 'Dünya oluşturuluyor…': 'Creating the world…',
  /* haberler (motor.js) */
  'Yönetimden hoş geldiniz': 'Welcome from the board',
  '{0}, {1} teknik direktörlüğüne hoş geldiniz.\n\nYönetim kurulu bu sezon sizden {2} bekliyor. Transfer bütçeniz {3}, haftalık maaş bütçeniz {4}.\n\n{5} ({6}) {7} tarihinde başlıyor.': 'Welcome, {0}, to your new job as manager of {1}.\n\nThis season the board expects {2}. Your transfer budget is {3} and your weekly wage budget is {4}.\n\n{5} ({6}) starts on {7}.',
  'şampiyonluk': 'you to win the title', 'şampiyonluk yarışında olmanızı': 'you to challenge for the title', 'üst sıralarda bitirmenizi': 'a top-half finish', 'ligin ortalarında rahat bir sezon': 'a comfortable mid-table season', 'ligde kalmanızı': 'you to avoid relegation',
  'Transfer dönemi açık': 'Transfer window open', "Yaz transfer dönemi 1 Eylül'e kadar açık. Oyuncu aramak için Transferler ekranını kullanın.": 'The summer transfer window is open until 1 September. Use the Transfers screen to search for players.',
  'Transfer dönemi kapandı': 'Transfer window closed', "Yaz transfer dönemi sona erdi. Ara transfer dönemi 1 Ocak'ta açılacak.": 'The summer transfer window has closed. The winter window opens on 1 January.',
  'Ara transfer dönemi açıldı': 'Winter transfer window open', "Ara transfer dönemi 1 Şubat'a kadar açık.": 'The winter transfer window is open until 1 February.',
  'Ara transfer dönemi kapandı': 'Winter transfer window closed', 'Transfer dönemi kapandı. Yeni transferler yaz döneminde yapılabilir.': 'The transfer window has closed. New signings can be made in the summer.',
  '{0} sakatlandı': '{0} injured', '{0} maçta sakatlandı ve yaklaşık {1} gün forma giyemeyecek.': '{0} was injured in the match and will be out for about {1} days.',
  '{0} teklifinizi kabul etti': '{0} accept your bid', '{0}, {1} için yaptığınız {2} teklifi kabul etti. Oyuncuyla sözleşme görüşmesi yapmak için oyuncu profilini açın.': '{0} have accepted your {2} bid for {1}. Open the player profile to negotiate his contract.',
  '{0} teklifinizi reddetti': '{0} reject your bid', '{0}, {1} için yaptığınız {2} teklifi yetersiz buldu. Kulübün beklentisi yaklaşık {3}.': '{0} found your {2} bid for {1} insufficient. They want around {3}.',
  '{0} artık {1} oyuncusu!': '{0} joins {1}!', '{0}, {1} bonservisle {2} yıllık sözleşme imzaladı. Haftalık maaşı {3}.': '{0} has signed a {2}-year contract for a fee of {1}. Weekly wage: {3}.',
  '{0}, serbest oyuncu olarak {1} yıllık sözleşme imzaladı. Haftalık maaşı {2}.': '{0} has signed a {1}-year contract on a free transfer. Weekly wage: {2}.',
  '{0} satıldı': '{0} sold', '{0}, {1} karşılığında {2} kulübüne transfer oldu.': '{0} has joined {2} for {1}.',
  '{1} için teklif: {0}': 'Bid for {1}: {0}', '{0}, {1} için {2} teklif etti. Teklifi Transferler > Teklifler ekranından kabul veya reddedebilirsiniz.': '{0} have bid {2} for {1}. You can accept or reject it in Transfers > Offers.',
  'Transfer: {0} → {1}': 'Transfer: {0} → {1}', '{0}, {1} kulübünden {2} karşılığında {3} kulübüne transfer oldu.': '{0} has moved from {1} to {3} for {2}.',
  'Sezon değerlendirmesi': 'Season review', '{0} sezonunu {1} liginde {2}. sırada tamamladınız (hedef: {3}. sıra civarı).\n\n{4}': 'You finished the {0} season in position {2} in {1} (target: around {3}).\n\n{4}',
  'Şampiyonluk! Yönetim ve taraftarlar size hayran.': 'Champions! The board and the fans adore you.', 'Yönetim sezondan memnun. Görevinize devam ediyorsunuz.': 'The board are pleased with the season. Your job is safe.',
  'Yönetim beklentilerin biraz altında kalındığını düşünüyor ama size güveniyor.': 'The board feel the team fell slightly short, but they still trust you.', 'Yönetim sezondan hiç memnun değil. Gelecek sezon sonuç almanız gerekiyor.': 'The board are very unhappy with the season. You need results next season.',
  'Küme düştünüz': 'Relegated', '{0} gelecek sezon {1} liginde mücadele edecek.': '{0} will play in {1} next season.', 'Şampiyonluk ve yükselme!': 'Promotion!', '{0} gelecek sezon {1} liginde oynayacak!': '{0} will play in {1} next season!',
  '{0} futbolu bıraktı': '{0} retires', '{0} {1} yaşında futbolu bıraktığını açıkladı.': '{0} has announced his retirement at the age of {1}.',
  '{0} kulüpten ayrıldı': '{0} leaves the club', 'Sözleşmesi sona eren {0} kulüpten ayrıldı.': '{0} has left the club after his contract expired.',
  '{0} sezonu': '{0} season', 'Yeni sezon için hazırlıklar başladı. Yönetim bu sezon {0} bekliyor. Transfer bütçesi: {1}.': 'Preparations for the new season have begun. This season the board expects {0}. Transfer budget: {1}.',
  'Altyapıdan yeni yetenek: {0}': 'Youth prospect: {0}', '{0} {1} (17) altyapıdan A takıma yükseldi.': '{0} {1} (17) has been promoted from the youth team.',
  'Transfer dönemi kapalı.': 'The transfer window is closed.', 'Bu oyuncu için zaten bekleyen bir teklifiniz var.': 'You already have a pending bid for this player.',
  'Maaş bütçesini aşıyorsunuz (haftalık bütçe {0}, mevcut {1}).': 'This exceeds your wage budget (weekly budget {0}, current {1}).', '{0} bu teklifi düşük buldu. Haftalık yaklaşık {1} istiyor.': '{0} finds the offer too low. He wants about {1} per week.',
  '{0} kulübünüzün seviyesinde oynamak istemiyor.': '{0} does not want to play at your club\'s level.', '{0} yeni sözleşmeyi imzaladı.': '{0} has signed the new contract.', '{0} kulübünüze katıldı!': '{0} has joined your club!',
  /* maç haberi (ui.js) */
  'Galibiyet! {0} {1}. hafta.\n\nGoller: {2}\nMaçın adamı: {3}': 'Victory! {0}, round {1}.\n\nGoals: {2}\nPlayer of the match: {3}', 'Mağlubiyet. {0} {1}. hafta.\n\nGoller: {2}\nMaçın adamı: {3}': 'Defeat. {0}, round {1}.\n\nGoals: {2}\nPlayer of the match: {3}',
  'Beraberlik. {0} {1}. hafta.\n\nGoller: {2}\nMaçın adamı: {3}': 'Draw. {0}, round {1}.\n\nGoals: {2}\nPlayer of the match: {3}',
  /* mevki tam adları (CM.POS_TAM, haber argümanı) */
  'Topla oynama': 'Possession', 'İsabetli şut': 'On target', 'Faul': 'Fouls', 'Ofsayt': 'Offsides', 'Kart': 'Cards', 'oto kayıt': 'autosave'
});
/* POS_TAM Türkçe adlarını İngilizceye eşle (altyapı haberleri için) */
(function () { const CM = window.CM; if (!CM.POS_TAM) return; const tamEn = { GK: 'Goalkeeper', DC: 'Centre Back', DR: 'Right Back', DL: 'Left Back', WBR: 'Right Wing Back', WBL: 'Left Wing Back', DM: 'Defensive Midfielder', MC: 'Central Midfielder', MR: 'Right Midfielder', ML: 'Left Midfielder', AMC: 'Attacking Midfielder', AMR: 'Right Winger', AML: 'Left Winger', ST: 'Striker' }; for (const k in CM.POS_TAM) if (!CM.EN[CM.POS_TAM[k]]) CM.EN[CM.POS_TAM[k]] = tamEn[k]; })();
Object.assign(window.CM.EN, {
  'Sesli spiker': 'Voice commentary', 'Spiker': 'Commentator', 'Maç anlatımını sesli oku': 'Read match commentary aloud', 'Yalnızca önemli anları oku (gol, şut, kart)': 'Only key moments (goals, shots, cards)',
  'Spiker sesi': 'Commentator voice', 'Bu dilde ses bulunamadı': 'No voice found for this language', 'Konuşma hızı': 'Speech rate', 'Spiker ses düzeyi': 'Commentator volume',
  "Sesler cihazınızın konuşma motorundan gelir. Windows'ta Edge tarayıcısı, iPhone'da Safari en doğal sesleri sunar.": 'Voices come from your device\'s speech engine. Edge on Windows and Safari on iPhone offer the most natural voices.',
  'Bu tarayıcı sesli okumayı desteklemiyor.': 'This browser does not support speech.'
});
/* pazarlık */
Object.assign(window.CM.EN, {
  'Transfer görüşmesi: {0}': 'Transfer negotiation: {0}', 'Satış görüşmesi: {0}': 'Sale negotiation: {0}', 'Sözleşme görüşmesi: {0}': 'Contract negotiation: {0}',
  'Kulübün sabrı': 'Club patience', 'Alıcının sabrı': 'Buyer patience', 'Oyuncunun sabrı': 'Player patience', 'Bonservis (€)': 'Transfer fee (€)', 'Sonraki satıştan pay': 'Sell-on clause',
  'Satıcı kulübe oyuncunun ileride satışından pay vermek bonservisi düşürür.': 'Offering the selling club a share of a future sale lowers the fee.',
  'Görüşmeden çekil': 'Withdraw', 'Karşı teklif': 'Counter offer', 'Karşı teklifi kabul et': 'Accept counter offer', 'Görüşmeye devam et': 'Continue negotiation', 'Pazarlık et': 'Negotiate',
  'Görüşülüyor': 'Negotiating', 'Pazarlık': 'Negotiate', 'Görüş': 'Negotiate', 'Masadaki teklif': 'Current bid', 'İstediğiniz bonservis (€)': 'Your asking price (€)', 'Değeri': 'Value',
  'Kabul et ({0})': 'Accept ({0})', 'Karşı teklif gönder': 'Send counter offer', 'İmza parası (€)': 'Signing-on fee (€)', 'Takımdaki rolü': 'Squad status', 'Talebini kabul et': 'Accept demands', 'Mevcut maaş': 'Current wage',
  '★ oyuncunun beklediği rol. Daha önemli bir rol vaat etmek maaş talebini düşürür; imza parası (transfer bütçesinden) da haftalık talebi azaltır.': '★ the status the player expects. Promising a bigger role lowers his wage demand; a signing-on fee (from the transfer budget) also reduces the weekly demand.',
  'Kilit oyuncu': 'Key player', 'İlk 11 oyuncusu': 'First team regular', 'Rotasyon oyuncusu': 'Squad rotation', 'Yedek': 'Backup', 'Geleceğin yıldızı': 'Hot prospect',
  '{0} ile {1} için görüşmeler başladı.': 'Talks with {0} about {1} have begun.', 'Görüşmelerden çekildiniz.': 'You withdrew from the talks.',
  '{0} kulübü {1} tarihine kadar bu oyuncu için görüşmek istemiyor.': '{0} will not discuss this player until {1}.', '{0}, {1} tarihine kadar sizinle görüşmek istemiyor.': '{0} does not want to talk to you until {1}.',
  'Oyuncu artık bu kulüpte değil.': 'The player is no longer at this club.', 'Yeni teklif öncekinden düşük olamaz.': 'A new bid cannot be lower than the previous one.', 'Teklif artık geçerli değil.': 'The offer is no longer valid.',
  '{0} bonservis + sonraki satıştan %{1} pay teklif ettiniz.': 'You offered {0} plus a {1}% sell-on clause.', '{0} bonservis teklif ettiniz.': 'You offered a fee of {0}.',
  '{0}: Teklifinizi kabul ediyoruz. Artık oyuncuyla sözleşme görüşebilirsiniz.': '{0}: We accept your offer. You may now discuss terms with the player.',
  '{0}: Bu teklif ciddi değil.': '{0}: That is not a serious offer.', '{0}: Oyuncumuzun değerini bilmiyorsunuz galiba.': '{0}: You clearly do not know what our player is worth.', '{0}: Böyle bir rakamı konuşmayız bile.': '{0}: We will not even discuss a figure like that.',
  '{0}: {1} altına satmayız.': '{0}: We will not sell for less than {1}.', '{0}: Bizim beklentimiz {1}.': '{0}: We are looking for {1}.', '{0}: Yaklaştınız ama {1} istiyoruz.': '{0}: You are getting closer, but we want {1}.',
  '{0}: Görüşmeleri sonlandırıyoruz. Bir süre bu oyuncu için teklif kabul etmeyeceğiz.': '{0}: We are ending the talks. We will not accept offers for this player for a while.',
  '{0}: {1} için {2} teklif ediyoruz.': '{0}: We offer {2} for {1}.', '{0} istediniz.': 'You asked for {0}.', '{0}: Anlaştık! {1} ödüyoruz.': '{0}: Deal! We will pay {1}.',
  '{0}: Bu rakam gerçekçi değil.': '{0}: That figure is not realistic.', '{0}: O parayı kimse ödemez.': '{0}: Nobody would pay that.',
  '{0}: Teklifimizi {1} olarak yükseltiyoruz.': '{0}: We raise our offer to {1}.', '{0}: Son olarak {1} verebiliriz.': '{0}: Our final offer is {1}.', '{0}: {1}. Daha fazlası zor.': '{0}: {1}. We can hardly go higher.',
  '{0}: Teklifimizi geri çekiyoruz.': '{0}: We withdraw our offer.',
  '{0} (menajeri): Müvekkilim {1} rolünde, yaklaşık {2}/hafta ve {3} yıllık bir sözleşme bekliyor.': '{0} (agent): My client expects to be a {1}, around {2}/week and a {3}-year contract.',
  '{0}/hafta, {1} yıl, imza parası {2}, rol: {3}.': '{0}/week, {1} years, signing-on fee {2}, status: {3}.',
  '{0}: Yedek kalmak için gelmem. Bana takımda gerçek bir rol verin.': '{0}: I will not come to sit on the bench. Give me a real role in the team.', '{0}: Bu rolü kabul edemem, ben oynamak istiyorum.': '{0}: I cannot accept that status, I want to play.',
  '{0}: Anlaştık! İmzayı atıyorum.': '{0}: Deal! I will sign.', '{0}: Harika, sözleşmeyi imzalıyorum.': '{0}: Great, I am signing the contract.', '{0}: Tamamdır, el sıkışalım.': '{0}: Done, let\'s shake hands.',
  '{0} (menajeri): Bu teklif müvekkilime hakaret.': '{0} (agent): This offer is an insult to my client.', '{0} (menajeri): Bu rakamla masaya bile oturmayız.': '{0} (agent): We will not even sit down at that figure.',
  '{0}: Haftalık {1} ve {2} yıllık sözleşme istiyorum.': '{0}: I want {1} a week and a {2}-year contract.', '{0} (menajeri): {1}/hafta, {2} yıl olursa imzalarız.': '{0} (agent): {1}/week for {2} years and we sign.', '{0}: Yaklaştık. {1} ve {2} yıl.': '{0}: We are close. {1} and {2} years.',
  '{0}: Anlaşamadık. Görüşmeleri bitiriyorum.': '{0}: We could not agree. I am ending the talks.',
  '{0} ile anlaşma sağlanamadı': 'No agreement with {0}', '{0} ile sözleşme görüşmeleri sonuçsuz kaldı. Oyuncu bir süre sizinle görüşmek istemiyor.': 'Contract talks with {0} have broken down. The player does not want to talk to you for a while.',
  'Sonraki satış payı ödendi': 'Sell-on fee paid', '{0} satışından {1} kulübüne %{2} pay olarak {3} ödendi.': '{3} ({2}% sell-on) was paid to {1} from the sale of {0}.'
});
/* oyuncu sayfası, ülke, pazarlık ekranları */
Object.assign(window.CM.EN, {
  'Ana sayfa (Gelen Kutusu)': 'Home (Inbox)', '{0} oyuncuları': '{0} players', 'Özgeçmiş': 'History', 'Eylemler': 'Actions', 'Özet': 'Overview', 'Doğal': 'Natural', 'Yetkin': 'Accomplished', 'Vasat': 'Unconvincing', 'Zayıf': 'Awkward',
  'Haftalık maaş': 'Weekly wage', '{0} ay kaldı': '{0} months left', 'Belirlenmedi': 'Not set', 'Transfer durumu': 'Transfer status', 'Satılık değil': 'Not for sale', 'Ort. puan': 'Av. rating', 'Gol / maç': 'Goals / game', 'Kırmızı kart': 'Red cards',
  'Önceki sezonlar': 'Previous seasons', 'gerçek veri': 'real data', 'Tüm kariyer için Özgeçmiş sekmesine bakın.': 'See the History tab for the full career.', 'Kariyer maçı': 'Career apps', 'Kariyer golü': 'Career goals', 'Kariyer asisti': 'Career assists',
  'Kulüp sayısı': 'Clubs', 'Transfer sayısı': 'Transfers', 'Kulüp kariyeri': 'Club career', 'Toplam': 'Total', 'Transfer geçmişi': 'Transfer history', 'Bedel': 'Fee', 'Kiralık': 'Loan',
  'Geçmiş sezonlar Transfermarkt kaynaklı açık veriden (2010-2026), sonraki sezonlar oyunda oynadıklarınızdan gelir.': 'Past seasons come from open Transfermarkt-derived data (2010-2026); later seasons come from your game.',
  '{0} futbolcu · {1} yurt içinde, {2} yurt dışında': '{0} players · {1} at home, {2} abroad', 'Ligler': 'Leagues', 'Bu ülkenin ligi oyunda yok.': 'This nation has no league in the game.', 'Süzgeç': 'Filter',
  'En iyi 300 oyuncu yetenek sırasına göre listelenir.': 'The best 300 players are listed by ability.', 'Futbolcular': 'Players', 'Kulübüne git: {0}': 'Go to club: {0}',
  'Transfer görüşmesi': 'Transfer negotiation', 'Bonservis pazarlığı': 'Fee negotiation', 'Satış pazarlığı': 'Sale negotiation', 'Sözleşme yenileme': 'Contract renewal', 'Transfer · bonservis {0} kabul edildi': 'Transfer · fee {0} agreed',
  'Kulüpteki yeri': 'Importance', 'Kilit oyuncu (kadroda {0}.)': 'Key player ({0}. in squad)', 'İlk 11 oyuncusu (kadroda {0}.)': 'First team ({0}. in squad)', 'Yedek / rotasyon (kadroda {0}.)': 'Backup / rotation ({0}. in squad)',
  'Aynı mevkide': 'Same position', '{0} oyuncu': '{0} players', 'Kulübün mali durumu': 'Club finances', 'Borçlu – satmaya hevesli': 'In debt – keen to sell', 'Güçlü': 'Strong', 'Ligdeki rakibinize satmak istemezler': 'Reluctant to sell to a league rival',
  "Değerin %70'i": '70% of value', "Değerin %85'i": '85% of value', "Değerin %115'i": '115% of value', "Değerin %125'i": '125% of value', "Değerin %130'u": '130% of value', "Değerin %150'si": '150% of value',
  'Gözlemci tahmini': 'Scout estimate', 'Tüm transfer bütçesi': 'Whole transfer budget', 'Son teklifiniz +%5': 'Your last bid +5%', 'Kulübün karşı teklifi': "Club's counter offer",
  'Öne çıkan özellikler': 'Key attributes', 'Görüşme': 'Negotiation', 'Gözlemcinizin tahmini: kulüp yaklaşık {0} civarında bir rakama ikna olur.': 'Your scout estimates the club would accept around {0}.',
  'Teklifiniz': 'Your offer', 'Hızlı seç': 'Quick pick', 'Anlaşma özeti': 'Deal summary', 'Tahmini maaş talebi': 'Estimated wage demand', 'Değerine göre': 'Relative to value', 'Bütçede kalan': 'Budget left',
  'Tahmini toplam maliyet ({0} yıl maaşla)': 'Estimated total cost (with {0} years of wages)', 'Kulüp görüşmeleri kesti.': 'The club broke off talks.', 'Transfer tamamlandı.': 'Transfer completed.', 'Görüşme sona erdi.': 'Negotiation over.',
  'Beklediği rol': 'Expected status', 'Tercih ettiği süre': 'Preferred length', "Talebin %80'i": '80% of demand', "Talebin %90'ı": '90% of demand', 'Talebi': 'His demand', "Talebin %110'u": '110% of demand',
  'Mevcut maaşı': 'Current wage', 'Mevcut maaş +%10': 'Current wage +10%', 'Mevcut maaş +%25': 'Current wage +25%', 'Kalan maaş bütçesi': 'Remaining wage budget', 'Oyuncunun son talebi': "Player's last demand",
  'İmza parası yok': 'No signing-on fee', 'Orta': 'Medium', 'Cömert': 'Generous', 'Yıldız seviyesi': 'Star level',
  'Daha önemli bir rol vaat etmek maaş talebini düşürür; imza parası (transfer bütçesinden) da haftalık talebi azaltır. ★ oyuncunun beklediği rol.': 'Promising a bigger role lowers the wage demand; a signing-on fee (from the transfer budget) also reduces the weekly demand. ★ marks the status the player expects.',
  'Sözleşme teklifiniz': 'Your contract offer', 'Yıllık maaş': 'Yearly wage', 'Sözleşme boyunca maaş': 'Wages over the contract', 'Toplam maliyet': 'Total cost', 'Maaş bütçesi kullanımı': 'Wage budget usage', 'İmza parası': 'Signing-on fee',
  'Sözleşme imzalandı.': 'Contract signed.', 'Görüşmeler çöktü.': 'Talks have collapsed.', 'Kadronuzdaki yeri': 'Place in your squad', 'Kadroda {0}.': '{0}. in squad', 'Yerine oynayabilecek': 'Replacements', 'Alıcı kulüp': 'Buying club',
  'Teklif +%10': 'Bid +10%', 'Teklif +%20': 'Bid +20%', 'Teklif +%35': 'Bid +35%', 'Teklif +%50': 'Bid +50%', 'İstediğiniz': 'Your asking price', 'Sonraki satış payı': 'Sell-on share', 'Kasaya girecek': 'Net income', 'Maaştan tasarruf (yıllık)': 'Wage saving (yearly)',
  'Tutar': 'Amount', 'Transfer → maaş': 'Transfer → wages', 'Maaş → transfer': 'Wages → transfer', 'Tıklama sesi (yumuşak)': 'Click sound (soft)'
});
Object.assign(window.CM.EN, { 'Gerçek kulüp logolarını göster ({0} kulüp)': 'Show real club logos ({0} clubs)' });
/* bulut kayıt */
Object.assign(window.CM.EN, {
  '☁ Buluta Kaydet': '☁ Save to Cloud', '☁ Buluttan Yükle…': '☁ Load from Cloud…', 'Dosyaya Kaydet…': 'Save to File…', 'Buluttan Yükle': 'Load from Cloud',
  'Buluta yükleniyor…': 'Uploading to cloud…', 'Buluta kaydedildi: {0} ({1} MB)': 'Saved to cloud: {0} ({1} MB)', 'Bulut hatası: {0}': 'Cloud error: {0}',
  'Önce Ayarlar > Bulut kayıt bölümünü doldurun.': 'Fill in Settings > Cloud save first.', 'Kayıt dosyası indirildi ({0} MB). Diğer cihazda "Dosyadan Yükle" ile açabilirsiniz.': 'Save file downloaded ({0} MB). Open it on the other device with "Load from File".',
  'Bulut kayıtları alınıyor…': 'Fetching cloud saves…', 'Bulutta kayıt yok.': 'No saves in the cloud.', 'Buluttan indiriliyor…': 'Downloading from cloud…', 'Buluttan yüklendi: {0}': 'Loaded from cloud: {0}',
  'Bulut kayıt (GitHub)': 'Cloud save (GitHub)', 'Kayıtlarınız gizli GitHub deponuzda saklanır; PC ve iPhone aynı kayıtları görür. Bu bilgileri her cihazda bir kez girin. Erişim anahtarı yalnızca bu cihazda saklanır.': 'Your saves are kept in your private GitHub repository, so PC and iPhone see the same saves. Enter these details once on each device. The access token is stored only on this device.',
  'GitHub kullanıcı adı': 'GitHub username', 'Depo adı': 'Repository name', 'Erişim anahtarı': 'Access token', 'Kaydet (Ctrl+S) dediğimde buluta da yükle': 'Also upload to the cloud when I Save (Ctrl+S)',
  'Bilgileri kaydet': 'Save details', 'Bağlantıyı dene': 'Test connection', 'Ayarlı': 'Configured', 'Kaydedildi': 'Saved', 'Deneniyor…': 'Testing…', 'Bağlantı tamam (gizli depo).': 'Connected (private repository).',
  'Bağlandı ama depo GİZLİ değil! Kayıtlarınız herkese açık olur.': 'Connected, but the repository is NOT private! Your saves would be public.',
  'Bulut kayıt ayarlanmadı (Ayarlar > Bulut kayıt).': 'Cloud save is not set up (Settings > Cloud save).', 'Erişim anahtarı geçersiz ya da süresi dolmuş.': 'The access token is invalid or expired.',
  'Erişim anahtarının bu depoya yazma izni yok.': 'The access token cannot write to this repository.', 'Depo bulunamadı. Kullanıcı adını ve depo adını kontrol edin.': 'Repository not found. Check the username and repository name.', 'Kayıt bulutta bulunamadı.': 'Save not found in the cloud.'
});
/* maç ekranı, değişiklik, ana sayfa panosu */
Object.assign(window.CM.EN, {
  'Oyuncular': 'Players', 'Puan durumu': 'Table', 'Canlı puan durumu': 'Live table', 'Maç sonu': 'Full time', 'Sakat': 'Injured', 'Puan': 'Rating', 'As': 'Ast', 'Kart': 'Cards', 'Kondisyon': 'Condition',
  'Taktik ve oyuncu değişikliği': 'Tactics and substitutions', 'Maça dön': 'Back to match', 'Sahada': 'On the pitch', 'Yedekler': 'Substitutes', '{0} mevkisine uygunluk': 'suitability for {0}',
  'Şimdi yedeklerden girecek oyuncuya dokunun.': 'Now tap the substitute who comes on.', 'Önce sahadan çıkacak oyuncuya dokunun.': 'First tap the player to take off.', 'Değişiklik hakkınız bitti.': 'No substitutions left.',
  'Kalan değişiklik: {0}': 'Subs left: {0}', 'Yapılan değişiklikler': 'Substitutions made', 'Değişiklik yapıldı: {0} ↔ {1}': 'Substitution: {0} ↔ {1}', 'Yedek oyuncu yok.': 'No substitutes.', 'Bu mevkiye uygunluk': 'Suitability for this position',
  'Tümü': 'All', 'Maçlarım': 'My matches', 'Takımımın formdaki oyuncuları': 'My in-form players', 'Henüz maç oynanmadı.': 'No matches played yet.', 'maç': 'apps', 'gol': 'goals'
});
/* finans ve para okunuşu */
Object.assign(window.CM.EN, {
  'Kasadaki para (banka)': 'Cash in the bank', 'Kulüp borçta! Gelirler önce borcu kapatır.': 'The club is in debt! Income pays off the debt first.', 'Kulübün elindeki toplam nakit. Maaşlar her hafta buradan ödenir.': 'Total cash held by the club. Wages are paid from here every week.',
  'Oyuncu satın alırken ve imza parası öderken harcayabileceğiniz para. Oyuncu sattığınızda artar.': 'Money you can spend on transfer fees and signing-on fees. It grows when you sell players.',
  'Haftalık {0} kullanılıyor, {1} boşta. Yeni oyuncuların maaşı bu boşluktan karşılanır.': '{0} a week is used, {1} is free. New players\' wages come out of the free part.', 'Maaşlar bütçeyi {0} aşıyor! Yeni maaş teklifi yapamazsınız.': 'Wages exceed the budget by {0}! You cannot offer new contracts.',
  'Doluluk': 'Used', 'Gelir': 'Income', 'Gider': 'Expenses', 'Gelirler: maç günü bilet satışları, sezon sonu yayın ve sıralama ödülleri. Giderler: haftalık maaşlar.': 'Income: matchday ticket sales, end-of-season TV and prize money. Expenses: weekly wages.',
  'Bütçeler arasında para aktar': 'Move money between budgets', 'Transfer bütçesinden maaş bütçesine (ya da tersine) para aktarabilirsiniz.': 'You can move money from the transfer budget to the wage budget (or back).', 'Kur': 'Rate', 'transfer bütçesi': 'transfer budget', 'maaş bütçesi': 'wage budget',
  'Aktarılacak tutar': 'Amount to move', 'Haftalık para akışı (tahmini)': 'Weekly cash flow (estimate)', 'Maaş ödemesi': 'Wage bill', 'Yıllık maaş yükü': 'Yearly wage bill', 'Kasa kaç hafta maaş öder': 'Weeks of wages covered by cash', '{0} hafta': '{0} weeks',
  '{0} oyuncu, kişi başı ortalama {1}': '{0} players, average {1}', 'Haftalık': 'Weekly', 'Kalan sözleşme maliyeti': 'Remaining contract cost', 'Kadro payı': 'Share of wages',
  '{0} transfer bütçesinden maaş bütçesine aktarıldı.': '{0} moved from the transfer budget to the wage budget.', '{0} maaş bütçesinden transfer bütçesine aktarıldı.': '{0} moved from the wage budget to the transfer budget.'
});
/* altyapı, kadro kartları, yükleme ekranı */
Object.assign(window.CM.EN, {
  'İlk 11': 'Starting XI', 'Yedek': 'Sub', '{0} gün': '{0} days', 'Cezalı': 'Suspended', 'Satılık': 'Listed', 'Sözleşme bitiyor': 'Contract expiring', 'Altyapı': 'Academy', 'Bu sezon maç yok': 'No games this season',
  'Gelişim': 'Progress', 'Geleceğin yıldızı': 'Future star', 'Büyük potansiyel': 'Great potential', 'A takıma yükselt': 'Promote to first team', "U19'a al": 'Move to U19', 'Gönder': 'Release',
  'A Takım': 'First Team', 'İlk 11 gücü': 'XI strength', 'Kadro değeri': 'Squad value', 'Sakat / cezalı': 'Injured / suspended', 'Ortalama kondisyon': 'Average condition', 'Kartlar (mevkiye göre)': 'Cards (by position)', 'Tablo': 'Table',
  'Oyuncuya tıklayarak profilini açın.': 'Click a player to open his profile.', 'Kaleciler': 'Goalkeepers', 'Savunma': 'Defence', 'Orta saha': 'Midfield', 'Hücum': 'Attack', 'oyuncu': 'players',
  "U19: 17-18 yaşındaki gençler. 19 yaşına girdiklerinde sezon sonunda yeterince iyiyse A takıma yükselir, değilse ayrılır. İstediğiniz zaman A takıma alabilirsiniz.": 'U19: youngsters aged 17-18. When they turn 19 they are promoted at the end of the season if good enough, otherwise released. You can promote them any time.',
  "U16: altyapıya yeni katılan 15-16 yaşındaki gençler. 17 yaşında U19'a geçerler. Her ay biraz gelişirler; altyapı tesisi ne kadar iyiyse o kadar hızlı.": 'U16: new 15-16 year-old academy players. They move to U19 at 17. They improve a little every month, faster with better facilities.',
  "Bu takımda oyuncu yok. Yeni gençler her yıl 15 Mart'ta altyapıya katılır.": 'No players here. New youngsters join the academy every year on 15 March.',
  'Altyapı tesisi': 'Youth facilities', 'Seviye {0}/5': 'Level {0}/5', 'Sonraki genç alımı': 'Next youth intake', 'Yıllık alınan genç': 'Yearly intake', '{0}-{1} oyuncu': '{0}-{1} players', 'Altyapıdaki oyuncular': 'Academy players', 'Kasadaki para': 'Cash',
  'Tesisi geliştir: Seviye {0} ({1})': 'Upgrade facilities: level {0} ({1})', 'Geliştirme kasadaki paradan ödenir. Daha iyi tesis: her yıl daha çok ve daha yetenekli genç, daha hızlı gelişim, daha yüksek "geleceğin yıldızı" şansı.': 'Upgrades are paid from cash. Better facilities: more and better youngsters each year, faster development and a higher chance of a future star.',
  'Altyapınız en üst seviyede.': 'Your academy is at the top level.', 'Altyapıdan yetişip A takımda oynayanlar': 'Academy graduates in the first team', "Henüz yok. U19'dan oyuncu yükseltin.": 'None yet. Promote players from the U19s.',
  'Temel tesis: az sayıda ve sıradan yetenek çıkar.': 'Basic facilities: few, ordinary talents.', 'Yeterli tesis: zaman zaman iyi oyuncular çıkar.': 'Adequate facilities: the occasional good player.', 'İyi tesis: düzenli olarak A takıma oyuncu yetişir.': 'Good facilities: regularly produces first-team players.',
  'Çok iyi tesis: üst düzey yetenekler yetişir.': 'Excellent facilities: top talents come through.', 'Dünya klasında akademi: geleceğin yıldızları burada yetişir.': 'World-class academy: future stars are made here.',
  'Altyapı tesisi Seviye {0} oldu!': 'Youth facilities upgraded to level {0}!', '{0} A takıma yükseldi.': '{0} has been promoted to the first team.', 'Altyapıdan gönder': 'Release from academy', '{0} altyapıdan gönderilsin mi? Serbest oyuncu olur ve başka kulüpler alabilir.': 'Release {0} from the academy? He becomes a free agent.',
  '{0} altyapıdan ayrıldı.': '{0} has left the academy.', 'U19 takımına gönder': 'Send to U19', '{0} U19 takımına gönderildi.': '{0} has been sent to the U19s.', 'Altyapı zaten en üst seviyede.': 'The academy is already at the top level.', 'Kasada yeterli para yok.': 'Not enough cash.',
  '{0} A takıma yükseldi': '{0} promoted to the first team', 'Altyapıdan {0} A takım kadrosuna alındı. Haftalık maaşı: {1}.': '{0} has been promoted from the academy. Weekly wage: {1}.',
  'Altyapıya {0} yeni genç katıldı': '{0} new youngsters join the academy', 'Bu yılki altyapı seçmelerinde {0} genç oyuncu U16 takımına katıldı.\n\n{1}\n\nAltyapı ekranından gençleri inceleyebilirsiniz (Takımım > Kadro > U16).': '{0} youngsters joined the U16s in this year\'s academy trials.\n\n{1}\n\nSee them under Squad > U16.',
  'Gözlemciler {0} için "yılların yeteneği" diyor. Gelecekte dünya yıldızı olabilir!': 'Scouts call {0} "the talent of a generation". He could become a world star!', 'Gözlemciler en çok {0} adlı gençten umutlu: üst düzey bir oyuncu olabilir.': 'Scouts are most excited about {0}: he could become a top player.', 'Gözlemcilere göre en umut vadeden isim {0}.': 'Scouts say the most promising youngster is {0}.',
  'Altyapı: sezon sonu raporu': 'Academy: end of season report', "U16'dan U19'a geçenler: {0}\n\n19 yaşına girip A takıma yükselenler: {1}\n\nA takım için yeterli görülmeyip ayrılanlar: {2}": 'Moved from U16 to U19: {0}\n\nTurned 19 and promoted: {1}\n\nReleased as not good enough: {2}',
  'Sezon {0}': 'Season {0}', 'Sezon sonu: şampiyonlar, küme düşme, oyuncu gelişimi ve altyapı işleniyor…': 'End of season: champions, relegation, player development and academy…', 'Altyapı seçmeleri yapılıyor…': 'Academy trials under way…', 'Maçlar oynanıyor ({0} maç)…': 'Matches being played ({0})…',
  'Oyuncu gelişimi değerlendiriliyor…': 'Assessing player development…', 'Transfer piyasası takip ediliyor…': 'Following the transfer market…', 'Antrenman ve hazırlık…': 'Training and preparation…', 'Maç günü geldi!': 'Match day!', 'Yeni gelişmeler var.': 'New developments.',
  'İpucu: Oyuncu adlarına, kulüp adlarına ve ülkelere tıklayarak ilgili sayfalara gidebilirsiniz.': 'Tip: click player, club and country names to open their pages.', "İpucu: Altyapıya her yıl 15 Mart'ta yeni gençler katılır. Tesisi geliştirmek daha iyi yetenekler getirir.": 'Tip: new youngsters join the academy every 15 March. Better facilities bring better talent.',
  'İpucu: Maç sırasında "Taktik / Değişiklik" ile önce sahadaki, sonra yedekteki oyuncuya dokunarak değişiklik yapın.': 'Tip: during a match use "Tactics / Subs", tap the player on the pitch, then the substitute.', 'İpucu: Pazarlıkta gözlemcinin tahmini, kulübün kabul edeceği rakama yakındır.': 'Tip: the scout estimate is close to what the club will accept.',
  'İpucu: Oyuna Ctrl+S ile kaydedin; bulut kaydı açıksa telefonunuzdan devam edebilirsiniz.': 'Tip: save with Ctrl+S; with cloud saves on you can continue on your phone.', 'İpucu: Sözleşmesi biten oyuncular sezon sonunda bedelsiz ayrılır. Sözleşmeleri zamanında yenileyin.': 'Tip: players whose contracts expire leave for free. Renew in time.',
  'İpucu: Genç oyuncular maç oynadıkça daha hızlı gelişir.': 'Tip: young players develop faster when they play.', 'İpucu: Finans ekranından transfer bütçesini maaş bütçesine aktarabilirsiniz.': 'Tip: move transfer budget into the wage budget on the Finance screen.'
});
