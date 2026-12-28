# PHASE 02A — Kalıcı hesaplara hazırlık, yerel profil yedekleme
**Tarih:** 28 Aralık 2026
**Durum:** Yerel yedekleme ve birleştirme kodu otomatik testlerden geçti. Bulut üyelik için sağlayıcı erişimi gerekiyor.

## İşlev
- Profilim sayfasında "Yedeği indir": JSON dosyası, şema adı ve sürümü, oluşturulma zamanı.
- "Yedeği birleştir": 1 MB ile sınırlı, kesin şema doğrulaması, yalnızca izin verilen alanlar. Kullanıcı kendi dosyasını seçer; ağ üzerinden gönderim yok.
- Favoriler, haftalık plan, pişirme geçmişi, beslenme tercihleri, hariç malzemeler, taslaklar ve takma ad.
- Birleştirme mevcut favorileri korur, dolu plan günlerinin üzerine yazmaz, pişirme zamanında son kaydı korur, tercihleri ve hariç malzemeleri birleştirir, mevcut takma adı korur, tekrarlanan taslakları eklemez. 50 taslak kapasitesi nedeniyle eklenemeyen sayı bildirilir. Dosyayı güvenli yerde tutmak gerekir.
- Fotoğraflar, yorumlar ve cihazın diğer yerel kayıtları bu yedek kapsamına dahil değil; mevcut değerler silinmez. Hesap parolası/token veya başka site bilgisi hiçbir zaman dosyaya dahil edilmez.
- Depolama yazım hatasında mümkün olduğunca rollback; kalıcı depolama arızasında orijinal dosya saklanmalı.
- İki gerçek dilde UI kontrolü, PWA sürüm eşlemesi.

## Doğrulama
- Önceki 22 test + 6 yeni test = 28/28 başarı.
- Yedek roundtrip, iki profil birleştirme, şema/ID/bozuk verinin reddi, taslak kapasitesi, depolama rollback ve profil UI.
- İçerik build: 122 tarif sayfası, 20 makale, 145 URL. İçerik değiştirilmedi.
- Yerel yedekleme, üyelik veya otomatik bulut senkronizasyonu değildir. Gerçek cihazda dosya seçme/indirme ve bulut senkronizasyonu uçtan uca ayrıca doğrulanmalı.

## Phase 02B — gerçek üyelik
Supabase önerilen yönetilen kimlik ve PostgreSQL servisi; proje hesabı, bağlantı, maliyet ve izinler henüz mevcut değil. Firebase dahil diğer sağlayıcılar alternatif. Statik GitHub Pages tek başına güvenli hesap veritabanı, e-posta doğrulama veya şifre sıfırlama hizmeti veremez.

Uygulama sırası:
1. Kullanıcının mevcut/provizyonlanan servis projesine yetkili erişim, doğrulanmış domain ve auth redirect allowlist; e-posta doğrulama açık, uygun gönderim sağlayıcısı.
2. Sunucu tarafı kullanıcıya ait profil/tablo, favoriler, planlar, etkinlikler ve taslaklar. Auth kimliği ile sahiplik, RLS varsayılan kapalı, her işlemde yetkilendirme; doğrulanmamış kimliklere veri erişimi yok.
3. Kayıt/giriş/çıkış, e-posta doğrulama ve doğrulama yeniden gönderme, güvenli şifre sıfırlama. İstemci yalnızca publishable/public key kullanabilir, service role/secret anahtar asla tarayıcıya veya GitHub dosyasına girmez.
4. Hesap açıldıktan sonra yerel profil verisi aktarma önizlemesi; onaylı birleştirme; silme veya veri paylaşımı yok. Çakışma kuralları ve yeniden deneme.
5. Başka bir hesaba erişememe, anonim erişim engeli, email confirmation, güncellik/çakışma, XSS, şifre spam/rate limit, veri silme ve dışa aktarma, iki cihaz, gerçek e-posta akışları için uçtan uca test.
6. Canlı yayın ancak gerçek sağlayıcı ve test ortamı doğrulandıktan sonra. Yerel profil özelliği o zamana kadar açık kalır.

Resmî teknik referanslar:
- https://supabase.com/docs/guides/auth/users
- https://supabase.com/docs/guides/database/postgres/row-level-security
