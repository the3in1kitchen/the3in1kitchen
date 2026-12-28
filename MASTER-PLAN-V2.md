# the3in1kitchen.com — Master Plan V2.0
**Tarih:** 28 Aralık 2026 | **Durum:** Geliştirme başlangıcı
**Marka:** 3in1Kitchen
**Slogan (TR):** 3 Malzeme, Sınırsız İlham.
**Slogan (EN):** 3 Ingredients, Endless Inspiration.

## 1. Ürün vizyonu
Global, mobil öncelikli, yapay zekâ destekli mutfak asistanı. Temel iş: elde bulunan en fazla üç malzemeyi kullanarak güvenilir tarif bulmak; eksik malzemeleri göstermek; planlamak, pişirmek ve alışverişi kolaylaştırmak. Ücretsiz tariflere giriş olmadan erişim. Kişisel veriler için e-posta doğrulamalı hesap. Mevcut markanın editorial tasarımı, alan adı ve erişilebilir tarif URL'leri korunur.

## 2. Doğrulanmış başlangıç (V10.2)
- GitHub Pages, HTML/CSS/JS ve PWA; ana dal: main.
- Başlangıç commit: 2be8e411ba06f54685e710994c66bfd4231ae5f5.
- 122 tarif; tarif başlığı, miktar ve adımlar TR/EN. 90 malzeme kimliği.
- 20 Türkçe makale; 9 makalede kaynak bağlantısı. 122 tarif ve 20 makale ayrı statik URL.
- 12 temsili yemek fotoğrafı; fiziksel mutfak testi / her içerik için editör onayı tüm katalogda mevcut sayılmaz.
- Arama, yakın eşleşme, diyet filtreleri, ikame fikirleri, favoriler, haftalık plan, alışveriş listesi, yemek fotoğrafı, yerel profil ve taslaklar. Tarayıcı destekliyse sesli komut/zamanlayıcı/barkod.
- Profil ve etkinlikler yerel tarayıcı depolamasında. Üyelik, e-posta doğrulama, merkezi topluluk, ödeme, AI uç noktası ve market sepet API'si henüz aktif değil.
- 18 eski otomatik kontrol başarılı. Gerçek uçtan uca ve gıda/içerik doğrulaması ayrı yapılır.

## 3. Kapsam ve kararlar
### Üç malzeme sözleşmesi
Üç farklı ana malzeme, miktarları ve en az üç uygulanabilir adım. Mevcut kural korunur: yalnızca pişirme/haşlama işlem suyu sayılmaz; tuz, yağ ve yenebilir ekler gerekiyorsa gerçek malzeme olarak sayılır. Kurala ilişkin ürün sahibi onayı olmadan genişletme yapılmaz. Geleneksel yemek uyarlamasında “esintisi” ibaresi.

### Dil sözleşmesi
10 hedef dil: tr, en, es, pt, zh, ru, ar, hi, fr, bn. Aktif tarif/UI dilleri şu an tr/en; makaleler tr. Her dilin UI, tarif adı, adım, miktar, malzeme eşanlamlıları, hata/boş durumlar, tarih/sayı/ölçü, erişilebilirlik ve SEO metinleri tamamlanmadan aktif dil olarak gösterilmez. Arapça RTL, Çin yazısı ve Hintçe/Bengalce yazı tipleri gerçek cihazlarda kontrol edilir. Dil sürümleri özgün tarif adedi olarak sayılmaz. Eksik çeviride açıkça belirtilen varsayılan dile dönüş, sahte çeviri yok.

### İçerik hedefi (yayımlanmış özgün içerik, kalite kapısına bağlı)
| Aşama | Tarif | Makale |
|---|---:|---:|
| Başlangıç | 122 | 20 |
| Pilot | 500 | 100 |
| İlk büyüme yayını | 2.000 | 250 |
| 6 ay hedefi | 5.000 | 1.000 |
| 12 ay hedefi | 10.000 | 2.000 |
| Uzun vadeli genişleme | 12.000+ | 2.000+ |

