// Original editorial articles in Turkish. Health and safety references are linked where relevant.
const ARTICLES=[
{id:'domates-mutfakta',title:'Domatesin mutfaktaki değeri ve beslenmeye katkısı',category:'Malzemeyi tanı',image:1,desc:'Sofranın vazgeçilmezini daha lezzetli kullanmanın yolları.',body:[
'Domates; salatalarda taze, tencerede sos, tavada ise yemeğin sulu tabanı olarak kullanılabilir. Konserve domates de özellikle mevsim dışında pratik bir seçenektir. Tuz ilavesiz konserve domates C vitamini, potasyum ve bir miktar lif sağlar; miktarlar ürüne göre değişir. Tek bir malzeme sağlıklı beslenmeyi garanti etmez.',
'Seçerken zedelenmemiş, kokusu belirgin örnekleri tercih et. Çok olgun domatesleri sos ya da çorba için ayır. Domatesin içindeki suyu değerlendirmek istiyorsan doğradıktan sonra yapışmaz tavada orta ateşte kendi suyunu çekmesini bekle.',
'Üç malzemeli eşleştirmen: Domates, yumurta ve peynir. Domates önce tavada yumuşar; ardından yumurta ve peynirle hızlı bir kahvaltı hazırlanır. Salata yapmak istiyorsan domates, salatalık ve beyaz peynir de iyi bir başlangıçtır.'],sources:[['American Heart Association — uygun fiyatlı besleyici gıdalar','https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/nutrition-basics/healthy-foods-under-%241-per-serving']],recipe:'domatesli-peynirli-yumurta'},
{id:'glutensiz-mutfak',title:'Glütensiz mutfağa başlarken: etiketler ve çapraz bulaşma',category:'Beslenme tercihleri',image:7,desc:'Malzeme seçimi kadar mutfaktaki hazırlık düzeni de önemlidir.',body:[
'Glüten, başta buğday, arpa ve çavdar olmak üzere bazı tahıllarda bulunan proteinleri kapsar. Çölyak hastalığı olan kişiler için glütensiz beslenme bir tıbbi gerekliliktir; kişisel durumunu hekim ve diyetisyenle değerlendirmelisin. Herkes için otomatik olarak daha sağlıklı bir beslenme biçimi değildir.',
'Pirinç, patates, sebze ve meyve gibi doğal seçeneklerden başlayabilirsin. Hazır soslar, işlenmiş ürünler ve yulaf için ambalajı dikkatle kontrol et. Çölyak söz konusu olduğunda normal yulaf yerine sertifikalı glütensiz ürün seçimi ve profesyonel öneri önemlidir. Ekmek kırıntısı, ortak tost makinesi veya kesme tahtası çapraz bulaşmaya neden olabilir.',
'3in1Kitchen glüten filtresi listedeki malzemelere dayalı bir kolaylıktır, tıbbi güvence değildir. Kullandığın ürünün etiketi ve hazırlık ortamı güvenli olmalıdır. Basit bir başlangıç olarak patates, zeytinyağı ve tuzla fırın patatesi deneyebilirsin.'],sources:[['NHS — Çölyak hastalığı ve glütensiz beslenme','https://www.nhs.uk/conditions/coeliac-disease/treatment/']],recipe:'firinda-citir-patates'},
{id:'uc-malzemeli-mutfak',title:'Üç malzemeyle yemek yapmanın küçük sırları',category:'Mutfak teknikleri',image:1,desc:'Her malzemeye bir görev ver: gövde, lezzet ve doku.',body:['Az malzemeli yemeklerde her ürünün işlevi daha görünürdür. Önce ana malzemeyi seç; örneğin patates, makarna, yumurta veya nohut. İkinci malzeme yemeğe belirgin bir lezzet, üçüncüsü ise doku veya denge katabilir.','Ölçüyü tahmin etmek yerine başlangıçta tarife bağlı kal. Malzemeleri doğrayıp tezgâha diz, hangi parçanın önce pişeceğini düşün. Daha sonra tadını ve kıvamını değerlendirip not al.','Üç öğeli tarifleri seçerken suyun yalnızca pişirme işlemi için kullanılabileceğini unutma. Yağ, tuz, şeker ve sos gibi tat veren malzemeler tarifte açıkça yer alır. Böylece mutfağında gerçekten neye ihtiyacın olduğunu bilirsin.'],recipe:'klasik-krep'},
{id:'az-esyayla-mutfak',title:'Yeni başlayanlar için temel mutfak ekipmanları',category:'Ekipman',image:5,desc:'İyi bir tencere, keskin bir bıçak ve birkaç küçük yardımcı yeterli olabilir.',body:['Küçük bir mutfakta çok sayıda gereç yerine sık kullanılacak sağlam parçalar seç. Orta boy bir tencere, yapışmaz tava, iyi bir şef bıçağı, kesme tahtası ve ısıya dayanıklı spatula çoğu basit tarif için iyi bir temel oluşturur.','Tava alırken tabanının ocağına uygun olmasına, kulpun dengeli durmasına ve bakım talimatına bak. Kesme tahtasında çiğ et ve doğrudan yenilecek sebzeler için ayrı yüzeyler kullan; gereçleri her kullanımdan sonra temizle.','Bir mutfak tartısı özellikle un, pirinç ve yulaf ölçülerini tutarlı tutar. Zamanlayıcı ise hatırlatma sağlar ama yemeğin güvenli sıcaklığa ulaştığını doğrulamaz. Önce elindeki araçlarla neler yapabildiğini keşfet.'],sources:[['FoodSafety.gov — Temizle, ayır, pişir ve soğut','https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety']]},
{id:'zeytinyagi-kullanim',title:'Zeytinyağıyla sade lezzetler',category:'Malzemeyi tanı',image:11,desc:'Az malzemeli yemeklerde yağın rolünü tanı.',body:['Zeytinyağı yalnızca bir pişirme yardımcısı değildir; aroması ve ağızda bıraktığı doku yemeğin karakterini değiştirebilir. Özellikle nohut, sebze ve patates gibi sade malzemelerle iyi bir eşleşmedir.','Yağı serin ve karanlık bir yerde, ağzı kapalı sakla. Pişirme sırasında yağı gereksiz yere dumanlandırma; tava sıcaklığını tarifin ihtiyacına göre kontrol et. Aroması güçlü ürünleri son dokunuşta kullanmak da bir seçenektir.','Limon, nohut ve zeytinyağıyla basit bir salata hazırlayabilirsin. Limonun canlılığıyla yağın yumuşak lezzeti dengelenir; tarife ek malzeme katmana gerek kalmaz.'],recipe:'limonlu-nohut'},
{id:'yumurtayi-pisirmek',title:'Yumurta ile çalışmak: tavada kıvam ve ısı',category:'Mutfak teknikleri',image:1,desc:'Tavayı ve zamanı doğru kullanmak, basit bir kahvaltıyı iyileştirir.',body:['Yumurta, malzemeleri bağlayan ve yemeğe gövde veren çok yönlü bir üründür. Çırpılmış yumurtaya önce peynir gibi parçaları karıştırmak dengeli bir dağılım sağlar. Domates gibi sulu malzemeleri önce ayrı pişirmek ise omletin kıvamını korur.','Tavayı orta veya kısık ateşle kontrol et; çok yüksek ısı yumurtanın kenarlarını hızlıca sertleştirir. Yapışmaz tava kullanıyorsan gereksiz yağ eklemek zorunda kalmazsın. Yumurta içi tamamen pişene dek ocakta tut.','Yumurta kabuğu ve çiğ yumurtayla temas etmiş mutfak yüzeylerini temizle. Üç malzemeli omlet veya pankek tariflerini açıp pişirme adımlarını uygulayabilirsin.'],sources:[['FoodSafety.gov — Gıda güvenliği için dört adım','https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety']],recipe:'domatesli-peynirli-yumurta'},
{id:'nohut-pratik',title:'Nohutla hızlı bir öğün hazırlamak',category:'Malzemeyi tanı',image:11,desc:'Pişmiş nohut dolapta hazır olduğunda seçeneklerin artar.',body:['Haşlanmış ya da konserve nohut, kısıtlı zamanlarda salata ve ezme hazırlamak için kullanışlıdır. Konserve ürünün etiketini kontrol et ve tarife göre süz. Kuru nohudu ise ambalajdaki ıslatma ve pişirme talimatlarına uygun şekilde tamamen yumuşat.','Nohut yumuşayınca püre yapabilir, bütün halde salataya ekleyebilir veya sıcak bir tabakta değerlendirebilirsin. Limon suyuyla taze bir lezzet, tahinle daha koyu bir kıvam elde edebilirsin.','Fasulye ve mercimek de farklı dokularla aynı mutfak düzenine uyabilir. Hangi ürünün evde hazır olduğunu kontrol et, üç malzeme aramasına yaz ve eksiklerini listele.'],recipe:'limonlu-nohut'},
{id:'makarna-suyu',title:'Makarna suyunu neden ayırıyoruz?',category:'Mutfak teknikleri',image:4,desc:'Bir miktar pişirme suyu, sosun kıvamını birleştirebilir.',body:['Makarna pişerken bir miktar nişasta suya geçer. Süzmeden önce küçük bir bardak pişirme suyunu ayırmak, peynir veya sebzeyle yapılan sosu daha kolay karıştırmaya yardımcı olabilir.','Pişmiş makarnayı sıcak tavaya al ve tarifte yer alan malzemeleri ekle. Ayrılan suyu birden değil kaşık kaşık ilave et; akışkanlığı kontrol ederek ilerle. Gerektiğinde kısa süre ateşte karıştır.','Bunun için ek bir yağ veya krema zorunlu değildir. Fesleğen, peynir ve makarna üçlüsü sade bir örnektir. Pişirme suyu tarife lezzet veren dördüncü bir gıda değil, işlem suyudur.'],recipe:'feslegenli-peynirli-makarna'},
{id:'yulaf-kivam',title:'Yulafın kıvamını ayarlamanın yolları',category:'Malzemeyi tanı',image:7,desc:'Sıcak kase, soğuk yoğurt veya pankek için farklı dokular.',body:['Yulafı kullanma biçimi, tane büyüklüğüne ve sıvı miktarına göre değişir. Büyük taneli yulaf daha belirgin bir doku bırakabilir; ince yulaf karışıma daha hızlı bütünleşebilir. Pişirme süresi için ambalaj talimatını kontrol et.','Yoğurtla yapacağın soğuk kasede yulafı karıştırıp buzdolabında bekletebilir, sıcak kahvaltıda ise suyla yumuşatabilirsin. Meyvenin olgunluğu ve suyu da kıvamı etkiler.','Glütene karşı tıbbi bir hassasiyetin varsa yulafın etiketi önemlidir. Çölyak için sertifikalı glütensiz ürün ve kişisel sağlık uzmanı önerisini dikkate al.'],sources:[['NHS — Çölyak hastalığında yulaf ve beslenme','https://www.nhs.uk/conditions/coeliac-disease/treatment/']],recipe:'elmali-yulaf'},
{id:'limon-lezzet',title:'Limonla yemeğin lezzet dengesini kurmak',category:'Malzemeyi tanı',image:9,desc:'Ekşi tat, sade yemeklere canlılık katar.',body:['Limon suyu az malzemeli yemeklerde belirgin bir ferahlık verebilir. Özellikle bakliyat ve avokado gibi yumuşak dokulu gıdalarla iyi gider. Limonun miktarını tarife bağlı kalarak ve tadına göre ayarlayabilirsin.','Limonu sıkmadan önce yıka. Meyvenin kabuğunu kullanacaksan tarif bunu açıkça belirtmeli; üst yüzeydeki ince sarı tabakayı rendelemek beyaz kısmın acılığından kaçınmaya yardımcı olur.','Nohut, limon ve zeytinyağı; avokado, ekmek ve limon gibi eşleştirmeler lezzet dengesi kurmayı kolaylaştırır. Bunlar basit bir mutfak tekniğidir, kişisel bir sağlık tedavisi değildir.'],recipe:'avokadolu-tost'},
{id:'haftalik-yemek-planlama',title:'Haftalık yemek planı nasıl sadeleştirilir?',category:'Planlama',image:11,desc:'Yedi günü tek seferde düşün, her gün mutfakta karar verme yükünü azalt.',body:['Önce buzdolabında ve dolapta hangi ürünlerin bulunduğunu kontrol et. Çabuk tüketilmesi gerekenleri haftanın başına koy; dayanıklı ürünleri sonraki günlere bırak. Her gün için tek bir ana tarif seçmek, planı anlaşılır kılar.','Planlayıcıya tarifleri ekledikten sonra listeyi incele. Aynı ürünün farklı ölçülerini toplarken birimlerin uyumlu olduğuna dikkat et. Elinde bulunanları işaretle, kalanları satın alma listesinde tut.','Bu yaklaşım her öğünü üç malzemeyle sınırlaman gerektiği anlamına gelmez. Farklı ürün gruplarından çeşitli öğünler kurmak ve ihtiyacına göre yeterli yemek önemlidir. Hazırlık planın esnek kalabilir.']},
{id:'buzdolabi-duzeni',title:'Buzdolabında güvenli hazırlık düzeni',category:'Gıda güvenliği',image:10,desc:'Çiğ ve pişmiş gıdaları ayırarak mutfakta işleri kolaylaştır.',body:['Çiğ hayvansal ürünlerin suyunun diğer gıdalara bulaşmaması için bunları sızdırmaz kaplarda, hazır yenilecek yiyeceklerden ayrı tut. Pişmiş yiyecekleri saklamak için temiz, kapaklı kaplar kullan.','Pişirdiğin artan yemeği uzun süre oda sıcaklığında bırakma; uygun şekilde soğutarak buzdolabına koy. Buzdolabı sıcaklığını ve ürünün saklama talimatını kontrol et. Şüpheli gıdayı tadına bakarak değerlendirme.','Haftalık planında önce taze ve kısa ömürlü malzemeleri kullan. Kapların üzerine tarih yazmak ve küçük porsiyonlar halinde düzenlemek daha kolay takip sağlar.'],sources:[['FoodSafety.gov — Gıda güvenliği için dört adım','https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety']]},
{id:'bicak-ve-kesme',title:'Bıçak ve kesme tahtasıyla daha düzenli bir tezgâh',category:'Ekipman',image:10,desc:'Eşit boyda parçalar, daha öngörülebilir pişirme sağlar.',body:['Malzemeyi benzer büyüklükte doğramak pişirme süresini daha tutarlı hale getirir. Önce düz ve dengeli bir kesme yüzeyi oluştur; tahtanın kaymamasına özen göster. Kesme sırasında elini bıçağın yolundan uzak tut.','Sebzeler ve çiğ et için ayrı tahtalar kullan. Bıçak ve yüzeyleri yıkadıktan sonra kurumalarını sağla. Bıçak üreticisinin bakım talimatına uy, keskinleştirme için uygun araç kullan.','Bir domatesi küçük küpler, patatesi eşit dilimler halinde keserek başlayabilirsin. Üç malzemeli tariflerde iyi hazırlık, ek malzeme kullanmadan lezzeti ve dokuyu geliştirebilir.'],sources:[['FoodSafety.gov — Çapraz bulaşmayı önleme','https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety']]},
{id:'firinda-patates',title:'Fırında çıtır patates için üç pratik ayrıntı',category:'Mutfak teknikleri',image:5,desc:'Eşit kesim, kuru yüzey ve tepside boşluk.',body:['Patatesleri benzer kalınlıkta kes. Yıkadıktan sonra yüzeylerini temiz bir kâğıt havluyla kurula; ıslak parçalar fırında daha çok buhar oluşturabilir. Tarifteki yağı ölçerek parçalarla harmanla.','Fırını önceden ısıt ve patatesleri tek sıra halinde diz. Birbirinin üzerine yığmak kızarmayı düzensiz hale getirebilir. Pişirmenin ortasında dikkatlice çevir.','Dışı kızarmış, içi yumuşak bir patates hedefle. Fırınların sıcaklık dağılımı farklı olduğundan süreyi yalnızca bir başlangıç olarak gör ve parçaları kontrol et.'],recipe:'firinda-citir-patates'},
{id:'bitkisel-secimler',title:'Bitkisel tariflerle mutfak çeşitliliği',category:'Beslenme tercihleri',image:11,desc:'Meyve, sebze, bakliyat ve tahıllarla farklı dokular keşfet.',body:['Bitkisel malzemelerle yemek hazırlamak mutfağı çeşitlendirmek için iyi bir fırsattır. Bir tarifte pişmiş bakliyat, bir sebze ve lezzet verici üçüncü malzeme kullanabilirsin. Meyve ve yulafla kahvaltı fikirleri de oluşturulabilir.','Hazır ürünler ve peynir alternatiflerinde ambalajı oku; içeriğinde süt veya diğer hayvansal bileşenler bulunabilir. Vegan filtresi listelenen malzemelere göre çalışır ve bütün üretim süreçlerini doğrulamaz.','Sadece üç malzemeli tariflerle bütün beslenme gereksinimlerini karşılamaya çalışmak yerine, günlük beslenmede yeterli ve çeşitli öğünler kur. Özel sağlık gereksinimlerin için diyetisyene danış.'],recipe:'limonlu-nohut'},
{id:'trabzon-mutfak',title:'Karadeniz esintisi: mısır unu ve eriyen peynir',category:'Dünya ve yöre mutfakları',image:null,desc:'Trabzon mutfağından ilham alan üç malzemeli sıcak tabak.',body:['Karadeniz yöresindeki kuymak sofraya sıcak gelen, eriyen peynir ve mısır unuyla tanınan bir yemektir. Yerel tereyağı ve peynir seçimi yöresel karakteri etkiler; burada üç malzemeli ev tipi bir uyarlama sunuyoruz.','Mısır ununu tereyağında kısa süre karıştır. İşlem suyunu kontrollü ekleyerek koyu kıvama getir. Peyniri elindeki ürünün erime davranışını dikkate alarak ilave et.','Az malzemeli uyarlamalar geleneksel tarifin yerine geçtiğini iddia etmez. Bu yaklaşım, farklı coğrafyaları evdeki malzemelerle keşfetmeyi amaçlar.'],recipe:'trabzon-kuymak'},
{id:'akdeniz-mutfak',title:'Akdeniz esintili üç malzemeli sofralar',category:'Dünya ve yöre mutfakları',image:9,desc:'Taze sebze, peynir, limon ve zeytinyağı ile sade eşleşmeler.',body:['Akdeniz çevresindeki mutfaklar çok çeşitlidir. Evde basit bir başlangıç yapmak için mevsim sebzelerini, bakliyatı ve elindeki lezzet vericileri kullanabilirsin. Üçlü eşleştirmeler ortak malzemelerden farklı tabaklar çıkarmayı kolaylaştırır.','Domates, salatalık ve beyaz peynir ile taze bir salata; nohut, limon ve zeytinyağı ile ayrı bir tabak hazırlayabilirsin. Malzemeleri eklemeden yıkamak, doğramadan önce hazırlamak işleri kolaylaştırır.','Bu tarifler farklı yemek geleneklerinden esinlenen pratik seçeneklerdir. Her ülkenin kendine özgü tarif çeşitliliğini temsil ettiğini ileri sürmezler.'],recipe:'yunanistan-salata'},
{id:'japon-pirinc',title:'Japonya esintisi: pirinç ve nori ile onigiri yaklaşımı',category:'Dünya ve yöre mutfakları',image:null,desc:'Pişmiş pirinci taşınabilir bir yemek fikrine dönüştür.',body:['Onigiri, Japon mutfağında farklı dolgularla hazırlanan pirinç topları için bilinen bir formdur. Ev tipi tarifte pirinç, konserve ton balığı ve nori ile üç malzemeli bir seçenek oluşturuyoruz.','Pirinci paketine göre pişir ve şekil verebileceğin sıcaklığa kadar soğut. Temiz ellerle küçük porsiyonlar şekillendir; ortasına süzülmüş dolguyu yerleştir. Nori yaprağını servis öncesinde sar.','Pişmiş pirinç ve balık içeren yemeği oda sıcaklığında uzun süre bekletme. Bu sade uyarlamayı tarifteki ölçülerle dene; farklı Japon tariflerini araştırmak için aşçı bağlantılarını da kullanabilirsin.'],sources:[['FoodSafety.gov — Güvenli pişirme ve soğutma','https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety']],recipe:'japonya-onigiri'},
{id:'meksika-tortilla',title:'Meksika esintisi: tortilla ile pratik tabaklar',category:'Dünya ve yöre mutfakları',image:null,desc:'Bir tortilla, pişmiş bakliyat ve peynirle hızlı bir fikir.',body:['Tortilla Meksika mutfağında farklı yemeklerin temelidir; evde az malzemeyle hızlıca katlanabilen bir tarif hazırlamak için de uygundur. Tortillanın malzeme etiketini kontrol et; mısır veya buğday temelli seçenekler farklıdır.','Pişmiş fasulyeyi hafifçe ez, peynirle birlikte tortillanın içine yerleştir. İkiye katlayıp yapışmaz tavada orta ateşte ısıt. Dolgu çok fazla olursa çevirme zorlaşabilir.','Peynir eridiğinde ve tortilla kızardığında dikkatlice çıkar. Bu basit uyarlama bütün Meksika yemeklerini temsil etmez; yeni bir mutfak kültürünü keşfetmek için başlangıç fikridir.'],recipe:'meksika-fasulye-quesadilla'},
{id:'mutfak-zamanlayici',title:'Zamanlayıcıyla pişirme adımlarını takip etmek',category:'Ekipman',image:2,desc:'Süreyi hatırlamak kolay, pişmişliği kontrol etmek esastır.',body:['Zamanlayıcı, bir tavada kısa pişirme aralığını veya fırında kontrol saatini hatırlatmak için kullanışlıdır. Mutfağın yoğunlaştığı anlarda telefon ekranına sürekli bakman gerekmez.','İlk kez yaptığın tariflerde belirtilen süreyi başlangıç olarak değerlendir. Fırın, tava, malzeme boyutu ve miktar pişirme hızını etkiler. Renk, yumuşaklık ve gereken durumlarda gıda termometresiyle pişmişliği kontrol et.','3in1Kitchen pişirme modunda adımları ilerletebilir ve kendi zamanlayıcını başlatabilirsin. Sesli okuma özelliği destekleyen tarayıcılarda ellerin doluyken yardımcı olabilir.'],sources:[['FoodSafety.gov — Güvenli iç sıcaklık kontrolü','https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety']]},
{id:'mutfak-tartisi-ilk-adim',title:'Mutfak tartısıyla üç malzemeyi doğru ölçmek',category:'Ekipman',image:null,desc:'Kabı sıfırlayarak malzemeleri birer birer tartmanın pratik yolu.',body:['Bir mutfak tartısı, özellikle un, peynir ve yulaf gibi malzemeleri tarifteki gram değerine yakın hazırlamayı kolaylaştırır. Önce tartıyı düz bir yüzeye koy; kabı yerleştirdikten sonra dara (tare) tuşuyla ekrandaki değeri sıfırla.','Bir malzemeyi ölçüp ayrı bir kaba al veya tarife göre aynı kabın içinde bırak. Sonraki malzemeyi eklemeden önce tekrar sıfırla. Böylece her miktarı ayrı takip edebilirsin.','Kaşık ve su bardağı ölçüleri malzemenin yoğunluğuna göre değişebilir; her 100 ml malzeme 100 gram değildir. Tarif gram veriyorsa doğrudan tartmayı tercih et.'],recipe:'yulaf-kakao-hurma'},
{id:'uc-malzemeli-mise-en-place',title:'Üç malzemeli tarif öncesi hazırlık düzeni',category:'Mutfak teknikleri',image:null,desc:'Pişirmeye başlamadan üç küçük hazırlık alanı oluştur.',body:['Tarifi baştan sona bir kez oku. Üç malzemeyi çalışma alanına çıkar ve miktarlarını ölç. Kullanacağın tava, bıçak veya süzgeci de önceden hazırla.','Sebzeyi doğra, tahılın paketini kontrol et, gerekiyorsa peyniri ufala. Tarifte sırasıyla kullanılan malzemeleri tezgâhta sıraya dizmek, bir adımı atlarken neyi unuttuğunu fark etmeyi kolaylaştırır.','Pişirme sırasında bir malzemeyi aramak yerine hazırlanan kaplardan sırayla al. İşin bitince tezgâhı ve ekipmanı düzenle; bir sonraki tarif için alanın hazır kalsın.'],recipe:'bulgur-domates-maydanoz'},
{id:'firin-tepsisi-tek-kat',title:'Fırın tepsisinde sebzeleri tek kat dizmek',category:'Mutfak teknikleri',image:null,desc:'Benzer boyutta parçalarla daha dengeli kızarma.',body:['Fırında sebze hazırlarken parçaları mümkün olduğunca benzer boyutta kes. Çok küçük parçalar daha erken yumuşayabilir; iri parçaların ortası daha uzun süreye ihtiyaç duyabilir.','Tarifte belirtilen yağı sebzelere ince bir tabaka halinde dağıt. Tepsiyi aşırı doldurmak yerine sebzeleri birbirinin üzerine gelmeyecek şekilde tek kat yerleştir. Böylece sıcak hava parçaların çevresinde daha rahat dolaşabilir.','Tarifteki süreyi ilk kontrol noktası olarak kullan; fırınlar farklı çalışabilir. Sebzelerin kenarlarına ve çatal ile yumuşaklığına bakarak pişirmeyi tamamla.'],recipe:'firin-karnabahar-kimyon'},
{id:'planlayici-malzemeyi-paylastir',title:'Haftalık planda ortak malzemeleri değerlendirmek',category:'Planlama ve alışveriş',image:null,desc:'Aynı malzemeyi farklı tariflerde düşünerek alışverişi sadeleştir.',body:['Önce dolabındaki malzemelerin kısa listesini çıkar. Bir malzemeyi iki farklı günün tarifinde kullanabileceğin seçenekleri belirle; örneğin limon hem tahıllı bir tabakta hem sebze eşleşmesinde yer alabilir.','Planlayıcıya tarifleri ekledikten sonra alışveriş listesini kontrol et. Aynı malzemenin miktarlarını ürünün paket boyutu ve evdeki stokunla karşılaştır. Farklı ölçü birimleri varsa otomatik toplamak yerine miktarı ayrıca kontrol et.','Alışverişe çıkmadan planının gerçekten uygun olduğundan emin ol; gerektiğinde bir tarifi değiştir. Bozulabilir gıdaları saklama talimatlarına göre değerlendir ve ihtiyaç fazlası almamaya çalış.'],recipe:'kinoa-avokado-limon'},
{id:'tahin-kivami-nasil-ayarlanir',title:'Tahinli tariflerde pürüzsüz kıvam oluşturmak',category:'Malzemeyi tanı',image:null,desc:'Tahin, limon ve sebze ezmesiyle kıvamı adım adım ayarla.',body:['Tahin bekledikçe doğal olarak ayrışabilir; ürünü kullanmadan önce kabındaki talimatlara göre karıştır. Ölçtükten sonra tarifin diğer malzemelerini hazırlamaya geç.','Kabak veya patlıcan ezmesi gibi sulu malzemelerle tahini birden karıştırmak yerine küçük porsiyonlar halinde karıştır. Limon suyu ekliyorsan önce ezmenin bir kısmına karıştırıp daha sonra tamamına yayabilirsin.','Kıvamı tadına ve tarife göre ayarla; üç ana malzeme kuralını korumak için listede olmayan yenebilir bir ek malzeme kullanma. Ürün etiketinde susam içeriğini kontrol et.'],recipe:'kabak-tahin-limon'},
{id:'bulgur-suyu-kivami',title:'Bulgurun kıvamını suyla yönetmek',category:'Mutfak teknikleri',image:null,desc:'İnce ve iri bulgurun hazırlığı için küçük bir mutfak rehberi.',body:['Bulgurun tane boyu değiştikçe suyu çekme süresi de değişir. İnce bulguru iri bulgurla aynı süre kaynatmak yerine ambalajdaki pişirme yöntemini takip et.','Tencereye malzeme eklemeden önce bulguru tart. Domates gibi sulu eşlikçiler kullanıyorsan pişirirken kıvamı izle ve gerekirse az miktarda su ilave et.','Taneler yumuşadığında tencereyi ocaktan al. Çatalla nazikçe havalandırmak, ezmeden tabaklamayı kolaylaştırır.'],recipe:'bulgur-nohut-domates'},
{id:'kinoa-hazirlik-taneler',title:'Kinoayı tane tane hazırlamak',category:'Malzemeyi tanı',image:null,desc:'Yıkamadan tabaklamaya kinoanın pratik hazırlığı.',body:['Kinoayı ince bir süzgece koyup akan su altında yıka. Küçük taneleri tutan süzgeç, malzemenin lavaboya kaçmasını önler.','Paketindeki su oranı ve süreyi esas al. Kaynama başladıktan sonra ateşi kısarak tanelerin yavaşça yumuşamasını izle.','Ilık bir kinoa tabağında bezelye ve nane ferah bir eşleşme sunar. Salata yapmak istiyorsan taneleri hafifçe havalandırarak pancar ve ufalanmış peynirle birleştir.'],recipe:'kinoa-bezelye-nane'},
{id:'pirinc-dengeli-pisirme',title:'Pilavı karıştırmadan pişirmek',category:'Mutfak teknikleri',image:null,desc:'Pirincin çeşidine göre su miktarını ve dokuyu ayarla.',body:['Pirinç çeşidini seçtikten sonra ambalajda belirtilen hazırlık talimatlarını oku; farklı pirinçlerle aynı su oranını kullanmak her zaman iyi sonuç vermeyebilir.','Pişirmeden önce pirinci süz. Bezelye veya domates gibi eşlikçilerin bıraktığı suyu da hesaba katarak tenceredeki kıvamı izle.','Pişerken sürekli karıştırmak yerine kapağı açmadan ilerlemesini bekle. Taneler tamamen yumuşadığında ocaktan al ve hemen servis et.'],recipe:'pirinc-bezelye-tereyagi'},
{id:'pirasa-katlarini-temizle',title:'Pırasanın katlarını kolayca temizlemek',category:'Malzemeyi tanı',image:null,desc:'İnce doğramadan önce katların arasını kontrol et.',body:['Pırasada toprak katların arasına saklanabilir. Kökü ve sert dış yaprakları ayırıp gövdeyi boyuna açmak iç yüzeylere ulaşmayı kolaylaştırır.','Akan su altında katları nazikçe ayırarak yıka. Ardından temiz bir kesme tahtasında benzer genişlikte ince dilimler hazırla.','Pırasa yumurtalı tabaklara hafif tat verir. Tavada önce pırasayı yumuşat; yumurtayı eklediğinde karışımın bütünüyle pişmesini bekle.'],recipe:'yumurta-pirasa-peynir'},
{id:'pancar-dilimleme-sunum',title:'Pancarla renkli bir tabak hazırlamak',category:'Malzemeyi tanı',image:null,desc:'Pancarın rengini ve yumuşak dokusunu sunumda kullan.',body:['Haşlanmış pancar, üç malzemeli salatalarda hem renk hem yumuşak bir doku sunar. Hazır haşlanmış pancarın sade olanını seçerek tarife başlayabilirsin.','Küçük küpler, tahıl salatasında kolay karışır; ince dilimler ise tabağın tabanına yayıldığında daha belirgin bir görünüm verir. Keserken ayrı bir tahta kullanmak temizliği kolaylaştırır.','Pancar, elma ve limonla çıtır ve yumuşak dokuları karşı karşıya getirir. Kinoalı bir tabakta pancarı en son karıştırarak renk dağılımını kontrol edebilirsin.'],recipe:'pancar-elma-limon'},
{id:'biber-firin-kivami',title:'Fırında biberin yumuşak kıvamı',category:'Mutfak teknikleri',image:null,desc:'Biberi kısa malzeme listeli tabaklara hazırlamanın yolu.',body:['Biberleri yıkayıp saplarını ve çekirdeklerini ayır. Parçaları benzer boyutta kesmek tepside eşit pişmelerini kolaylaştırır.','Fırın tepsisine üst üste yığmadan yerleştir. Süre, parçaların kalınlığına ve fırına göre değişir; çatal kolayca girdiğinde kıvamını kontrol et.','Fırınlanmış biberleri tahin ve limonla karıştırabilirsin. Küçük bir kâse yerine geniş bir tabakta sunmak sosun her dilime ulaşmasına yardımcı olur.'],recipe:'kirmizi-biber-tahin-limon'},
{id:'mantar-tavada-suyu',title:'Mantarın tavaya bıraktığı suyu değerlendirmek',category:'Mutfak teknikleri',image:null,desc:'Mantarın dokusunu koruyan hazırlık ve pişirme sırası.',body:['Marketten alınan yenilebilir mantarları hazırlamadan önce yüzeylerindeki görünür kiri temizle. Benzer kalınlıkta dilimlersen tavada daha eşit pişerler.','Yapışmaz tavaya fazla miktarı bir anda doldurmadan orta ateşte pişir. Mantarın bıraktığı su azaldıkça kıvamı değişir; tamamen pişmesini bekle.','Kuskusla birleştireceksen mantarı ayrı hazırlayıp kremayı sonradan ekle. Bu sıra sosun kıvamını pişirme sırasında daha rahat ayarlamana imkân verir.'],recipe:'kuskus-mantar-krema'},
{id:'avokado-ezme-ve-dilim',title:'Avokadoyu ezmeli mi, dilimlemeli mi?',category:'Malzemeyi tanı',image:null,desc:'Olgunluk ve sunuma göre iki farklı hazırlık yöntemi.',body:['Hafifçe bastırınca esneyen olgun avokadoyu ezme için değerlendirebilirsin. Çok sert meyveyi zorla kesmeye çalışmak yerine olgunlaşmasını beklemek daha uygundur.','Çekirdeği güvenli şekilde çıkarmak için yarıları ayır ve çekirdeği kaşıkla kaldır. Dilim hazırlarken eti kabuğundan kaşıkla çıkarıp tahtada kes.','Nohutla ezildiğinde dürüm dolgusu, küp doğrandığında mısır ve limonla renkli bir kâse olur. Her iki yöntemde de malzeme listesini uzatmadan dokuyla oynayabilirsin.'],recipe:'tortilla-avokado-nohut'},
{id:'taze-nane-son-dokunus',title:'Taze naneyi son dokunuş olarak kullanmak',category:'Malzemeyi tanı',image:null,desc:'Üç malzemeli tariflerde nanenin kokusu ve sunumu.',body:['Naneyi yıkadıktan sonra temiz bir bezle nazikçe kurula. Sert sapları ayırıp yaprakları kullanmak salata ve yoğurt tabaklarında daha rahat bir doku verir.','Küçük yaprakları bütün, büyük yaprakları ince kıyılmış olarak değerlendirebilirsin. Pişen tahıl tabağına naneyi ocaktan aldıktan sonra eklemeyi dene.','Nane, salatalık ve beyaz peynirle taze bir tabak oluşturur. Meyve içeceğinde ise birkaç yaprakla başlayarak kendi damak zevkine göre yoğunluğu ayarla.'],recipe:'salatalik-beyaz-peynir-nane'},
{id:'yogurt-soguk-sos-dokusu',title:'Yoğurtlu soğuk sosun dokusunu korumak',category:'Mutfak teknikleri',image:null,desc:'Haşlanmış sebzeyi yoğurtla doğru zamanda birleştir.',body:['Yoğurdun kıvamı markaya ve süzme durumuna göre değişebilir. Kâsede kaşıkla karıştırıp akışkanlığını kontrol et; gerekiyorsa bir miktar daha yoğun yoğurt kullan.','Haşlanmış sebzeyi süzmeden yoğurtla birleştirdiğinde sosun sulanması mümkündür. Bu yüzden sebzeyi iyi süz ve hafifçe ılımasını bekle.','Brokoli, yoğurt ve cevizle yumuşak ve çıtır dokuları bir araya getirebilirsin. Cevizi en son eklemek tabakta daha belirgin kalmasını sağlar.'],recipe:'brokoli-yogurt-ceviz'},
{id:'patlican-esit-parcalar',title:'Patlıcanın eşit pişmesi için kesim',category:'Mutfak teknikleri',image:null,desc:'Üç malzemeli tencere yemeklerinde boyutun önemi.',body:['Patlıcanı yıkayıp sapını ayır. Küçük ve benzer boyutta parçalar, büyük ve küçük parçaların aynı tavada farklı kıvamda kalmasını önlemeye yardımcı olur.','Zeytinyağını tavaya dağıtıp patlıcanı kısa süre çevir. Ardından domatesi ekle ve kapağı kapat; domatesin suyu sebzenin yumuşamasına yardım eder.','Süreyi saatin yanı sıra çatalla kontrol et. Patlıcanın içi sert kalmamalı; tamamen yumuşadığında tabağa al ve sıcak servis et.'],recipe:'patlican-domates-zeytinyagi'},
{id:'elma-salata-doku',title:'Elmayı salatada çıtır tutmanın yolları',category:'Malzemeyi tanı',image:null,desc:'Rende, jülyen ve küp kesimler arasında seçim yap.',body:['Elmayı yıkayıp çekirdekli bölümünü ayır. Kabukla hazırlamak istiyorsan ince kesimler, salata içinde kabuğun daha rahat yenmesini sağlar.','Rende elma yoğurtla hızlıca karışır. Jülyen kesilen elma mor lahanaya benzer biçim verirken küpler haşlanmış pancarla belirgin bir doku farkı oluşturur.','Limonlu bir tarifte elmayı doğradıktan sonra limon suyuyla karıştır. Diğer malzemeler hazır olduğunda bir araya getirip bekletmeden servis et.'],recipe:'mor-lahana-elma-limon'},
{id:'beyaz-peynir-tabaklama',title:'Beyaz peyniri üç farklı dokuda kullanmak',category:'Malzemeyi tanı',image:null,desc:'Küp, ufalama ve ezme arasında küçük bir seçim.',body:['Peynirin sertliği ve su içeriği kesim şeklini etkiler. Sert olanı küp kesmek daha kolayken yumuşak olanı çatalla ezerek ekmeğe sürebilirsin.','Haşlanmış patates ve brokolinin üzerindeki ufalanmış peynir, tek kalın dilime göre tabağa daha eşit yayılır. Sıcaklık arttığında peynirin biçimi değişebileceğinden fırında kısa süre kontrol ederek tut.','Avokado ve ekmekle ezme formu, salatalık ve nane ile küp formu deneyebilirsin. Peynirin kendine özgü tuzlu tadı varken yeni bir malzeme eklemeden tat dengesini kontrol et.'],recipe:'patates-brokoli-peynir'},
{id:'tortilla-durum-katlama',title:'Üç malzemeli dürümü düzgün katlamak',category:'Mutfak teknikleri',image:null,desc:'Dolgunun taşmasını azaltan basit katlama yöntemi.',body:['Tortillayı kuru tavada ambalaj talimatına uygun şekilde ılıtmak katlamayı kolaylaştırabilir. Fazla kurutmadan düz bir tahtaya al.','Dolguyu ortanın biraz altına, kenarlarda boşluk bırakarak yerleştir. Çok sulu dolgu kullanırken önce fazla sıvıyı süz.','Alt kenarı dolgunun üstüne doğru kaldır, yanları içe katla ve sıkmadan sar. Nohut ile avokado ezmesi bu yöntem için pratik bir dolgu örneğidir.'],recipe:'tortilla-avokado-nohut'},
{id:'kuskus-turleri-ambalaj',title:'Kuskusun türüne göre hazırlık yapmak',category:'Malzemeyi tanı',image:null,desc:'İnce taneli kuskus ve makarna benzeri kuskus aynı yöntemle hazırlanmayabilir.',body:['Kuskus adı farklı boyut ve yapıda ürünler için kullanılabilir. Ambalajdaki tanelerin görünümüne ve üreticinin hazırlama talimatına dikkat etmek en güvenilir başlangıçtır.','Bazı çeşitler sıcak suyla bekletilerek, bazıları ise tencerede haşlanarak hazırlanır. Paket talimatına uygun su ve süre kullanıp tanelerin tamamen yumuşadığını kontrol et.','Pişmiş kuskusa haşlanmış nohut ve limon ekleyerek sade bir tabak oluşturabilir veya mantarlı krema ile daha yumuşak kıvamlı bir yemek hazırlayabilirsin.'],recipe:'kuskus-nohut-limon'}
];

