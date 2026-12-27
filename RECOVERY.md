# 3in1Kitchen — ilk çalışır sürüm / V1

Mevcut GitHub Pages alan adı (CNAME) ve marka renkleri korunur. Uygulama statik HTML, CSS ve JavaScript ile çalışır; derleme işlemi veya API anahtarı gerekmez.

## Kullanım
- Üye olmadan 24 özgün tarif, TR/EN başlıklar, malzemeler, miktarlar ve hazırlık adımları.
- 1–3 malzeme ile arama; tam eşleşme ve eksik malzemeli öneriler ayrı gösterilir.
- Kategori filtreleri, rastgele tarif, bağlantı ile tarif paylaşımı.
- Favori ve 7 günlük planlayıcı, malzeme bazında birleştirilen alışveriş listesi.
- Favoriler, dil ve haftalık plan yalnızca kullanıcının tarayıcısında tutulur. Arama oturum içinde saklanır; sunucuya veri gönderilmez.
- Tarifte yalnızca pişirme/haşlama amacıyla kullanılan su, üç temel malzeme hesabına dahil edilmemiştir.

## Şimdilik devre dışı kalanlar
Eski kaynakta bulunan Firebase yapılandırması eksik, Gemini anahtarı boş ve 4 haneli PIN tabanlı üyelik güvenli bir üretim kimlik doğrulaması değil. Bu nedenle bu sürümde giriş, ortak topluluk, market konum servisi ve yapay zeka düğmeleri yer almaz. İleride güvenli kimlik doğrulama, Firestore erişim kuralları, sunucu tarafında gizli API anahtarı / kota kontrolü ve gerçek veri kaynağıyla eklenmelidir. İstemciye Gemini anahtarı koyulmamalıdır.

Görseller şimdilik emoji tabanlı tarif illüstrasyonlarıdır. Gerçek yemek fotoğrafları ve genişletilmiş tarif kataloğu bir sonraki aşamada eklenebilir.

## Test
`node test.cjs` komutu, tarif veri bütünlüğünü ve simüle edilmiş DOM üzerindeki arama, çeviri, favoriler, plan, kategori, güvenli metin gösterimi ve derin bağlantı akışlarını sınar. Ayrıca `node --check app.js` ve `node --check recipes.js` çalıştırılabilir.

Yerel tarayıcı motorunun çalıştırılabilir dosyası olmadığından tam görsel / uçtan uca tarayıcı doğrulaması bu aşamada tamamlanmadı. Canlıya almadan önce masaüstü ve telefonda kontrol önerilir.

## Dağıtım
GitHub Pages'in yayın kaynağı ve mevcut CNAME değiştirilmez. Önce bu değişiklik dalı incelenmeli; onaydan sonra varsayılan dala birleştirilip HTTPS üzerinden doğrulanmalıdır.
