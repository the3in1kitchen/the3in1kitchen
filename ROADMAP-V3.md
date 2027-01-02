# 3in1Kitchen — Yol Haritası V3
Onay: 1 Ocak 2027. Marka: **3 Malzeme, Sınırsız İlham.**

## Kabul edilen kararlar
- Arama ana sayfanın temelidir. Giriş zorunlu değildir; topluluk ikinci sırada yer alır.
- Varsayılan arama kesin üç malzeme; işlem suyu hariç. İsteğe bağlı "3 malzeme + kilerim" tuz, zeytinyağı ve katalogda tarifte gerçekten bulunuyorsa karabiberi mevcut sayar. Biber/kapya biber, tereyağı ve diğer baharatlar otomatik muaf değildir. Mevcut tarifler üç listelenmiş malzemeyi korur; gelecekte ek kiler miktarlarının ayrıca gösterilmesi gerekir.
- Başlangıç dil hedefi TR, EN, ES, PT. Eksik çeviri ekranda aktif dil olarak sunulmayacak.
- Ücretsiz ve güvenilir araçlar önce; ücretli abonelik veya API harcaması için ayrıca onay. Sahte kullanıcı, puan, mutfakta denendi rozeti veya video yok.
- **Bağlayıcı video kuralı (1 Ocak 2027):** Her tarifin videosu gerçekçi, hareketli AI video üretimiyle hazırlanır. Sabit görsel slaytları, pan/zoom, Ken Burns ve yalnızca şablon animasyonu nihai tarif videosu olarak kabul edilmez. Gerçekçi sahnelerde malzemeler, pişirme hareketleri ve sonuç tarife uygun olmalı; sentetik olduğu açıkça belirtilir.

## Sekiz faz
1. Güven: veri kullanımı, iletişim, görünür hesap öncesi bilgilendirme, gizlilik, cihaz verisi, destek. Hukuki dayanak, saklama süreleri, yurt dışı aktarım mekanizmaları ve sağlayıcı sözleşmeleri uzman teyidine tabidir; tam KVKK uyumu iddia edilmez.
2. Tasarım: mobil öncelik, tek ana arama, porsiyon/mutfak/filtre ergonomisi, tutarlı ikonlar, seçilmiş tarifler ve makaleler. Boş topluluk ikinci sırada.
3. İçerik: 203 mevcut tarif/40 makaleyi denetle, statik tarif şablonunu dinamik detayla uyumlu hale getir; miktar, porsiyon tahmini, alerjen, süre, pişirme/soğuk hazırlama ayrımı, dil, kaynak ve görsel. 500 tarif/250 makalenin ardından kaliteye bağlı 2.000/12.000 tarif hedefi.
4. Arama: eşanlamlılar, kategorizasyon, eksik rozet, kiler modu, ölçek ve sonuçsuz aramalar; kişisel veri içermeyen ölçüm ancak izin ve gizlilik kontrolü sonrası.
5. Görsel ve video: her tarife özgün/izinli görsel ve **tarife özel** öğretici video. 20–45 s 9:16 formatı pilot, malzemeler/miktarlar ve adımlar katalogla tutarlı. Yapay zekâ ile oluşturulan temsili görüntüler gerçek fiziksel deneme gibi sunulmaz. İçerik tekrarından kaçın; tüm platformların güncel yayın ve etik kurallarını kontrol et. YouTube Shorts, Instagram Reels; Pinterest video Pin ve Facebook Reels isteğe bağlı. Gerçekçi hareketli AI video üretimi zorunludur. FFmpeg yalnızca montaj, ses/altyazı ve teknik doğrulamaya yardımcı olabilir; sabit görüntü hareketlendirme video üretiminin yerine geçmez. Video sağlayıcısı, ticari kullanım hakları, kota ve maliyet onayı pilot üretim öncesinde doğrulanır. İçerik sahibi ilk pilotu inceler, sonra onaylı yayın kuyruğu. Yalnızca doğrulanmış yayın kimliği tarifle eşleştirilir. YouTube gizlilik etkin oynatıcı tıklama sonrası yüklenir, otomatik oynatma yok. Üçüncü taraf aktarımı için güncel veri metni ve izin değerlendirmesi yapılır. Doğrulanmamış bağlantı veya boş video kutusu gösterilmez.
6. Topluluk: doğrulanmış üyelik, gerçek soru/yanıt, moderasyon, fotoğraf depolama ve izinleri, özel tepkiler, takip, ben de denedim, rozet ve haftalık meydan okuma. Yayımlanabilir hale gelmeden boş özellik vaat edilmez.
7. Çok dilli yayın ve SEO: TR/EN/ES/PT içerik ve arama, kültürel uyarlama, canonical/hreflang, Search Console doğrulamaları.
8. Görünmez AI yardımcı şef: metin düzenleme ve fotoğraf etiket önerisi, model bütçesi, kullanıcı onayı; 8 USD bütçe hedefi ve sunucuda kota. Model çağrısının gerçek aktivasyonu ayrı test.