// Original editorial batch v4: practical techniques, no medical or weight-loss claims.
ARTICLES.push(...[
  {
    "id": "tavuk-sos-kivami",
    "title": "Üç malzemeli tavukta sosun kıvamını yönetmek",
    "category": "Mutfak teknikleri",
    "desc": "Domates ve tavukla sulu ya da koyu bir tabak hazırlama.",
    "body": [
      "Domatesin olgunluğu, doğrama boyutu ve tencerenin kapağı sosun kıvamını belirler. Küçük doğranan domates daha hızlı suyunu bırakır; geniş bir tava bu suyun daha çabuk buharlaşmasını sağlar.",
      "Tarifte domatesi önce pişirerek bir sos tabanı oluşturabilirsin. Tavuk ekleme aşamasında parçaları benzer büyüklükte kes. Tarifin iç sıcaklık kontrolünü uygula; yalnızca rengin değişmesine bakma.",
      "Kıyılmış fesleğeni son anda eklemek taze kokusunu korur. Sos fazla koyulaşırsa tencereyi ocaktan alıp kısa süre dinlendir; bir sonraki denemede domates miktarını not et."
    ],
    "recipe": "tavuk-domates-feslegen",
    "batch": "v4"
  },
  {
    "id": "tofu-kup-kesim",
    "title": "Tofuyu küp kesip dağılmadan çevirmek",
    "category": "Malzemeyi tanı",
    "desc": "Farklı tofu dokuları için basit tava hazırlığı.",
    "body": [
      "Sert tofu küp biçimini korumaya ve tavada çevrilmeye daha uygundur. Yumuşak tofu ise kaşıkla alınan tabaklarda kullanılabilir. Ambalajdaki türü ve hazırlama talimatını kontrol et.",
      "Sert tofu paketinden çıkan fazla sıvıyı döküp temiz bir bezle kurula. Küpleri benzer boyutta kes ve yapışmaz tavaya aralıklı diz. İlk yüzeyi ısınmadan sürekli karıştırmak yerine spatulayla nazikçe çevir.",
      "Soya sosunu veya domatesli karışımı son aşamada ekleyerek tofu parçalarının tüm yüzeyine lezzet dağıtabilirsin. Bir sonraki denemede küp boyutunu değiştirip dokuyu karşılaştır."
    ],
    "recipe": "tofu-domates-feslegen",
    "batch": "v4"
  },
  {
    "id": "patates-ezmesi-doku",
    "title": "Patates ezmesinde çatal mı, blender mı?",
    "category": "Mutfak teknikleri",
    "desc": "Dokusunu koruyan sade patates ezmesi.",
    "body": [
      "Patatesi doğrudan güçlü bir blenderdan geçirmek yerine haşlanmış parçaları önce çatal veya eziciyle ezmek daha kontrollü bir doku sağlar. Büyük taneler kalıyorsa küçük hareketlerle ezmeye devam et.",
      "Patatesleri benzer büyüklükte doğrayarak haşla. Yumuşadıklarında süz ve sıcaklığını çok kaybetmeden ez. Ekleyeceğin üçüncü malzeme örneğin limon suyuysa miktarı birden değil azar azar ayarla.",
      "Tahinli bir ezmede tahinin kendi yoğunluğu değişebilir. Bir tarif denemesinde tarttığın miktarı ve seçtiğin patates çeşidini kaydet. Böylece sonraki sefer daha kolay benzer bir sonuç alırsın."
    ],
    "recipe": "patates-tahin-limon",
    "batch": "v4"
  },
  {
    "id": "kabak-rende-suyu",
    "title": "Rendelenmiş kabağın fazla suyunu yönetmek",
    "category": "Mutfak teknikleri",
    "desc": "Yumurta ve makarna gibi tabaklarda kabakla daha dengeli doku.",
    "body": [
      "Kabak rendelediğinde geniş yüzeyi sayesinde su bırakır. Bu, bazı yemeklerde istenen bir sos olurken yumurtalı tariflerde karışımın gevşek kalmasına yol açabilir.",
      "Bir kabağın suyunu tarife göre yönet: yapışmaz tavada kısa süre karıştırıp fazla sıvının buharlaşmasını bekle veya süzgeçte hafifçe bastır. Yumurtayı eklemeden önce tavanın tabanında biriken fazla sıvıyı gözle kontrol et.",
      "Kabaktan çıkan sıvının tamamını otomatik olarak çöpe atmak gerekmez; tarifin kendi sosunda kullanmaya uygunsa birlikte pişirebilirsin. Aynı malzemeyi farklı kesimlerle deneyip sonucu not etmek iyi bir mutfak alışkanlığıdır."
    ],
    "recipe": "yumurta-kabak-feta",
    "batch": "v4"
  },
  {
    "id": "patlican-firin-ic",
    "title": "Patlıcanın fırından çıkan yumuşak içini kullanmak",
    "category": "Mutfak teknikleri",
    "desc": "Ezme ve yoğurtlu tabaklar için fırın tekniği.",
    "body": [
      "Patlıcanı boyuna ikiye kesmek, fırında iç kısmının kolayca yumuşamasını sağlar. Pişirme kâğıdı serilmiş bir tepsiye kesik yüzü aşağı gelecek şekilde koyarsan içi doğrudan tepsiye temas eder.",
      "Tarifin süre önerisinin yanında patlıcanın gerçekten yumuşak olup olmadığını bir çatalla kontrol et. Çeşit ve kalınlık fırın süresini değiştirebilir. Tepsiyi çıkarırken ısıya dayanıklı eldiven kullan.",
      "Ilıyan patlıcanı kaşıkla kabuğundan ayır. Yoğurtlu tabakta parçalı bir doku istersen çatalla ez, daha bütün bir sunum için kaşıkla parçalar halinde bırak."
    ],
    "recipe": "patlican-yogurt-nane",
    "batch": "v4"
  },
  {
    "id": "konserve-ton-suzme",
    "title": "Konserve ton balığını hangi tarifte nasıl süzmeli?",
    "category": "Malzemeyi tanı",
    "desc": "Dürüm ve kâselerde paket sıvısını kontrol et.",
    "body": [
      "Ton balığı konserve ürünlerde su, yağ veya farklı soslarla paketlenebilir. Tarifte yazan miktarın süzülmüş ağırlık mı yoksa toplam paket ağırlığı mı olduğunu kontrol et. Ambalajdaki içerik listesi de satın aldığın ürüne göre değişir.",
      "Dürümde fazla sıvı ekmeği yumuşatabileceğinden balığı süzgeçte bekletmek yararlıdır. Salatada parça dokusunu korumak için balığı ezmeden büyük parçalar halinde ayırabilirsin.",
      "Bir 3in1Kitchen tarifinde balık, avokado ve tortilla öneriliyorsa başka bir sos eklemek zorunlu değildir. Avokadonun olgunluğuna göre ezme kıvamı dolgunun tamamını bir araya getirir."
    ],
    "recipe": "ton-avokado-tortilla",
    "batch": "v4"
  },
  {
    "id": "beyaz-fasulye-kase",
    "title": "Haşlanmış beyaz fasulyeyi kâseye dönüştürmek",
    "category": "Malzemeyi tanı",
    "desc": "Taze, ezilmiş ve parçalı sunum seçenekleri.",
    "body": [
      "Haşlanmış fasulye, üç malzemeli salatalarda taban görevi görebilir. Hazır haşlanmış ürün kullanıyorsan ambalajını kontrol et ve tarifte belirtilen süzülmüş miktarı tart.",
      "Fasulyenin bir bölümünü çatalla ezip kalanını bütün bırakmak, aynı kâsede iki farklı doku sağlar. Avokadoya eklediğinde karışımı nazikçe çevir, olgun avokadonun tamamen kaybolmasını istemiyorsan fazla karıştırma.",
      "Taze limonun suyunu en son ekleyerek karışımın kıvamına göre hareket et. Tabağı tamamladığında hangi fasulye çeşidini kullandığını not al; iri ve küçük taneler farklı bir ağız hissi bırakır."
    ],
    "recipe": "fasulye-avokado-limon",
    "batch": "v4"
  },
  {
    "id": "nohut-avokado-ezme",
    "title": "Nohut ve avokado ezmesinde doku seçimi",
    "category": "Mutfak teknikleri",
    "desc": "Bir kâse, bir çatal ve üç malzemeyle hazırlık.",
    "body": [
      "Haşlanmış nohut ve avokadoyu ayrı ayrı hazırlamak doku kontrolünü kolaylaştırır. Nohudu süz, avokadonun çekirdeğini ve kabuğunu ayır. Çatal kullanırsan iri taneli bir ezme elde edersin.",
      "Daha pürüzsüz bir kıvam için nohutları önce ez, sonra avokadoyu ekle. Limon suyu tarifte hem tat hem kıvam oluşturur; belirtilen miktarı birkaç seferde karıştır.",
      "Ezmeni tost, sebze kâsesi veya tek başına bir atıştırmalık fikri olarak değerlendirebilirsin. Başka malzeme eklersen artık orijinal üç malzemeli tarifi değiştirdiğini not et."
    ],
    "recipe": "nohut-avokado-limon",
    "batch": "v4"
  },
  {
    "id": "mercimek-ezme-kasesi",
    "title": "Mercimekle ezme kâsesi hazırlamak",
    "category": "Mutfak teknikleri",
    "desc": "Tane dokusundan yumuşak ezmeye geçiş.",
    "body": [
      "Mercimeğin türüne göre sonuç değişir: bazı türler daha kolay dağılır, bazıları tane dokusunu korur. Pişirmeden önce ambalaj talimatına uygun şekilde yıka ve haşla.",
      "Suyla haşlanan mercimeği ezme için hazırlarken fazla suyunu süz. Çok kuru olmadığından emin olmak için önce çatalla küçük bir kısmı ez. Havucu buharda ayrı hazırlayıp mercimekle karıştırabilirsin.",
      "Limon suyunu küçük eklemelerle karıştır. Porsiyon sayısını değiştirdiğinde her ana malzemenin ölçüsünü aynı oranda artır, ancak tencere ve pişme süresini otomatik olarak aynı oranda büyütme."
    ],
    "recipe": "havuclu-mercimek-kremasi",
    "batch": "v4"
  },
  {
    "id": "kinoa-tabaklama",
    "title": "Kinoayı sıcak mı, ılık mı tabaklamalı?",
    "category": "Mutfak teknikleri",
    "desc": "Domates ve peynir gibi malzemeler için uygun zaman.",
    "body": [
      "Kinoa pişince tanelerin ayrılmasını ve fazla buharın çıkmasını beklemek salata benzeri tabaklarda işe yarar. Pirinç veya makarnadan farklı bir dokusu olabilir; paketindeki talimatı öncelikli kabul et.",
      "Sıcak bir tabakta kinoayı sebzeyle hemen karıştırabilirsin. Domates ve beyaz peynir kullanıyorsan kinoayı kısa süre ılıtıp malzemeleri daha az ezerek karıştırmak ayrı dokuların görünmesini sağlar.",
      "Tabakta üç malzemenin renk ve biçimini göstermek için kinoayı taban, domatesi küçük taneler ve beyaz peyniri iri ufalanmış parçalar halinde eklemeyi dene."
    ],
    "recipe": "kinoa-domates-feta",
    "batch": "v4"
  },
  {
    "id": "makarna-kabak-sos",
    "title": "Rendelenmiş kabakla makarnaya sos hazırlamak",
    "category": "Mutfak teknikleri",
    "desc": "Kabağın kendi nemini ve makarna suyunu birlikte kullanmak.",
    "body": [
      "Rendelenmiş kabak, kabak dilimlerinden daha kısa sürede yumuşar ve makarnanın yüzeyine kolayca tutunur. Tavaya almadan önce kabağın boyutunu ve tarifte yazan ağırlığını kontrol et.",
      "Makarnayı haşlarken tarifte belirtilen kadar işlem suyu ayır. Kabağı yapışmaz tavada pişir, makarnayı eklediğinde gerekirse ayırdığın sudan küçük miktarlarla karıştır.",
      "Limonlu bir tarifte limon suyunu son aşamada ekleyerek taze bir tat yakalayabilirsin. Tuz veya başka sos eklemeyi tercih edersen bunun üç malzemeli orijinal fikirden bir uyarlama olduğunu bil."
    ],
    "recipe": "makarna-kabak-limon",
    "batch": "v4"
  },
  {
    "id": "makarna-peynir-kivam",
    "title": "Beyaz peynirle makarna sosu oluşturmak",
    "category": "Mutfak teknikleri",
    "desc": "Ufalanan peyniri makarnanın suyuyla birleştirmek.",
    "body": [
      "Beyaz peynir, eriyen kaşar gibi uzun iplikler oluşturmak yerine ufalanıp dağılabilir. Bunu tarifin dokusu olarak benimsemek, erimeyi zorlamaktan daha iyi bir yaklaşım olabilir.",
      "Sıcak haşlanmış makarnaya küçük bir miktar ayrılmış işlem suyu ekle. Peyniri önce ufala, ardından makarnayı nazikçe karıştır. Sıvı miktarını makarnanın yüzeyini kaplayacak kadar ayarla.",
      "Köz biberli versiyonda biberi şeritler halinde bırakabilir veya küçük doğrayabilirsin. Her ikisi aynı üç malzemeyle farklı bir tabak görünümü sunar."
    ],
    "recipe": "makarna-feta-kirmizi-biber",
    "batch": "v4"
  },
  {
    "id": "tortilla-katli-tost",
    "title": "Tortillayı katlayarak tavada kızartmak",
    "category": "Mutfak teknikleri",
    "desc": "Mantarlı ve peynirli dolguyu taşırmadan ısıt.",
    "body": [
      "Bir tortilla düz olarak ısıtılıp sonra doldurulabilir veya yarısı dolgu için kullanılıp katlanabilir. İkinci yöntemde, büyük dolgu parçalarını küçültmek katlamayı kolaylaştırır.",
      "Mantar gibi sıvı bırakan malzemeleri önce tavada pişir ve fazla suyunu çektir. Peynirle birlikte tortillanın yarısına yay, kenarlardan biraz boşluk bırak.",
      "Kuru yapışmaz tavada orta ateşte her iki yüzü çevirerek ısıt. Peynirin erimesi, dış yüzeyin yanmasından önce hedeflediğin sonuçtur; gerekirse ateşi düşür."
    ],
    "recipe": "tortilla-mantar-peynir",
    "batch": "v4"
  },
  {
    "id": "tost-farkli-dokular",
    "title": "Tostta çıtır ekmek ve yumuşak dolgu dengesi",
    "category": "Mutfak teknikleri",
    "desc": "Muz ve fıstık ezmesiyle açık tost örneği.",
    "body": [
      "Ekmek dilimlerinin kalınlığını benzer seçmek kızarma süresini tahmin etmeyi kolaylaştırır. Çok ince dilimler ağır bir dolguyla daha kolay kırılabilir; kalın dilimler ise içten yumuşak kalabilir.",
      "Fıstık ezmesini kavanozdan alırken ürünün kıvamına göre karıştırıp sür. Muzu dilimle ve ekmeği kızarttıktan sonra üstüne yerleştir. Bu yöntem meyveyi tavada pişirmeden açık bir tost hazırlar.",
      "Üç malzemeli tostlarda her ürünü ayrı aşamada hazırlamak dokuları belirgin tutar. Ekmeğin rengini, muzun kesimini ve sürülen ezme miktarını not ederek kendine uygun sunumu bulabilirsin."
    ],
    "recipe": "ekmek-muz-fistik-ezmesi",
    "batch": "v4"
  },
  {
    "id": "hurma-bar-bastirma",
    "title": "Fırın kullanmadan hurma barı şekillendirmek",
    "category": "Mutfak teknikleri",
    "desc": "Kuruyemiş ve yulaf karışımını düzgün dilimle.",
    "body": [
      "Hurmalar çeşidine ve nemine göre kolay ya da zor ezilebilir. Çekirdeklerini tamamen ayırdıktan sonra küçük parçalara kesmek mutfak robotunda daha eşit sonuç sağlar.",
      "Yulaf ve bademi hurmayla karıştırırken robotu aralıklı çalıştır. Hedef tamamen un gibi bir toz değil, bastırıldığında bir arada kalabilen bir karışım olabilir.",
      "Küçük bir kaba pişirme kâğıdı serip karışımı aynı kalınlıkta bastır. Düz bir kaşığın arkasını kullanabilirsin. Şekillendirme ve dilimleme aşaması, üç malzemeli bar tarifinin en önemli kısmıdır."
    ],
    "recipe": "hurma-badem-yulaf",
    "batch": "v4"
  },
  {
    "id": "cikolata-benmari-kase",
    "title": "Benmari usulü çikolatayı kontrollü eritmek",
    "category": "Mutfak teknikleri",
    "desc": "Küçük miktardaki çikolatada nazik ısı kullanımı.",
    "body": [
      "Çikolata doğrudan yüksek ateşte kolayca dengesiz ısınabilir. Benmari için ısıya dayanıklı bir kâseyi sıcak su bulunan tencerenin üstüne yerleştir; kâsenin tabanını suya değdirme.",
      "Çikolatayı benzer boyutta küçük parçalara ayır. Eritirken spatulayla yavaşça karıştır, kâseye su ve buhar damlası kaçmasını önlemeye çalış. Eriyen çikolatayı gereksiz yere ocakta tutma.",
      "Elma dilimi gibi bir malzemeyi çikolataya batırmadan önce yüzeyinin çok ıslak olmamasını sağla. Çikolatayı kaplama olarak kullandıktan sonra badem parçalarını henüz yumuşakken serp."
    ],
    "recipe": "elmali-cikolata-badem",
    "batch": "v4"
  },
  {
    "id": "mascarpone-kase",
    "title": "Mascarpone ile soğuk tatlı kâsesi",
    "category": "Malzemeyi tanı",
    "desc": "Çilek ve çikolatayla katmanlı sunum.",
    "body": [
      "Mascarpone yumuşak ve yoğun bir süt ürünüdür. Tatlı kâsesinde bir taban oluşturabilir; hazır bir krema yapmak için başka malzemeleri otomatik olarak eklemeye gerek yoktur.",
      "Çilekleri yıkayıp saplarını ayırdıktan sonra benzer boyutta kes. Mascarponeyi kâsede kaşıkla yumuşat ve üzerine meyve dilimlerini katman halinde yerleştir.",
      "Çikolatayı iri rendeler veya ince kırarsan kâsenin üstünde farklı bir doku oluşturur. Kâse ölçüsünü porsiyon sayısına göre seç ve kullandığın ürünlerin etiketini kontrol et."
    ],
    "recipe": "cilek-mascarpone-cikolata",
    "batch": "v4"
  },
  {
    "id": "meyve-icecegi-blender",
    "title": "Meyve içeceğinde blender sıralaması",
    "category": "Ekipman",
    "desc": "Sulu ve lifli malzemeleri daha düzenli karıştır.",
    "body": [
      "Blender haznesinin kapasitesini ve sıcak sıvıya uygunluğunu üreticinin talimatından kontrol et. Soğuk meyve içeceğinde önce sıvı malzemeyi, ardından küçük doğranmış meyveleri yerleştirmek karışımı kolaylaştırabilir.",
      "Çekirdekleri, kalın kabukları ve sert sapları ayır. Havuç gibi sert bir malzemeyi önce rendelemek daha küçük parçalar sağlar. Motoru zorlamamak için cihazının önerdiği çalışma aralıklarına uy.",
      "İçeceğin süzülüp süzülmemesi hedeflediğin dokuya bağlıdır. Tarifteki miktarlarla başla, blenderdan sonra kendi kıvam tercihlerini not et."
    ],
    "recipe": "portakal-havuc-elma",
    "batch": "v4"
  },
  {
    "id": "porsiyon-olcegi-tava",
    "title": "Porsiyon büyüdüğünde aynı tavayı kullanmalı mısın?",
    "category": "Planlama ve alışveriş",
    "desc": "Ölçüleri ve ekipman kapasitesini ayrı düşün.",
    "body": [
      "Bir tarifin bir kişilik miktarını dört kişilik yapmak genellikle malzemelerin miktarını artırmayı gerektirir. Ancak aynı tava hacminin dört kat büyüdüğü anlamına gelmez. Hazırlığa başlamadan önce tava veya tepsi boyutunu değerlendir.",
      "Yapışmaz tavada fazla malzeme üst üste yığılırsa kapalı alanın nemi artabilir. Parçaları eşit boyutta kesmek ve gerekiyorsa birkaç parti halinde pişirmek daha kontrollü bir yöntemdir.",
      "Sitedeki porsiyon seçici malzeme miktarlarını ölçeklemek için bir yardımcıdır. Pişirme sürelerini aynı çarpanla artırmaz. Bir sonraki denemende kullandığın tava boyutunu ve süreyi not al."
    ],
    "recipe": "patates-sogan-peynir",
    "batch": "v4"
  },
  {
    "id": "tabak-sunumu-uc-renk",
    "title": "Üç malzemeli tabakta malzemeleri görünür kılmak",
    "category": "Sunum",
    "desc": "Renk, doku ve servis sırası ile sade bir tabak.",
    "body": [
      "Görsel sunum, tarifi değiştirmeden iyileştirilebilir. Üç malzemeyi bütünüyle karıştırmak yerine birini taban, birini parça doku ve birini son dokunuş olarak düşünebilirsin.",
      "Tabaktaki boş alan sunumu daha derli toplu gösterebilir. Brokoli, patates ve yoğurt örneğinde yoğurdu taban olarak yayabilir, iki sebzeyi üstüne farklı boyutlarda dizebilirsin.",
      "Fotoğrafını çekerken doğal ışık ve sade bir tabak seç. Gerçekten pişirdiğin yemeği paylaşman, tarifin nasıl sonuçlandığını başkalarının görmesine yardımcı olur."
    ],
    "recipe": "brokoli-patates-yogurt",
    "batch": "v4"
  }
]);

