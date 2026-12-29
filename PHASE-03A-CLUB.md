# Phase 03A — Türkiye odaklı sosyal mutfak kulübü · 29.12.2026

**3 Malzeme, Sınırsız İlham.**

## Ürün kararı
- Ana akış, Mutfak Günlüğü ve haftalık meydan okuma öncelikli. Tarif keşfi destekleyici.
- TR arayüz; EN çeviri ve 142 tarif/25 makale kaynakları korunur.
- Market, planlayıcı, aşçı dizini ve dış AI CTA ana navigasyondan kaldırıldı; eski yerel veri silinmiyor.
- Paylaşım/yükleme aşaması tamamlanmadı. Üye, beğeni, deneme, kazanan, istatistik üretilmez.

## Teslim edilen temel
- Supabase: takma ad temelli public kimlik, auth owner_id gizli; doğrulanmış e-posta zorunlu.
- Onaylanmamış profil ve gönderiler sadece sahibi tarafından görülebilir. Moderasyon durumunu istemci değiştiremez.
- Üç benzersiz malzeme, kısa hikâye; tabak gönderisi için fotoğraf yolu ve süre/zorluk zorunlu. Fotoğraf saklama ve yayınlama ayrıca test edilecek.
- Salt okunur gerçek genel akış, gerçek meydan okuma verisi ve bağlantı hatası/boş akış ayrımı.
- İlk editoryal meydan okuma 4–8 Ocak 2027; katılım ve oylama henüz açılmadı.
- Yerel tek gönderi taslağı: fotoğrafı cihazda yeniden kodlama, etiketler, başlık ve kısa hikâye. Yükleme yapılmaz; taslak yayınlanmaz.
- OpenAI kredisi için 5/üye/gün, 100/platform/gün, 2.000/platform/ay atomik kota altyapısı; model çağrısı devreye alınmadı. 8 USD sağlayıcı sert bütçe sınırı ayrı ikinci koruma.

## Test ve yayın kapıları
- 30 önceki birim/regresyon testi, 11 yeni topluluk entegrasyon/render testi geçti.
- SQL: topluluk rol izolasyonu, moderasyon, üç malzeme, fotoğraf gerekliliği, public okuma; tüm sentetik kayıtlar rollback. Gerçek üye ve gönderi sayısı sıfır. Kota testleri geçti.
- Resend alan adı doğrulandı. Test daveti Delivered; gerçek e-posta teyidi ve ilk Supabase oturumu doğrulandı. Site üzerinde parola oturumu henüz test edilmedi.
- Yerel Chromium çalıştırma hedefi ortamda ikili dosya bulunmadığı için engellendi; canlı tarayıcı doğrulaması ayrı yapılır.
- Yeni DB tabloları RLS açık; dikkat: ücretsiz planda sızdırılmış parola kontrolü etkin değil. Kota tabloları istemciye tamamen kapalı ve servis rolüne özel; performans danışmanında yeni indeksler bilgi düzeyinde henüz kullanılmamış.
- Açık kayıt, parola sıfırlama, cihazlar arası kişisel profil, fotoğraf yükleme, moderasyon ve silme/e-posta tercihleri canlı kabul testinden sonra açılacak.

## Sonraki öncelikler
1. Doğrulanmış parola ile giriş, kullanıcıya açık profil, fotoğraf yükleme (private bucket + onaylı içeriğe sınırlı erişim), raporlama ve kullanıcı tarafından silme.
2. Gerçek "Eline Sağlık", "Sunum Efsane", "Tam Kıvamında", "Yaratıcı Dokunuş" tepkileri, takip, yeniden pişirme bağlantısı, rozetler ve haftalık pişirme serisi. Sahte sayaç veya manipülatif bildirim yok.
3. Haftalık meydan okuma: Pazartesi açılış, Cuma kapanış; oylama suistimal önlemi, eşitlik kuralı, kazanan duyurusu; en iyi fikri seçme, küçük gruplar.
4. AI: kullanıcı içeriğini düzenleme, fotoğraftan tahmini malzeme etiketleri (kullanıcı onayı), moderatör desteği; kişisel veri gönderimi ve kota doğrulanmadan açılmaz. Model çıktısı yayınlamadan önce kullanıcı ve gerekirse moderatör kontrolü.
5. İzinli haftalık özet; kolay abonelikten çıkma; markalarla sponsorluk topluluk kanıtlandıktan sonra.

15 saniye taslak akışı / 5 saniye fotoğraf yükleme hedeflerdir, henüz gerçek cihaz/ağda kanıtlanmadı.