## V19 teslimi
- Dört yeni statik güven sayfası ve site/üye kayıt bağlantıları, sitemap; veri sorumlusu ve destek adresi sahibinin açık onayıyla.
- Gerçek site durumunu açıklayan veri kullanımı; pazarlama onayı olmayan bilgilendirme kutusu. Yasal danışmanlık veya tam uyumluluk garantisi değil.
- Mobil tasarım ve ana sayfa sırası: arama → editörün seçtiği tarifler → makaleler → topluluk. Porsiyon 1–20; kiler seçeneği varsayılan kapalı, kullanıcı seçimine bağlı. Yeni arama kartında eksik sayısı/kiler kaynağı.
- Eski topluluk UI yayına alınmadı. Yeni veri tabanı soru/yanıt moderasyon hazırlığı geçmiş çalışmada test edildi; bu sürüm frontend yazma özelliği açmaz.
- Dört dil, tarif görselleri, statik tarif şablonu toplu yenileme, SEO indeks doğrulama ve video üretimi/yayını sonraki test kapılarında.

## Video yayın süreci
İçerik reçetesi → senaryo/çekim listesi → gerçekçi hareketli AI video sahneleri → tarif tutarlılığı ve fiziksel süreklilik kontrolü → orijinal/lisanslı ses veya sessiz altyazı → FFmpeg kurgu ve teknik kalite kontrolü → insan onayı → platform yayın izni → yayın bağlantısı doğrulama → tarif sayfasında isteğe bağlı oynatıcı.
Bir video dört dağıtım kanalına uyarlanabilir fakat her yükleme servis kotası tüketebilir. Upload-Post resmi ücretsiz planı araştırma tarihinde 10 yükleme/ay; hesap bağlantısı ve kullanılabilir haklar ayrıca doğrulanır. 203 tarifin tümünü dört kanala ücretsiz sınırsız yüklemek bu kota ile mümkün değildir. Alternatif: YouTube/Meta yerel yayın araçları veya yetkili doğrudan API entegrasyonları; Pinterest ve Facebook ikinci dalga. Yapay zekâ üretimi, özellikle gerçekçi sentetik görüntüler, gerektiğinde platformun AI açıklama alanında belirtilir. 

## V20 teslimi (faz 2–4)
- 203 tarif ve 40 makalenin tamamının statik sayfaları güncellendi. Tarifin süre/porsiyon tahmini, alerjen etiketi kontrolü, dürüst fiziksel deneme açıklaması ve güven sayfaları dinamik içerikle uyumlu. 250 URL sitemap yapısal doğrulaması.
- Bilinen malzeme adları öncelikli, beyaz peynir ile genel peynir ayrı; yazım önerileri otomatik malzeme ikamesi değildir. Tanınmayan girdiye sahte eşleşme gösterilmez. Kuskus buğday kontrolüne ve bazı işlenmiş ürünler ihtiyatlı etiket kontrolüne dahil.
- Video arama dış bağlantısı kaldırıldı; onaylı gerçekçi video hazır olana kadar gerçek olmayan video kutusu yok.
- Yerel otomatik testler başarılı; bu çalıştırma ortamında Chromium ikilisi eksik olduğundan yerel gerçek tarayıcı testi tamamlanamadı, canlı web testi yayın sonrasında yapılır. 500/250 hedefi ve mutfak doğrulaması henüz açık.


## V21 içerik teslimi (faz 3)
- 53 yeni, birbirinden farklı üç malzemeli tarif: 256 tarif/60 makale. Yeni tarifler TR/EN, açık gram miktarları, 1–4 kişilik önerilen temel porsiyon ve üç adım. 20 yeni özgün Türkçe mutfak tekniği yazısı ilgili yeni tarife bağlıdır.
- Her tarif önerisinin fiziksel mutfak denemesi doğrulanmadığı gösterilir. Tavuk tariflerine FoodSafety.gov güvenli sıcaklık kaynağı eklendi. Bir yeni tarifte mascarpone için enerji verisi bilinemediği için tahmin gösterilmez.
- 323 sitemap URL'si. 71 otomatik kontrol geçti. 500/250 hedefi ilerliyor; üretim videosu veya profesyonel fiziksel test varmış gibi gösterilmez.

- Canlı V20 kontrolü: kesin üç malzemeli arama, tanınmayan girdiye boş sonuç/yazım önerisi ve statik tarif sayfası başarılı. V21 öneri sıralaması, daha uzak eşanlamlıların ilgisiz öneri göstermesini önleyecek şekilde daraltıldı.