// Twenty original technique and presentation articles: editorial batch v5.
ARTICLES.push(...[
  {
    "id": "pirinc-nori-sekillendirme",
    "title": "Pirincin şeklini koruyan nori lokmaları",
    "category": "Mutfak teknikleri",
    "desc": "Üç malzemeyle küçük ve taşınabilir lokmalar hazırlama.",
    "body": [
      "Pirinç seçimi ve kıvamı lokmanın şeklini belirler. Paketin pişirme talimatıyla başla; taneleri bir arada tutacak kadar yumuşak ama ezilecek kadar sulu olmayan bir kıvam hedefle.",
      "Pişmiş pirinci çok sıkıştırmak dokusunu ağırlaştırabilir. Hafifçe nemlendirilmiş temiz ellerle küçük porsiyonlar halinde şekillendirmek, büyük bir kütleye göre daha kolaydır.",
      "Nori yaprağı nemle yumuşar. Lokmayı hazırladıktan sonra nori parçalarını ekleyerek çıtır kısımları koruyabilirsin. Yumurtayı ayrı pişirip eşit dağıt."
    ],
    "recipe": "pirinc-nori-yumurta",
    "batch": "v5"
  },
  {
    "id": "mantarin-suyunu-cektirmek",
    "title": "Mantarı sosun içinde sulandırmadan pişirmek",
    "category": "Mutfak teknikleri",
    "desc": "Tava boyutu ve dilim kalınlığı ile kontrollü sonuç.",
    "body": [
      "Mantarın doğal suyu, pişirmenin ilk kısmında tavada birikebilir. Dilimleri eşit tut ve çok küçük bir tavaya sıkıştırma; geniş yüzey sıvının buharlaşmasına yardımcı olur.",
      "Soya sosu veya makarna sosunu mantar suyunun büyük bölümü çekildikten sonra eklemeyi dene. Böylece hazır sosun kıvamını gözlemlemek ve kontrol etmek daha kolay olur.",
      "Yapışmaz tava kullanıyorsan üreticinin önerdiği ısıyı aşma. Mantar küçüldüğünde yapı ve rengini gözlemle, tarifinde belirtilen diğer malzemeyi ekle."
    ],
    "recipe": "pirinc-mantar-soya",
    "batch": "v5"
  },
  {
    "id": "yumurtayi-pirince-eklemek",
    "title": "Yumurta ve pirinci aynı tabakta birleştirmek",
    "category": "Mutfak teknikleri",
    "desc": "Karışım sırasıyla iki dokuyu koru.",
    "body": [
      "Yumurtayı doğrudan pirincin üzerine kırmak yerine önce ayrı bir bölümde çırpıp pişirmek, yumurta parçalarının kıvamını görmeni sağlar. Tamamen katılaşan yumurta daha sonra pirince eklenebilir.",
      "Pişmiş pirinçte topaklar oluştuysa ezmek yerine spatulayla hafifçe aç. Haşlanmış bezelyeyi süzüp en son ilave etmek tane yapısını korur.",
      "Bir porsiyonu büyütürken tavayı çok doldurmamaya çalış. Birkaç küçük parti hazırlamak, özellikle küçük bir yapışmaz tavada hareket alanı sağlar."
    ],
    "recipe": "pirinc-bezelye-yumurta",
    "batch": "v5"
  },
  {
    "id": "rendelenmis-kabak-dokusu",
    "title": "Rendelenmiş kabağın fazla nemini yönetmek",
    "category": "Mutfak teknikleri",
    "desc": "Pirinç ve makarnayı sulandırmadan kabak ekleme.",
    "body": [
      "Kabak rendelendikten sonra tavanın yüzeyine ince bir tabaka halinde yayıldığında çıkan sıvıyı gözlemlemek kolaylaşır. Kapağı açık bırakmak buharlaşmayı hızlandırabilir.",
      "Kabağı tamamen kurutmaya çalışma; amaç sebzenin kendine özgü yumuşaklığını koruyarak tabaktaki serbest sıvıyı azaltmaktır.",
      "Pirinç veya makarnayı kabağın içine en sonunda ekle. Doğal suyun bir bölümü kalmışsa bunu sos kıvamına katkı olarak kullanabilirsin."
    ],
    "recipe": "pirinc-kabak-peynir",
    "batch": "v5"
  },
  {
    "id": "kinoa-renkli-taneler",
    "title": "Kinoayı hazırlarken süzgeç seçimi neden önemli?",
    "category": "Mutfak teknikleri",
    "desc": "Küçük taneleri kaybetmeden durulama ve servis.",
    "body": [
      "Kinoa taneleri geniş delikli sıradan bir süzgeçten geçebilir. İnce gözenekli süzgeç kullanarak paketin önerdiği durulama işlemini yapabilirsin.",
      "Pişirme sıvısının miktarında başka bir tahıldan ezberlediğin oranı değil, elindeki ürünün ambalajındaki tarifi esas al. Ürün ve tane yapısı farklı sonuç verebilir.",
      "Piştikten sonra kinoayı hafifçe kabart ve sebzelerle karıştır. Pancar gibi renkli malzemeleri üst katmanda bırakmak sunumdaki renk ayrımını korur."
    ],
    "recipe": "kinoa-pancar-tahin",
    "batch": "v5"
  },
  {
    "id": "ceviz-kinoa-dokusu",
    "title": "Kinoada çıtır ve yumuşak dokuyu dengelemek",
    "category": "Sunum",
    "desc": "Tek tahıl kasesinde üç ayrı doku.",
    "body": [
      "Tahin ve yoğurt gibi kremamsı öğeler yerine ceviz kullandığında, tane dokusuna çıtır bir kontrast ekleyebilirsin. Cevizi çok ince öğütmek yerine iri parçalar halinde kırmayı dene.",
      "Havucu eşit küçük küplere ayırıp buharda yumuşatmak, tanelerle benzer ölçekte parçalar oluşturur. Pişirme süresini boyuta göre gözlemle.",
      "Kinoayı bir tabağa yay, havucu karıştır ve cevizleri en son ekle. Böylece sunumda üç malzeme de ayrı ayrı görülebilir."
    ],
    "recipe": "kinoa-havuc-ceviz",
    "batch": "v5"
  },
  {
    "id": "naneli-bulgur-sunum",
    "title": "Taze nane ile bulgurun aromasını öne çıkarmak",
    "category": "Malzemeyi tanı",
    "desc": "Yeşil yaprakların tabaktaki rolü.",
    "body": [
      "Taze nane küçük bir miktarla bile belirgin bir aroma sağlar. Yaprakları yıkayıp kurut ve sert sapları ayır; ihtiyacın olan kadarını ince kıy.",
      "Nane yapraklarını uzun süre ısıtmak yerine pişmesi bitmiş bulgura ilave etmek, taze kokuyu daha belirgin bırakabilir.",
      "Kabaklı bulgurda ikinci bir sos eklemek zorunda değilsin. İyi pişmiş kabağın nemi ve nanenin kokusu üç malzemeli tarifte bütünlüğü sağlar."
    ],
    "recipe": "bulgur-kabak-nane",
    "batch": "v5"
  },
  {
    "id": "kus-kus-turleri",
    "title": "Kuskus paketlerinin neden farklı pişirme talimatı var?",
    "category": "Malzemeyi tanı",
    "desc": "İnce taneli ve iri taneli ürünleri ayırt et.",
    "body": [
      "Marketlerde kuskus adıyla farklı boy ve yapıda ürünler bulunabilir. Bazıları sıcak suyla bekletilirken bazıları makarna gibi haşlanmaya ihtiyaç duyabilir.",
      "Bu nedenle ölçülü işlem suyu miktarı ve süre için paketin üzerinde yazan talimatı kontrol et. Benzer görünüme sahip ürünlerin aynı şekilde pişeceğini varsayma.",
      "Kuskus hazır olduğunda çatalla hafifçe kabart ve mısır ya da köz biber gibi tarifte bulunan diğer malzemeleri ekle."
    ],
    "recipe": "kuskus-misir-limon",
    "batch": "v5"
  },
  {
    "id": "makarna-haslama-suyu",
    "title": "Makarna haşlama suyunu tarifte nasıl kullanabiliriz?",
    "category": "Mutfak teknikleri",
    "desc": "Sosun kıvamını az işlem suyuyla ayarlamak.",
    "body": [
      "Makarna süzülmeden önce küçük bir miktar haşlama suyunu ayırmak, yemeğin son aşamasında kıvamı ayarlamana yardımcı olabilir. Tüm suyu sosun içine dökmek gerekmez.",
      "Ispanak ve beyaz peynirli makarnada önce ıspanak suyunu çektir, ardından süzülmüş makarnayı ekle. Peynirle birleşim çok kuru kalırsa ayırdığın sudan azar azar ilave et.",
      "Sitemizde sadece pişirme ve haşlama için kullanılan işlem suyu üç ana malzeme sayısına eklenmez. Ancak tarife yeni bir yağ, baharat veya sos eklemek farklı bir malzeme seçimidir."
    ],
    "recipe": "makarna-ispanak-beyaz-peynir",
    "batch": "v5"
  },
  {
    "id": "hazir-sos-uc-malzeme",
    "title": "Üç malzemeli tarifte hazır makarna sosunu kullanmak",
    "category": "Malzemeyi tanı",
    "desc": "Bileşik ürünleri tek girdi olarak anlamak.",
    "body": [
      "Hazır makarna sosu bir ürün olarak tarif listesinde yer alabilir, fakat ambalajının kendi içinde birden fazla bileşen bulunabilir. Bu nedenle üç malzeme kavramı üç mutfak girdisini ifade eder.",
      "Ürünün içeriğini ve alerjen etiketlerini kontrol et. Farklı soslar farklı yoğunluk ve tuzlulukta olabilir; tarife doğrudan başka bir ek malzeme koymadan önce tadına ve dokusuna dikkat et.",
      "Mantarlı makarnada önce mantarı pişirip sosu sonra eklemek, ürünün kıvamını daha doğru değerlendirmene yardımcı olur."
    ],
    "recipe": "makarna-sos-mantar",
    "batch": "v5"
  },
  {
    "id": "pancar-yogurt-renkleri",
    "title": "Pancar ve yoğurt aynı tabakta nasıl görünür?",
    "category": "Sunum",
    "desc": "Renk ve dokuyu karıştırma sırasında kontrol et.",
    "body": [
      "Haşlanmış pancarın rengi yoğurdu hızlı biçimde renklendirir. Tek tonlu pembe bir tabak istiyorsan malzemeleri iyice karıştır; renklerin ayrı durmasını istiyorsan karıştırmayı sınırlı tut.",
      "Mercimek tanelerini parçalayıp ezmemek için geniş bir kaşıkla nazikçe harmanla. Pancar parçalarını eşit küplere ayırmak düzenli bir görünüm sağlar.",
      "Fotoğraf çekmek için tabağa yeni malzeme eklemek gerekmez. İçindeki üç ana malzemeden birkaç parçayı görünür şekilde en üste ayırabilirsin."
    ],
    "recipe": "mercimek-pancar-yogurt",
    "batch": "v5"
  },
  {
    "id": "nohut-karnabahar-tabagi",
    "title": "Nohut ve karnabaharı aynı tabakta pişirme",
    "category": "Mutfak teknikleri",
    "desc": "İki farklı dokuyu hazırlama sırasına göre birleştir.",
    "body": [
      "Haşlanmış nohut zaten yumuşak, karnabahar ise pişirme gerektiren bir malzemedir. Önce karnabaharı küçük çiçeklere ayırıp buharda yumuşat, nohudu son aşamada ekle.",
      "Nohudu süzdükten sonra sebzeyle ısıtmak iki malzemenin birbiriyle uyumlu bir sıcaklığa ulaşmasını kolaylaştırır. Kimyonu azar azar ilave ederek aromanın baskınlaşmasını önleyebilirsin.",
      "Karnabahar çiçeklerini tamamen ezilmeden pişirmek tabakta doku çeşitliliği sağlar. Porsiyonları eşit dağıtmak için nohut ve karnabaharı ayrı ayrı gözlemle."
    ],
    "recipe": "nohut-karnabahar-kimyon",
    "batch": "v5"
  },
  {
    "id": "tahin-gezdirme-teknigi",
    "title": "Tahini tabakta sos gibi kullanmak",
    "category": "Mutfak teknikleri",
    "desc": "Kıvamı ve dağılımı doğru ayarlama.",
    "body": [
      "Tahin kavanozunda beklerken yağ ve yoğun kısım ayrılabilir. Temiz bir kaşıkla karıştırıp homojen kıvam sağladıktan sonra tarife belirtilen miktarı ölç.",
      "Sıcak sebzenin üzerine geniş bir tabaka halinde dökmek yerine ince şeritler halinde gezdirmeyi dene. Böylece her lokmada tahin miktarını kontrol edebilirsin.",
      "Nohut ve ıspanak örneğinde tahin son dokunuştur; başka bir sos eklemeden kremsi doku sağlar. Susam alerjisi olanlar tahin içeren tarifleri değerlendirmemelidir."
    ],
    "recipe": "nohut-ispanak-tahin",
    "batch": "v5"
  },
  {
    "id": "fasulye-salata-katlama",
    "title": "Fasulye salatasını ezmeden karıştırmak",
    "category": "Mutfak teknikleri",
    "desc": "Haşlanmış bakliyatta bütün tane görünümünü koru.",
    "body": [
      "Haşlanmış fasulyeyi süzdüğünde fazla sıvının salata dibinde birikmesini engelleyebilirsin. Aynı işlemi haşlanmış mısırla da yapmak tanelerin görünümünü korur.",
      "Domatesi çok küçük doğramak, fazla su çıkmasına neden olabilir. Fasulye tanelerine yakın boyutta küplerle başlamak iyi bir sunum sağlar.",
      "Derin bir kasede geniş bir kaşıkla dipten yukarı hareket ederek karıştır. Birkaç hareket genellikle malzemeleri dağıtmaya yeterlidir."
    ],
    "recipe": "fasulye-misir-domates",
    "batch": "v5"
  },
  {
    "id": "tofu-suzme",
    "title": "Tofuyu küp doğramadan önce süzmek",
    "category": "Malzemeyi tanı",
    "desc": "Tofu türleri ve tava dokusu.",
    "body": [
      "Tofunun türü ve nem oranı doğrama şeklini etkileyebilir. Sert tofu küp kesmeye uygun olabilirken daha yumuşak türler tavada kolay parçalanabilir; ambalajındaki kullanım önerisini kontrol et.",
      "Fazla sıvıyı almak için temiz bir bez veya kağıtla yüzeyini nazikçe kurula. Küpleri küçük ama eşit keserek pişirme sırasında aynı ölçüde hareket ettir.",
      "Mantarı önce pişirip tofu ve soya sosunu son aşamaya bırakmak, küpleri gereksiz yere karıştırmadan ısıtma imkanı sağlar."
    ],
    "recipe": "tofu-mantar-soya",
    "batch": "v5"
  },
  {
    "id": "hindistan-cevizi-sutu-sos",
    "title": "Hindistan cevizi sütüyle üç malzemeli sos",
    "category": "Malzemeyi tanı",
    "desc": "Kıvam ve baharatın tabakta dengesi.",
    "body": [
      "Hindistan cevizi sütü ürünleri farklı yoğunluklarda satılabilir. Ambalajdaki içeriği ve kıvamı kontrol et; içecek olarak satılan ürün ile yemeklik ürün her tarifte aynı sonucu vermez.",
      "Zerdeçal gibi renkli bir baharatı önce sütün bir kısmına karıştırmak topakların dağılmasını kolaylaştırır. Sosu kısık ateşte tutarak kıvamını gözlemle.",
      "Tofu küplerini ekledikten sonra nazik hareketlerle karıştır. Üç malzemeli yapıyı korumak için tarife farklı bir sos veya garnitür eklemek zorunda değilsin."
    ],
    "recipe": "tofu-hindistan-cevizi-kurkuma",
    "batch": "v5"
  },
  {
    "id": "pirasa-yikama-dilim",
    "title": "Pırasayı katları arasında kum kalmadan hazırlamak",
    "category": "Mutfak teknikleri",
    "desc": "Katmanları açarak yıkama ve eşit dilimleme.",
    "body": [
      "Pırasa kat kat yapısı nedeniyle dış yüzeyi temiz görünse bile yapraklarının arasında toprak barındırabilir. Kök ve sert kısımları ayırıp katları açarak su altında yıka.",
      "İnce ve eşit dilimler, yapışmaz tavada daha düzenli yumuşamaya yardımcı olur. Pırasayı yumurtadan önce tavada hazırlamak pişme süresi farkını yönetmeni sağlar.",
      "Yumurta ve peyniri en son ekle. Pırasa iyice yumuşadığında karışımın kıvamını gözlemleyip yumurta tamamen pişene kadar bekle."
    ],
    "recipe": "kasarli-pirasa-yumurta",
    "batch": "v5"
  },
  {
    "id": "tortilla-katlama-pratik",
    "title": "Tortillayı yırtmadan katlamak",
    "category": "Mutfak teknikleri",
    "desc": "Dolguyu ve katlama yerini doğru ayarla.",
    "body": [
      "Tortillayı kısa süre kuru tavada ılıtmak, ürünün esnekliğini artırabilir. Çok uzun ısıtmak ise kenarlarını sertleştirebilir; ambalajdaki tavsiyeye dikkat et.",
      "Yumurtalı peynirli içi merkezde bırak ve tortillanın kenarlarında katlamak için boşluk oluştur. Gereğinden fazla dolgu kullanmak katlama sırasında yırtılmaya neden olabilir.",
      "Katladığın tortillayı kapanan kenarı aşağı gelecek şekilde kısaca ısıtabilirsin. Peyniri eritmek için tarife yeni yağ veya sos eklemen gerekmez."
    ],
    "recipe": "tortilla-yumurta-peynir",
    "batch": "v5"
  },
  {
    "id": "armut-cikolata-kaplama",
    "title": "Meyvenin üzerine çikolata gezdirirken nelere dikkat etmeli?",
    "category": "Mutfak teknikleri",
    "desc": "Çikolata ve meyvenin dokusunu koruma.",
    "body": [
      "Armudu yıkadıktan sonra yüzeyindeki fazla suyu al. Çikolatanın meyve yüzeyine daha kontrollü dağılması için dilimleri eşit kalınlıkta kes.",
      "Çikolatayı benmari usulü eritirken suyun çikolata kabına girmemesine dikkat et. Kabın sıcaklığını aşırı yükseltmeden karıştırarak erimesini sağla.",
      "Eriyen çikolatayı küçük miktarlarda meyvenin üzerine gezdir ve tarife dahil olan cevizi ekle. Sertleşme süresi kullanılan çikolataya ve ortam sıcaklığına göre değişebilir."
    ],
    "recipe": "armut-cikolata-ceviz",
    "batch": "v5"
  },
  {
    "id": "meyve-blender-doku",
    "title": "Ananas ve portakal içeceğinde lifli dokuyu yönetmek",
    "category": "Mutfak teknikleri",
    "desc": "Meyve parçalarını ve sıvıyı uygun sırayla birleştir.",
    "body": [
      "Ananasın kabuğunu temizleyip lifli ve sert kısımlarını ayır. Küçük parçalar kesmek, özellikle güç kapasitesi sınırlı bir blenderda işlemi kolaylaştırır.",
      "Portakal suyunu hazneye önce koyup ananas ve az miktarda zencefili üzerine ekle. Zencefilin aromasını baskın bulmamak için tarife yazılan miktardan başla.",
      "Blenderın üretici tarafından bildirilen süre ve doluluk sınırlarına uy. İçeceğin dokusu tercihine göre pürüzsüz veya hafif lifli kalabilir."
    ],
    "recipe": "ananas-portakal-zencefil",
    "batch": "v5"
  }
]);