Her ülkeye özgü tarif çeşitliliği; Türkiye'nin 81 ili; 100+ dünya mutfağı uzun vadeli hedef. Kaynak/lisans ve görsel hakları doğrulanmalı. İçerik üretimi -> yapısal doğrulama -> benzerlik kontrolü -> kültürel doğruluk, miktar, adım, besin/alergen ve gıda güvenliği incelemesi -> çeviri QA -> editör onayı -> taslak/önizleme -> yayın. Otomatik kontroller, fiziksel tarif denemesi veya sağlık/güvenlik onayı değildir. Yapay zekâ kaynaklı içeriğin doğrulanma durumu ayrı alan olmalı.

## 4. Mimari yön
Mevcut statik site korunur, bağımsız HTTPS backend/API ve yönetilen kimlik + veritabanı aşamalı eklenir. Backend ve e-posta sağlayıcısı hesap, maliyet, veri bölgesi, erişim kuralları, dışa aktarma olanakları ve geliştirici deneyimi karşılaştırılarak kullanıcı onayıyla seçilecek. Mevcut koda istemciye gömülü sır, demo parola hesabı veya sahte ödeme eklenmez.
- Public: katalog, makaleler ve arama; indexlenebilir URL, sitemap/robots; kalıcı slug; gerekirse içerik parçalama/pagination.
- Private: hesap, favoriler, geçmiş, plan, alışveriş listesi, stok, tercihler, taslaklar; kullanıcı kimliğine göre yetkilendirme.
- AI API: sunucuda kimlik/kota/rate limit, güvenli girdi ve tür doğrulama, sağlayıcı anahtarları yalnızca sunucuda, yapılandırılmış çıktı, alerjen/gıda güvenliği denetimi ve hata/fallback.
- Veri gizliliği: en az veri, kullanıcı hesabına izole erişim, e-posta doğrulama, şifre sıfırlama, güvenli oturum, silme/dışa aktarma, şeffaf izinler; özel reçeteler/fotoğraflar kullanıcı izni olmadan paylaşılmaz.
- Migration: mevcut `the3in1kitchen.v1.` tarayıcı anahtarları korunur; giriş sonrası yerel favori, plan, tercihler ve pişirme geçmişini önizleyip kullanıcının onayıyla hesabına birleştir. Fotoğraf/taslaklar ayrı onay. Kayıtlar doğrulanmadan veya kullanıcı kendi verisini silmeyi istemeden yerel veri silinmez. Çakışma, tekrar deneme ve başka kullanıcının verisi test edilir.
- Ücretli sağlayıcılar, gerçek ödeme, e-posta gönderim hizmeti, harici API, uygulama mağazası ve canlı dağıtım için gerekli hesap/erişim ve maliyetler açık şekilde belirtilir.
- Geliştirme dalı + PR; her aşama kabul testlerinden sonra birleştirme; mevcut CNAME ve Pages yayın ayarları değiştirilmez. Geri dönüş: önceki commit + PWA cache versiyonu.

## 5. Temel veri modeli (tasarım; henüz sunucuda yok)
- users/auth provider: id, doğrulanma durumu; parola asla uygulama DB'sinde tutulmaz.
- profiles: userId, locale, units, displayName, householdSize, preferences, createdAt, updatedAt.
- ingredients: id, canonicalName, translations, aliases, allergens, unit/density metadata (kanıta bağlı).
- recipes / recipeTranslations: id, slug, cuisine, origin, category, servings, time, ingredients (3), amounts, steps, image rights, sources, status, review/version, locale.
- articles / articleTranslations: id, slug, category, title, body, links, source rights, locale, status/review/version.
- favorites, cookingHistory, mealPlans/entries, shoppingLists/items, pantry/items, savedDrafts, reviews: userId, item/recipe/ingredient ids, timestamps; uygun benzersizlik kuralları.
- communityPost, moderationReport, creatorAccount, entitlement, AIRequestUsage: daha sonraki aşamalarda.
Aynı kullanıcıya ait veriler için sunucu erişim kuralları ve negatif testler zorunlu.