## V22 — Moderasyonlu ilk sosyal özellik (faz 6)
- E-posta doğrulamalı üyelerin ayrı herkese açık mutfak takma adı, üç malzemeli soru ve metin yanıtı oluşturması. Kullanıcı onayı ön koşul; sunucu durumu pending, sadece yetkili moderatör yayımlayabilir. Kendi soru/yanıt/kimliğini kaldırma kontrolleri, içerik bildirim bağlantısı ve gizlilik açıklaması.
- Fotoğraf yükleme, herkese açık pişirdim gönderisi, oylama ve takip henüz etkin değil. Cihaz taslağı ayrı bir seçenek. Başlangıçta gerçek boş topluluk gösterilir.
- Hosted veritabanında rol simülasyonlu soru ve cevap kabul testleri geçti (soru testinin bu tekrarında yıkıcı DELETE atlandı, cevap testinde geri alınan silme testi geçti). İki hesap profilinin ve gerçek verilerin korunması; test sonunda kamu profili/soru/yanıt yok. Yetkili işletmeci moderatör var. Anonim kullanıcı bekleyen içeriği göremez.
- 78 otomatik kontrol; üye kayıt/giriş akışının özel profil ve konumdan bağımsız topluluk kimliği ile uyumu mock SDK testinde doğrulandı. Gerçek kullanıcının ilk soru/yanıtının uçtan uca tarayıcı testi işletmecinin erişimiyle yapılacaktır.
- Supabase güvenlik uyarısı: sızdırılmış parola koruması ücretsiz hesapta kapalı; özel RLS tablosunda politikaların olmaması bilinçli erişim reddidir. Çoklu izin politikaları performans uyarısı; kullanıcı sayısı arttıkça yeniden değerlendirilecek. Hukuki uzman teyidi ve moderasyon sorumlusu halen gereklidir.

## V23 — Video üretim kapısı (faz 5, hazırlık)
- 256 tarif için katalogdaki gerçek üç malzeme, ölçü, 3+ adım, süre ve tarife özel SHA-256 sürüm parmak iziyle 9:16 hareketli video üretim senaryosu. Üç pilot brief; üretim kuyruğu çevrimdışı çalışır.
- Son dosya özellikleri ffprobe ile denetlenebilir. Gerçekçi hareket, fiziksel süreklilik, malzeme ve güvenli pişirme, sahip onayı, ticari hak/ses ve sentetik içerik açıklaması insan incelemesiyle teyit edilir; doğrulanmış herkese açık YouTube videosu olmadan yayın kaydı kabul edilmez. Aynı video iki tarife bağlanamaz. Tarif sürümü değişirse inceleme tekrarlanır.
- Statik tarif için tıklama sonrası gizlilik geliştirilmiş embed kodu hazır, varsayılan kapalı. Onaylı video yok, dış oynatıcı isteği yok; gizlilik ve canlı oynatma testi sonrası açılır. Gerçek sağlayıcı, ticari hak/kota ve sosyal yayın erişimi bekleniyor. Gerçek video sayısı **0** (sahte ID ve slayt yok).
- 9 video birim kontrolü başarılı; teknik ffprobe komutu hazır, gerçek medya dosyası olmadığından dosya ve oynatma testi henüz yapılmadı.

## V24 — İngilizce tarif koleksiyonu (faz 7, ilk teslim)
- Mevcut 256 tarifin İngilizce başlıkları, malzeme ve miktarları, adımları, pişirme süresi/porsiyon tahmini, alerjen uyarısı ve İngilizce mutfak esintisiyle 256 ayrı okunabilir İngilizce sayfa. Tarif arşivinde 1–3 malzeme ve mutfak filtresi; seçilen her malzeme eşleşmeli, kartta üç malzeme açıkça gösterilir.
- Tam 256 Türkçe ve 256 İngilizce tarifte karşılıklı canonical/hreflang ve dil geçişi; arşivler de eşleştirildi. 580 sitemap URL. İngilizce arşiv ayrı, makale ve hesap/topluluk deneyimi henüz Türkçe. EN dilini bütün platformun tamamlanmış çevirisi olarak sunmaz; ES/PT sonraki aşama. Arama konsolu indeks onayı beklenir.
- 5 İngilizce otomatik doğrulama ve mevcut regresyon testleri başarılı. Fiziksel mutfak denemesi halen doğrulanmadı; İngilizce arşivinin gerçek tarayıcı kontrolü dağıtım sonrası.

## V25 — Görünmez yardımcı şef (faz 8, hazırlık)
- E-posta doğrulamalı üyeye açık olabilecek, ancak bu sürümde **kapalı** Supabase Edge Function: kullanıcının mevcut Türkçe tarif başlığı/adımlarını düzenleme, malzemeleri ve adım sayısı/sayısal değerleri koruma, modelden kullanıcı kimliğini uzak tutma, taslak olarak geri dönme. Kesin site origin ve açık izin, en çok 4 KB ham JSON, 7.500 bayt model istek sınırı, 650 çıktı tokenı. Model çağrısından önce atomik server-only kota; hata halinde tekrar yok.
- 8 mock uç nokta testi başarılı; gerçek model çağrısı/testi, UI ve açık izin/veri aktarım metni hazır olmadan etkinleştirilmeyecek. Model güvenli ve doğru pişirme bilgisi için insan denetiminin yerine geçmez. Fotoğraftan malzeme tanıma bu aşamada yok.
- Sunucu dağıtımı: Supabase kitchen-polish v1 ACTIVE, JWT doğrulama açık; kaynak kodu yayın kapısı false, kullanıcıya sunulmaz. Kota tablosu dağıtım sonrası 0 rezervasyon gösterdi. Gerçek model veya kullanıcı uçtan uca testi değil.