ARTICLES.push(...[
  {
    "id": "armut-yelpazesi",
    "title": "Armut dilimlerini koparmadan yelpaze gibi açmak",
    "desc": "Olgunluk, kesim yönü ve tahinin kıvamı sunumu nasıl değiştirir?",
    "category": "Mutfak teknikleri",
    "body": [
      "Sapın hemen altı hafifçe esneyen ve gövdesi hâlâ diri bir armut seç. Çok yumuşak bir armudun dilimleri yana bastırdığında ezilir. Böyle bir meyveyi küp kesip aynı malzemelerle kasede sunabilirsin.",
      "Armudu ikiye bölüp çekirdekleri kaşıkla çıkar. Kesik yüzeyi tahtaya oturt. Sap tarafında yaklaşık bir santimlik bölümü bütün bırakarak diğer uca doğru paralel kesikler aç.",
      "Armudu geniş bir spatulayla tabağa taşı. Dilimleri geniş uçtan hafifçe yana it. Tahini kavanozun dibinden başlayarak karıştırırsan ilk kaşıkta yalnızca yüzeydeki yağ gelmez. Tahini ince gezdir ve fıstığı dilimlerin arasına serpiştir."
    ],
    "recipe": "tahinli-fistikli-armut",
    "batch": "v6"
  },
  {
    "id": "pancar-yogurt-desen",
    "title": "Yoğurtlu pancarda iki tonlu desen nasıl yapılır?",
    "desc": "Pancarın suyunu ve karıştırma sırasını kullanarak tek kasede iki ayrı ton oluştur.",
    "category": "Mutfak teknikleri",
    "body": [
      "Rendelenmiş pancarı süzgeçte birkaç dakika beklet. Altına bir kase koyarak suyunu ayır. Yoğurdun yüzeyinde biriken sıvıyı da ayrı tut. Böylece karışımın son kıvamını seçmek kolaylaşır.",
      "Kimyonu önce sade yoğurda karıştır. Pancarın büyük bölümünü ekleyip eşit pembe bir taban hazırla. Kaşıkla çizdiğin iz hemen kapanıyorsa ayırdığın sıvıyı geri ekleme.",
      "Kalan pancarı üç küçük küme halinde yüzeye bırak. Kaşığın sapıyla kümelerin içinden tek seferde geç. Fazla karıştırırsan renkler birleşir. Daha keskin çizgiler için ayırdığın pancar suyundan birkaç damlayı en son kullan."
    ],
    "recipe": "kimyonlu-pancar-ezmesi",
    "batch": "v6"
  },
  {
    "id": "brokoli-sapini-degerlendir",
    "title": "Brokolinin sapı ve çiçeği aynı anda nasıl pişer?",
    "desc": "Sapın sert dış kısmını ayırıp kesim kalınlığıyla pişme süresini dengele.",
    "category": "Mutfak teknikleri",
    "body": [
      "Brokolinin kesik ucundan ince bir parça al. Sapın dış çeperinde iplik gibi sert lifler görüyorsan soyacakla bu katmanı kaldır. Ortada daha açık renkli ve kolay kesilen bölüm kalır.",
      "Sapı birkaç milimetrelik ince dilimlere ayır. Çiçeklerin iri olanlarını sapından ikiye böl. Buhar sepetine önce sapları, üstüne çiçekleri yerleştir ve buharın dolaşması için aralık bırak.",
      "En kalın sap dilimiyle bir çiçeğin birleşme yerine çatalla ayrı ayrı bak. Çiçekler istediğin kıvama önce geldiyse onları tabağa alıp saplara biraz daha süre ver. Bademi buhardan uzak tutarak servis anında eklersen çıtırlığını korur."
    ],
    "recipe": "bademli-limonlu-brokoli",
    "batch": "v6"
  },
  {
    "id": "kabak-corbasi-kivami",
    "title": "Bal kabağı çorbasında kıvamı kaşıkla ayarlamak",
    "desc": "Lifli ya da sulu çıkan kabaklarda Hindistan cevizi sütünü ne zaman eklemeli?",
    "category": "Mutfak teknikleri",
    "body": [
      "Bir parça pişmiş kabağı çatalla tabağa bastır. Ortasında sert bir çekirdek kalıyorsa birkaç dakika daha buharda pişir. Sert parçalar sonradan çırpıcıyla kolayca dağılmaz.",
      "Kabağı ezip tencerenin bir kenarına doğru it. Dipte sıvı birikiyorsa sütü eklemeden önce kısa süre karıştırarak fazla nemin uçmasını bekle. Hindistan cevizi sütünü kendi kabında iyice karıştır.",
      "Sütü birkaç seferde ekle. Kaşığı çorbaya daldırıp kaldırdığında arkasında ince ve düzgün bir tabaka kalması akışkan bir kıvama işaret eder. Sütün tamamını ekledikten sonra çorba fazla inceyse kapağı açık tutarak kısık ateşte biraz daha çektir."
    ],
    "recipe": "zencefilli-kabak-corbasi",
    "batch": "v6"
  },
  {
    "id": "bezelyeyi-iki-dokuda-kullanmak",
    "title": "Bir avuç bezelyeden hem sos hem tane elde etmek",
    "desc": "Bezelyenin bir bölümünü ezerek makarna üzerinde tutunan bir katman oluştur.",
    "category": "Mutfak teknikleri",
    "body": [
      "Bezelyeyi haşladıktan sonra bir taneyi çatalla kontrol et. İç kısmı kolayca eziliyor ve kabuk ayrılıyorsa sos için uygun kıvama gelmiştir. Bezelyeleri süzüp henüz sıcakken ikiye ayır.",
      "Bir yarısını geniş ve sığ bir tabakta çatalla merkezden kenarlara doğru bastırarak ez. Küçük kabuk parçaları kalabilir. Makarnanın oluklarına yerleşen bu pütürlü doku, her lokmaya bezelye tadı taşır.",
      "Önce ezmeyi sıcak makarnayla karıştır. Ardından bütün bezelyeleri ekle ve kaşıkla alttan üste katla. Ufalanmış beyaz peyniri tencereyi ocaktan aldıktan sonra serpersen parçalar tabakta daha belirgin kalır."
    ],
    "recipe": "bezelyeli-peynirli-makarna",
    "batch": "v6"
  },
  {
    "id": "mor-lahana-ince-kesim",
    "title": "Mor lahana salatasında sertliği kesimle azaltmak",
    "desc": "Portakalın suyunu ve dilimlerini farklı aşamalarda kullanarak dokuyu koru.",
    "category": "Mutfak teknikleri",
    "body": [
      "Lahanadan bir kama ayır ve sert beyaz göbeği çıkar. Kesik yüzeyi tahtaya oturt. Geniş yaprakları birkaç kat üst üste serip ince şeritler halinde kıymak, kalın damarları da küçük parçalara böler.",
      "Portakal suyunu lahanaya ekledikten sonra şeritleri parmak uçlarınla hafifçe ov. Bir şeridi ikiye katladığında kırılmadan bükülüyor ve bıraktığında biraz açılıyorsa hâlâ diri bir dokusu vardır.",
      "Portakal dilimlerini ovma işleminden sonra kat. Böylece parçalar ezilip kasenin dibinde fazla su bırakmaz. Salatayı önceden hazırlıyorsan susamı ayrı tut ve sofraya götürürken üzerine serp."
    ],
    "recipe": "mor-lahana-portakal-susam",
    "batch": "v6"
  }
]);