## 6. Aşamalar ve kabul kriterleri
| Faz | Teslim | Kabul kriteri |
|---|---|---|
| 01 — Temel | Revizyon, slogan, içerik denetimi, plan | Eski testler korunur, yeni TR/EN slogan doğru görünür, data doğrulama hatalı içeriği durdurur, mobil/masaüstü smoke testi; canlı yayın yok |
| 02 — Hesap | Yönetilen auth, veritabanı, profil senkronizasyonu | E-posta/şifre kayıt, doğrulama, doğrulanmamış hesabın özel senkron erişimi engellenir, giriş/çıkış/şifre sıfırlama; iki farklı cihaz ve iki kullanıcı izolasyon testi; onaylı yerel veri migrasyonu |
| 03 — Global | 10 dil, RTL, bölgesel birimler | Her aktif dilde metin kapsamı ve tarif doğrulaması; g/ml, oz/cup ve °C/°F dönüşümü, kütle-hacim için malzemeye özel yoğunluk; erişilebilir klavye/ses desteği |
| 04 — İçerik fabrikası | Taslak üretimi, kalite, moderasyon | Kaynak/lisans ve yinelenen içerik kontrolleri, editör onay kuyruğu, pilot 500 tarif/100 makale kalite kapısı |
| 05 — Arama ve SEO | İndeksli arama, filtre, sayfalama, dil URL'leri | 12.000 tariflik sentetik performans testi; geçerli canonical, sitemap/hreflang, gerçek structured data; arama sıralaması garanti edilmez |
| 06 — AI ve dijital dolap | Metin/fotoğraf, kullanıcı onaylı tespit, ikame, stok/atık azaltma | Yalnız sunucuda anahtar; düşük güvenli tespitte doğrulama, alerjen uyarıları, kota ve güvenli fallback; fotoğraf izin ve silme |
| 07 — Plan ve alışveriş | Aile, porsiyon, haftalık plan, alışveriş | Tercihlere göre plan, toplam miktarları birimle uyumlu birleştirme, kullanıcı değişiklikleri ve eksikler korunur |
| 08 — Topluluk | Takip, paylaşım, yorum, challenge, kısa video | İzinli yayın, telif/içerik moderasyonu, raporla/engelle/sil, saydam ölçümler; sahte kullanıcı ve izlenme yok |
| 09 — Monetizasyon | FREE/PREMIUM, yetkiler, affiliate/reklam | Sunucu tarafında entitlement, test ödeme/iptal/iade, kota/maliyet ölçümü; affiliate bildirimi; fiyat henüz kesin değil |
| 10 — Eller serbest | Sesli okuma, ileri/geri, zamanlayıcı, görsel algılama iyileştirme | İzin, tarayıcı/cihaz uyumu, erişilebilir alternatif; zamanlayıcı güvenli pişmişlik kontrolü yerine geçmez |
| 11 — Mobil | iOS/Android, PWA ile veri eşitleme | Gerçek cihaz testleri, doğrulanmış aynı hesap, çevrimdışı hata ve ağ tekrar denemesi; mağaza hesapları ve izinler |
| 12 — Global iş ortaklığı | Market sepeti, içerik üretici komisyonu | Resmî sağlayıcı API sözleşmesi/erişimi, ülke bazlı kapsam ve fiyat/stok uyarıları; Creator ödeme/uyum süreçleri ve testleri |

## 7. Gelir modeli (öneri, kesinleşmedi)
FREE: katalog, makaleler, temel arama/filtre, favoriler, temel planlayıcı, sınırlı AI.
PREMIUM: daha geniş AI kotası, fotoğraf tanıma, otomatik plan, gelişmiş stok ve besin bilgisi, sesli asistan, aile profilleri, reklamsız deneyim. Önce maliyet ve kullanıcı testi; 4,99 USD/ay yalnızca başlangıç fiyat hipotezi. Gelir garantisi yok.
Ek: reklam, affiliate, market iş ortaklıkları, sponsorlu içerik (etiketli), creator gelir paylaşımı, dijital kitaplar. API/iş ortaklığı erişimi doğrulanmadan özellik canlı olarak sunulmaz.

## 8. Ölçüm / yayın kapıları
Aktivasyon (ilk başarılı tarif araması), ilk favori/plan, planın tamamlanması, geri dönüş, tarif sonucu kalitesi, e-posta doğrulama ve kayıt hatası, p95 arama süresi, AI isteği maliyeti ve hata oranı, içerik kalite geri bildirimi. Kişisel veri içeren telemetri minimum tutulur.
Her faz: geliştirme -> otomatik test -> gerçek tarayıcı/cihaz smoke -> güvenlik ve veri kaybı kontrolü -> kullanıcı onayı -> PR/dağıtım -> canlı doğrulama. Hedefler garantiler değildir.