## V26 — İçerik paketi: 300 tarif / 80 makale (faz 3–4–7)
- 44 yeni özgün üç malzemeli tarif TR/EN, gram ölçüleri, 1–4 önerilen temel porsiyon, 3 pişirme/servis adımı. Bölgesel esinti yalnız uygun tariflerde etiketlendi, otantik tarif iddiası yok. 20 yeni özgün mutfak tekniği ve sunum makalesi ilgili tariflerle bağlantılı. Katalogda tekrarlı üçlü malzeme kombinasyonu yok.
- 300 tarif için TR/EN 600 statik tarif sayfası, 80 Türkçe makale; 688 sitemap adresi. V24 canlı tarayıcı kontrolü İngilizce arşiv, yumurta/peynir/domates tam eşleşme, üç miktar, üç adım ve Türkçe bağlantı başarılı.
- Yeni hazır makarna sosu için bileşen/alerjen etiketi uyarısı; içerik bilinmediğinden sıkı diyet filtresinde dışlanır ve enerji değeri tahmin edilmez. İki tarifte (mascarpone ve hazır sos) kalori tahmini yok. Tavuk tarifleri güvenli iç sıcaklığı ve doğrulama kaynağı ile sunulur.
- 102 otomatik kontrol başarılı, PWA önbelleği V26. Video kuyruğu 300 gerçek tariften oluşur ama onaylanmış hareketli video 0; fiziksel mutfak testi halen yapılmadı. 500 tarif/250 makale hedefi ve ES/PT tam yayın devam ediyor.

## V27 — Gerçek topluluk takdiri (faz 6)
- Onaylı, e-posta doğrulanmış mutfak kimliği başka bir üyenin yayımlanmış yanıtına Eline Sağlık veya Yaratıcı Dokunuş tepkisi verebilir. Bir üyenin aynı yanıta yalnız bir tepkisi; seçim değiştirme veya geri alma. İlişki ve günlük sayaç özel, kamuya yalnız toplamlar. Kullanıcı kimliği veya tepki verenlerin listesi kamuya çıkmaz. Gizli/pending/reddedilen içerik ve kimlikler sayılmaz; kendine tepki yasak. 30 olumlu işlem/gün, geri alma kota dolduğunda da mümkün. Hesap/kimlik silinmesi ilişkileri kaldırır.
- Supabase faz 04c migration uygulanmış; hosted rollback kabul testleri (anonim, onaysız, doğrulanmamış, kendi yanıtı, tekrarlı/yanlış, kota ve geri alma, gizlilik) başarılı, sonrasında 0 test reaksiyonu, 0 kamu profili/soru/yanıt. Kullanıcı gerçek hesabında uçtan uca test henüz yapılmadı.
- İstemcide gerçek RPC sayıları ve geri alma, hata durumunda sahte sayı yok. Gizlilik metni güncel. 104 otomatik kontrol; PWA V27. Fotoğraf, takip, ben de denedim, rozet ve haftalık oylama henüz açık değil.

## V28 — İspanyolca ve Portekizce ilk tarif koleksiyonu (faz 7)
- Mevcut 300 tariften 24 tarif için ES ve PT başlık, miktar, üç hazırlama adımı, malzeme ve mutfak etiketleri, alerjen uyarısı, tahmini süre/porsiyon ve fiziksel deneme açıklaması. İspanyolca ve Brezilya Portekizcesi başlangıç arşivleri; her ikisinde gerçek seçili 24 tarif ve 1–3 malzeme/mutfak filtresi. Yeni bağımsız tarif eklenmedi.
- Karşılıklı dört dil canonical/hreflang yalnız aynı tarifin dört gerçek çevirisi için. 738 sitemap URL; ana sayfa ve İngilizce arşivde seçim bağlantıları. Hesap/topluluk ve makalelerin tam çevirisi henüz yok; sınırlı koleksiyon açıkça belirtilir.
- 108 otomatik kontrol başarılı. Tarifi gerçek mutfakta veya profesyonel çevirmenle test etme iddiası yok; canlı tarayıcı testi dağıtım sonrası.