ARTICLES.push(
 {batch:'v7',id:'karnabahari-dilimlemek',category:'Mutfak teknikleri',recipe:'tahinli-karnabahar-dilimleri',
 title:'Karnabahar dilimlerini bir arada tutan kesim',desc:'Sapı nereden kesmeli, kenardan kopan çiçekleri ne zaman pişirmeli?',
 body:[
 'Karnabaharın dış yapraklarını ayır. Sapın yalnızca kuru ucunu al ve sebzeyi kesme tahtasına düz oturt. Ortadaki sert gövdeyi baştan oyarsan bıçağın ilk geçişinde çiçekler birbirinden ayrılır.',
 'Önce tam ortadan ikiye böl. Her yarımın düz kesitinden başlayarak iki parmak kadar içeriden, gövdeyi de içine alan bir dilim çıkar. Başın büyüklüğüne göre yalnızca iki geniş parça elde edebilirsin. Kenardaki küçük dalları aynı boyda çiçeklere ayır.',
 'Geniş dilimleri buhar sepetinin tabanına koy. Küçük çiçekleri birkaç dakika sonra ekle. Çatalı çiçeğe batırmak yanıltıcı olabilir. En kalın sapı kontrol et ve dilimleri geniş bir spatulayla kaldır. Kopan çiçekler tabağın boşluklarını doldurur.'
 ]},
 {batch:'v7',id:'portakal-zarlarini-ayirma',category:'Mutfak teknikleri',recipe:'pancar-portakal-ceviz',
 title:'Portakalı salata için zarsız dilimlemek',desc:'Pancar salatasında düzgün portakal dilimleri ve ayrıca sos için meyve suyu elde et.',
 body:[
 'Yıkanmış portakalın altından ve üstünden ince birer kapak kes. Meyveyi düz yüzeylerinden birinin üzerine oturt. Bıçağı yukarıdan aşağıya meyvenin eğrisini izleyerek yürüt. Beyaz kısmı ince şeritler halinde alırsan etli bölümün ne kadarını kestiğini görebilirsin.',
 'Soyulmuş portakalı kesme tahtasında tut. İki dilim arasındaki ince çizgiyi bul. Çizginin hemen yanından merkeze doğru kes, sonra aynı dilimin öteki yanından ikinci kesiyi yap. Aradaki parçayı kaşıkla çıkarıp bir kâseye aktar.',
 'Son dilimden sonra elinde kalan zarları ayrı bir kâseye sık. Biriken suyu önce pancarlara gezdir. Portakal parçalarını en son yerleştirirsen açık renkleri daha uzun süre seçilir. Cevizi servis ederken eklemek de çıtırtısını korur.'
 ]},
 {batch:'v7',id:'firin-elma-dolgusu',category:'Mutfak teknikleri',recipe:'findikli-uzumlu-elma',
 title:'Fırında elmanın dolgusu neden erken kızarır?',desc:'Elmanın sertliğine göre dolgu zamanını ayarla ve kuru üzümü fazla kurutmadan pişir.',
 body:[
 'Yarım elmanın kalın gövdesi yumuşayana kadar üstteki kuru üzüm ve kırık fındık uzun süre doğrudan ısı alır. Meyve diri ve iri olduğunda önce boş yarımları fırına vermek, iki kısmın farklı pişme sürelerini yönetmeyi kolaylaştırır.',
 'Çekirdek yuvasını kaşıkla genişletirken tabanda meyve eti bırak. Yarım elma sallanıyorsa altından çok ince bir parça keserek dengeli durmasını sağla. Küçük bir kap da yarımların yana devrilmesini önler.',
 'İlk pişirmeden sonra yuvanın kenarına çatal batır. Kenar hafifçe esnemeye başladığında dolguyu paylaştır. Üzümleri fındığın arasına bastır ve dışarı taşanları içeri al. Son kontrolde çatalı en kalın yere batır. Elma yumuşamışsa kabı çıkar.'
 ]},
 {batch:'v7',id:'havuc-portakal-suyu-cektirme',category:'Mutfak teknikleri',recipe:'portakalli-zencefilli-havuc',
 title:'Portakal suyunu havucun üzerinde ince bir sosa dönüştürmek',desc:'Tavanın genişliği ve kapağı açtığın an, havucun dokusunu ve sosun kıvamını birlikte belirler.',
 body:[
 'Bir havucu verev keserken bıçağın açısını sabit tut. Dilimlerin boyu değişse de kalınlıkları birbirine yakın olsun. Tavaya tek sıra dizdikten sonra aralarda geniş boşluklar kalıyorsa daha küçük bir tava seç. Çok geniş yüzeyde meyve suyu hızla buharlaşır.',
 'İlk aşamada kapağı kapalı tut. Buhar, üstte kalan yüzeyleri de yumuşatır. Çatalın ucu kalın bir dilime hafif dirençle giriyorsa kapağı açma zamanı gelmiştir. Havuç hâlâ sertse sıvı tükenmeden ateşi kıs ve kapalı pişirmeye devam et.',
 'Son aşamada tavayı hafifçe eğ. Sıvı hemen bir köşeye akıyorsa biraz daha çektir. Dilimlere parlak bir tabaka gibi tutunmaya başladığında ocaktan al. Tavada kalan ısıyla sos koyulaşmaya devam edeceği için tamamen kurumasını bekleme.'
 ]});
