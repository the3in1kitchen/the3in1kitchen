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