## V29 — Teknik SEO ve taranabilirlik (faz 7)
- 738 kanonik statik HTML URL'sinin tamamı benzersiz başlık/açıklama, kendine işaret eden canonical ve Open Graph alanları ile test edildi. Güven sayfaları da Open Graph kapsamına alındı. Beş arşivde ItemList ve anasayfada WebSite JSON-LD; JavaScript olmadan arşiv ve makale bağlantıları.
- 648 tarif dil sürümünün tamamında gerçek Recipe şeması: özgün başlık, açık üç malzeme/miktar, yönergeler, ISO 8601 toplam süre, önerilen porsiyon sayısı ve dil. 644 sayfada mevcut yaklaşık enerji hesabı porsiyon başına görünür not ve nutrition.calories ile uyumlu; kalan dört sayfada tahmin bilinmiyor ve schema değeri eklenmedi. Sahte puan/yorum/video yok.
- Yalnız 12 farklı tarifin mevcut temsili yemek görseli var (48 dil sayfası). Diğer 288 tarif için sahte veya alakasız image alanı eklenmedi. Google Recipe zengin sonuçları için gerçek, ilgili görsel zorunlu; bu 600 dil sayfası henüz tam zengin sonuç uygunluğu iddiasında bulunamaz. Google Rich Results canlı test ve Search Console indeks doğrulaması ayrı kontroller.
- 112 otomatik kontrol geçti. Sitemap ve robots yayında 200, önceki sürüm canlı URL taraması ayrı kayıtla kontrol ediliyor. Site arama sorgusu bu araştırma aracında sonuç döndürmedi; toplam indeks sayısı bilinmiyor. Ölçüm kodunda Analytics bulunmadı; geçmiş ziyaret sayısı sağlanamadı.

## SEO release checks — 2 Ocak 2027
- V28 tam canlı tarama: 738/738 HTTP 200, 738/738 self-canonical. V29 Pages dağıtımı başarılı.
- Google Rich Results Test, domatesli peynirli yumurta sayfasında **1 geçerli Recipe** öğesi, başarılı Google taraması, besin değeri 330 kcal ve kritik hata olmaksızın 13 isteğe bağlı uyarı gösterdi. Tüm site için Google indeks veya zengin sonuç garantisi değildir.
- SEO-OPS.md ve ops/seo-live-audit.py ile tekrarlanabilir, salt okunur canlı tarama kalite kapısı hazır. Analitik izleyici değildir ve kullanıcı trafiği ölçmez.
- V29 sonrası tam canlı tarama: 738/738 HTTP 200, doğru canonical ve tam temel meta/OG; benzersiz 738 title/açıklama, meta noindex yok. 648 Recipe şeması (48 görselli). Peynirli kabak dilimleri Google testinde başarılı tarandı, ancak `image` alanı eksik olduğu için 1 kritik zengin sonuç hatası verdi. Sahte görsel eklenmeyecek.

## V31 — İzinli ve özel ziyaret ölçümü (faz 1/7, büyüme altyapısı)
- TR/EN/ES/PT içerik sayfalarında açık izinli, geri alınabilir ilk taraf ölçüm. Hesap/özel sayfa, arama, tam URL ve profil verisi sayılmaz. Güven sayfaları scriptsiz kalır. Yalnız İstanbul günü, dil, genel sayfa ve kaynak grubu, tahmini ziyaret başlangıcı ve görüntüleme toplamı saklanır.
- Supabase özel tablo, RLS ve yalnız sunucuya açık yazma fonksiyonu. Günlük 2.000 kabul edilen olay sınırı, kişisel tanımlayıcı yok; herkese açık rapor yok. Hosted SQL rollback kabul testi, JWT doğrulaması açık aktif uç nokta, canlı test isteğiyle 204 ve dış kökenle 403 doğrulandı; yalnız sentetik test satırı yayından önce kaldırıldı.
- Geçmiş trafik ve tekil kişi sayısı bilinmiyor. İzin veren kullanıcılar için ölçüm dağıtım sonrasında başlar. İlk kısmi gün günlük ortalamaya dahil edilmez. Sayılar yalnız sahibinin yetkili özel SQL raporuyla görülebilir. Limit ve ölçüm kısıtları TRAFFIC-MEASUREMENT.md içinde.

## V32 — Tarif ve mutfak tekniği koleksiyonu
- 12 yeni Türkçe ve İngilizce tarif, altı Türkçe rehber. 312 ayrı tarif, 86 makale, 768 kanonik URL. Kinoa miktarı kuru ağırlıkla belirtilir. İki yeni tarifte enerji tahmini bulunmadığından kalori değeri gösterilmez.
- 129 otomatik kontrol geçti. Tariflerin fiziksel mutfak denemesi doğrulanmadı. Bu sürümde yeni video, fotoğraf veya sosyal platform paylaşımı yok.

## V33 — Tarife özel yapay zekâ görselleri
- V32'de eklenen 12 özgün tarife ayrı 620×620 WebP görselleri; her biri 100 KB altında. Tarif malzemeleriyle görsel karşılaştırma yapıldı, gerçek mutfak denemesi doğrulanmadı.
- 24 özgün tarifin toplam 72 dil sayfasında eşleşen Recipe image alanı; yeni Türkçe/İngilizce sayfalarda yapay zekâ temsili sunum açıklaması, Open Graph ve katalog görseli. İlgili makaleler de bu görsellere erişir.
- 130 otomatik kontrol başarılı. 768 sitemap URL korunuyor. Hareketli video veya sosyal medya paylaşımı bu sürümde yok.

## V34 — İspanyolca ve Brezilya Portekizcesi genişletme
- V32'nin 12 tarifinin ölçüleri, üç adımlı hazırlığı, malzeme ve alerjen adları ayrı ES/PT sayfalarında. Her dilde 36 tarif, TR ve EN 312 tarif. Dört dilli tariflerde karşılıklı hreflang ve gerçek görsel bulunur.
- 792 sitemap URL; 696 tarif dil sayfası, 96 görselli Recipe şeması. Çeviri fiziksel mutfak denemesi veya profesyonel dil incelemesi değildir. Arayüz ve hesap/topluluk tam dört dilde değildir.

## V38 — İspanyolca ve Brezilya Portekizcesi: 48'er tarif
- Mevcut 12 ayrı tarifin (menemen, çılbır esintisi, Akdeniz salatası, kimyonlu havuç, patatesli tortilla, krep, kinoalı salata, ıspanaklı mercimek, karnabahar çorbası, tahinli makarna, hurma lokması ve fırında armut) miktarları ve adımları ES/PT dillerine çevrildi.
- 312 özgün tarif değişmedi. Her ES/PT arşivinde 48 tarif; toplam 720 dil-tarif sayfası ve 816 sitemap adresi. Ege/Anadolu, Yunanistan, Fas ve İspanya esintileri mevcut mutfak filtrelerine kendi dillerinde eklendi.
- Her çevirinin gerçek TR/EN karşılığına dil bağlantıları, Recipe JSON-LD ve alerjen etiketleri doğrulandı. Çeviriler editoryal öneridir; fiziksel mutfak veya profesyonel dil testi yapılmadı.
- 122 otomatik tarayıcı-dışı kontrol başarılı. Sosyal hesap bağlantıları doğrulandı ancak Runway'de kullanılabilir hareketli video modeli ve kredi yok; gerçek yayınlanmış hareketli tarif videosu sayısı hâlâ 0.

## V41–V42 — Mutfak filtreleri ve arşiv deneyimi (faz 2–4)
- 320 özgün tarif, 90 makale ve 836 sitemap adresi korunur. Ana arama, keşif ve Türkçe tarif arşivi Türkiye/yöreler ile Asya mutfaklarını toplu veya ayrı ayrı filtreler. Ana arama seçili mutfakta tam eşleşme yoksa diğer mutfaklardaki tam eşleşmeleri gösterme seçeneği sunar. Porsiyon, kiler ve beslenme filtreleri korunur.
- Topluluk soru/gönderi taslağına yazılan malzeme, ana tarif aramasını değiştirmez. Arşivde metin, kategori, mutfak ve süre beraber uygulanır. Detaydan geri dönüldüğünde dört filtre, odak ve kaydırma konumu geri yüklenir. JavaScript kapalıyken taranabilir bütün tarif ve makale bağlantıları korunur.
- Gerçek tarayıcı testleri yerel dosyalar ve simüle edilmiş ağ yanıtlarıyla yapılmıştır. Üyelik doğrulaması, gerçek kullanıcı paylaşımı ve hareketli tarif videosu üretimi bu geliştirmeye dahil değildir.

## V43 — Üst menü ve dil seçimi tasarımı (faz 2–7)
- Ana uygulama üst menüsünde tek dünya simgesiyle Türkçe, English, Português ve Español bağlantıları. Türkçe ana uygulamayı açar; diğer üç seçenek mevcut tarif arşivlerine yönlendirir. Henüz çevrilmemiş hesap/topluluk ekranlarına tam dil desteği iddia edilmez. Alt menüdeki üç ayrı dil yazısı kaldırılır.
- Masaüstünde metinsiz şef şapkası profil düğmesi: giriş/kayıt ve eşitleme durumunun erişilebilir adı korunur. Oturumlu ve eşitleme gerektiren profiller için küçük durum noktası. Mobil/tablet ekranda dünya simgesi üstte, şef şapkası mevcut alt navigasyondaki Profil öğesinde.
- Masaüstü menü ortalı; üst kontrol alanları eşit 46 px yüksekliğinde, dokunulabilir ve klavye erişimli. Dil menüsü Escape, dış tıklama ve bağlantı seçimiyle kapanır. 320–1440 px arasında 10 ekran genişliğinde gerçek Chromium ile test edilmiştir. Üretim ortamına dağıtım yapılmadı.

## V44 — Çok dilli tarif arşivlerinin ortak navigasyonu (faz 2–7)
- Türkçe, İngilizce, Portekizce ve İspanyolca tarif arşivleri ile Türkçe Mutfak Defteri arşivinde aynı dünya simgesi ve erişilebilir dil menüsü. Seçili dil işaretli; tüm bağlantılar gerçek, JavaScript olmadan da kullanılabilir. Türkçe/İngilizce 320'şer, ES/PT 48'er tarif. Hesap ve topluluk halen Türkçe; ayrıntı sayfalarının mevcut çeviri bağlantıları korunur.
- İngilizce arşivde Türkiye ve yöreleri ile Asya mutfakları; ES/PT arşivlerinde Türkiye ve yöreleri. Sadece mevcut tariflerin temsil ettiği gruplar gösterilir. Tam malzeme eşleşmesi korunur. EN/ES/PT arşivinde filtre temizleme işlemi tarayıcıdaki doğal form sıfırlama sonrasına alınarak düzeltildi.
- 46 px ortak kontrol yüksekliği, dar ekranda hizalanmış tek satır etiket/giriş düzeni. 320, 390, 768 ve 1280 px ekranlarda dil geçişi, klavye, filtreler ve yerleşim testleri; JS kapalı arşiv gezintisi. 836 kanonik sitemap adresi ve mevcut tarif/rehber sayıları değişmedi. Canlı dağıtım yapılmadı.

## V45 — İspanyolca ve Brezilya Portekizcesi koleksiyonu: 80'er tarif (faz 3–7)
- Türkçe/İngilizce katalogdaki 32 mevcut tarif iki dile çevrildi. 320 özgün tarif ve 90 makale korunur. Her ES/PT arşivinde 80 gerçek tarif; 800 tarif dil sayfası, 900 sitemap URL'si. Yeni ayrı tarif sayılmaz.
- Japonya, Kore, Hindistan, Tayland, Meksika, Almanya, Ukrayna, Trabzon ve Antalya esintili tarifler dahil. Her çeviri kaynak üç malzemeyi, miktar ve ölçü birimlerini, üç hazırlama adımını, süre/porsiyon tahminini, gerçek mutfak etiketini ve alerjenleri korur. 18 ek malzeme adı ile balık, soya ve buğday içeriği uyarıları çevrildi. ES/PT filtrelerinde Asya seçeneği ve Türkiye/yöreler grubu gerçek katalog verisiyle çalışır.
- Her yeni çeviride karşılıklı dil bağlantısı ve kendine işaret eden kanonik adres. Yeni 64 sayfada enerji tahmini kaynak tariften; toplam 786 tarif dil sayfasında tahmin vardır. Görsel, fiziksel mutfak denemesi veya profesyonel dil incelemesi eklenmiş kabul edilmez. Hesap/topluluk deneyimi halen Türkçe. Canlı dağıtım yapılmadı.

## V46 — Tarif arşivinde geri dönüş
- İngilizce, İspanyolca ve Brezilya Portekizcesi arşivlerinde tariften geri dönünce uygulanan filtreler, henüz gönderilmemiş seçimler ve seçilen kartın konumu korunur. Klavye odağı karta döner. Filtreler yalnızca ilgili tarayıcı geçmişi girdisindedir. URL, hesap ve sunucu kayıtları değişmez.
- JavaScript çalışmadığında filtre formu gizli kalır. Doğrudan tarif bağlantıları ve dil menüsü kullanılabilir.
- Yerel Chromium testi: 320 ve 1280 piksel, üç dilde seçim, üç malzeme, tekrarlı seçim, sıfırlama, geri dönüş ve betiksiz gezinme. Tarif sayıları ve site haritası değişmez.

## V47 — Tarif adı ve malzeme araması
- İngilizce, İspanyolca ve Brezilya Portekizcesi arşivlerinde tarif başlığı ve malzemeler birlikte aranabilir. Büyük/küçük harf, aksan ve sözcük sırası sonucu değiştirmez. Seçilen malzemeler ve mutfak filtresi metin aramasıyla birlikte uygulanır.
- Sorgu adres çubuğuna eklenmez. Arama yalnızca tarayıcıdaki kartlarda çalışır. Tariften geri dönüldüğünde son uygulanan filtreler ve gönderilmemiş alan değişiklikleri ayrı ayrı geri gelir.
- Klavyeyle arama sonrasında odak sonuç sayısına gider. Dil sayfaları ve tarif sayısı değişmedi.

## V48 — Kişi sayısına göre paylaşım ve eksik listesi
- Dinamik tarif detayındaki miktarlar, malzemeleri kopyala, paylaş ve WhatsApp bağlantısında aynı hesapla üretilir. Paylaşım metni seçilen kişi sayısını içerir. Bağlantı tarifi açar, alıcının kişi sayısı ayarını değiştirmez.
- Kiler seçeneği açıkken bulunan kiler malzemeleri eksik listesine girmez. Kopyalanan eksik listesine ölçeklenmiş miktarlar eklenir. Market bağlantısı kapalı kalır.
- 1/2, 1/4, ½, ¼ ve A pinch gibi ölçülerde ölçekleme düzeltildi. 320 tarif × 3 miktar × 2 dil × 20 kişi sayısı için 38.400 sayısal kontrol. Yerel HTTPS üzerinde çevrimdışı yeniden yükleme ve porsiyon değişikliği denendi. Tariflerin fiziksel mutfak doğrulaması yapılmadı.

## V49 — Porsiyonu koruyan paylaşım bağlantısı
- Dinamik Türkçe tarif bağlantısının fragment bölümünde seçilen 1–20 kişi ve 1–20 başlangıç porsiyonu taşınır. Paylaşım ve WhatsApp metinleri aynı bağlantıyı kullanır. Alıcı açınca miktarlar paylaşanın seçimine göre hesaplanır.
- Geçersiz, bilinmeyen veya fazladan alan içeren bağlantılardan porsiyon ayarı alınmaz. Sayfada sonraki porsiyon değişiklikleri yeni paylaşımda yer alır. Paylaşılan asıl bağlantının yeniden yüklenmesi başlangıçta paylaşılan değerleri geri getirir.
- Fragment bilgisi sunucuya sorgu olarak gönderilmez. Mevcut gizlilik kuralları korunur; bu parametreli bağlantılar mevcut ziyaret ölçümüne dahil değildir.
- Yerel 320 ve 1280 piksel Chromium testlerinde paylaşım, bağlantıdan açılış, yenileme, geri dönüş ve sonrasında miktar değişikliği kontrol edildi.

## V50 — Mobil bağlantı erişilebilirliği ve birleşik yerel doğrulama
- Ayrı PR #37'deki content.css dokunma alanı düzeltmesi V49 ile birleştirildi. 320–760 pikselde statik sayfa üst ve alt menü bağlantıları en az 44 × 44 piksel. Çok dilli arşiv menüsü korunur.
- Dört dilde tarif ve arşivler ile Türkçe makale ve makale arşivinin 11 ekran genişliğinde yerleşimi ve bağlantı alanları kontrol edilir.
- Tüm yerel testlerin tek komutla çalışması için `node run-tests.cjs` eklendi. Yalnızca Node testleri için `node run-tests.cjs --unit`. Tam test için Playwright ve Chromium gerekir; mevcut Chromium yolu CHROMIUM_PATH ile belirtilebilir. Test sunucusu sadece yerel arayüzde çalışır.
- Statik HTML sayfalarında aynı siteye ait bağlantı ve kaynak dosyalarının varlığı otomatik kontrol edilir. Canlı hesap ve topluluk verisine işlem yapılmaz.

## V51 — İspanyolca ve Brezilya Portekizcesi: 88'er tarif
- Sekiz mevcut tarifin ES/PT çevirisi eklendi: domatesli pırasa bulguru, tahin soslu karnabahar dilimleri, beyaz peynirli cevizli bal kabağı, sarımsaklı yoğurtlu patlıcan, mangolu Hindistan cevizi sütlü yulaf, zencefilli portakallı havuç, portakal ceviz pancar salatası ve yoğurtlu ton balıklı sandviç.
- 320 özgün tarif ve 90 makale korunur. ES/PT koleksiyonlarının her biri 88 tarif, toplam 816 tarif dil sayfası ve 916 sitemap adresi. 800 tarif dil sayfasında yaklaşık enerji bilgisi bulunur.
- Miktarlar, birimler, hazırlama adımları, kaynak tarifteki sayısal süre/sıcaklıklar, alerjenler, canonical ve karşılıklı hreflang doğrulandı. İlave profesyonel dil incelemesi, fiziksel mutfak testi veya görsel üretim yapılmış sayılmaz.

## V52 — Dil arşivlerinde kategori ve süre filtreleri
- İngilizce, İspanyolca ve Brezilya Portekizcesi tarif arşivlerinde kategori ve tahmini azami hazırlama süresi, mevcut metin, malzeme ve mutfak seçimleriyle birlikte uygulanır. Filtreler dar ekranda yer kazanmak için açılır bölümde gösterilir; seçili ek filtrelerin sayısı başlıkta bulunur.
- Kategori ve süre doğrudan katalogdaki kaynak tarif verilerinden alınır. Seçeneği bulunmayan kategoriler gösterilmez. Tariften geri dönüşte uygulanan ve henüz uygulanmayan filtreler, odak ve kaydırma konumu korunur. JavaScript kapalıyken doğrudan tarif bağlantıları kullanılabilir.
- 320 ve 1280 pikselde üç dilin arşivleri yerel Chromium ile kontrol edildi. 320 özgün tarif, 90 makale, 916 sitemap URL değişmedi. Canlı dağıtım yapılmadı.
