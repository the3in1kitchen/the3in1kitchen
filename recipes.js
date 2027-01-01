// All recipes contain three listed ingredients. Water used only for boiling is not included.
const INGREDIENTS = {
 egg:['Yumurta','Egg','yumurtalar','eggs'], cheese:['Peynir','Cheese','kaşar','kaşar peyniri','cheddar'], tomato:['Domates','Tomato','domatesler','tomatoes'],
 chocolate:['Çikolata','Chocolate','bitter çikolata','dark chocolate'], flour:['Un','Flour','buğday unu','wheat flour'], pasta:['Makarna','Pasta','spagetti','spaghetti'],
 basil:['Fesleğen','Basil'], potato:['Patates','Potato','potatoes'], oil:['Zeytinyağı','Olive oil','yağ','sıvı yağ','oil'], salt:['Tuz','Salt'],
 banana:['Muz','Banana','bananas'], yogurt:['Yoğurt','Yogurt','süzme yoğurt','yoghurt'], honey:['Bal','Honey'], oats:['Yulaf','Oats','yulaf ezmesi','rolled oats'],
 apple:['Elma','Apple','apples'], cinnamon:['Tarçın','Cinnamon'], peanutbutter:['Fıstık ezmesi','Peanut butter','yer fıstığı ezmesi'], bread:['Ekmek','Bread','tost ekmeği'],
 avocado:['Avokado','Avocado'], lemon:['Limon','Lemon','limon suyu','lemon juice'], cucumber:['Salatalık','Cucumber'], chickpea:['Nohut','Chickpeas','haşlanmış nohut','chickpea'],
 carrot:['Havuç','Carrot','carrots'], zucchini:['Kabak','Zucchini','courgette'], butter:['Tereyağı','Butter'], rice:['Pirinç','Rice'], mushroom:['Mantar','Mushroom','mushrooms'],
 spinach:['Ispanak','Spinach'], strawberry:['Çilek','Strawberry','strawberries'], milk:['Süt','Milk'], dates:['Hurma','Dates','date'], cocoa:['Kakao','Cocoa','cocoa powder'],
 lentil:['Mercimek','Lentils','kırmızı mercimek','red lentils'], onion:['Soğan','Onion','onions'], vanilla:['Vanilya','Vanilla'], coconut:['Hindistan cevizi','Coconut','rendelenmiş hindistan cevizi','shredded coconut'],
 corn:['Mısır','Corn','sweetcorn','haşlanmış mısır'], pepper:['Biber','Bell pepper','kapya biber','sweet pepper'], walnut:['Ceviz','Walnut','walnuts'], tahini:['Tahin','Tahini']
};
const R=(id,tr,en,cat,min,emoji,items,qtyTr,qtyEn,stepsTr,stepsEn)=>({id,title:{tr,en},cat,min,emoji,items,qty:{tr:qtyTr,en:qtyEn},steps:{tr:stepsTr,en:stepsEn}});
const RECIPES=[
R('domatesli-peynirli-yumurta','Domatesli peynirli yumurta','Tomato & cheese eggs','breakfast',12,'🍳',['egg','cheese','tomato'],['2 adet','50 g','1 adet'],['2','50 g','1'],['Domatesi küçük küpler halinde doğra, yapışmaz tavada suyunu çekene kadar 4 dakika pişir.','Yumurtaları çırp ve ufalanmış peyniri ekle.','Karışımı tavaya dök, kısık ateşte yumurta tamamen pişene kadar karıştır veya omlet gibi pişir.'],['Dice tomato, cook in a non-stick pan for 4 minutes until its liquid reduces.','Beat eggs and add crumbled cheese.','Pour into the pan and cook over low heat until eggs are fully set.']),
R('muzlu-yulaf-pankek','Muzlu yulaf pankek','Banana oat pancakes','breakfast',15,'🥞',['banana','oats','egg'],['1 olgun','40 g','1 adet'],['1 ripe','40 g','1'],['Muzu ez, yulaf ve yumurtayı iyice karıştır.','Yapışmaz tavaya küçük porsiyonlar halinde dök.','Orta-kısık ateşte iki tarafını da içi tamamen pişene kadar kızart.'],['Mash banana and mix with oats and egg.','Drop small portions onto a non-stick pan.','Cook on both sides over medium-low heat until fully set throughout.']),
R('cikolatali-mini-kek','Çikolatalı mini kek','Mini chocolate cake','dessert',25,'🧁',['egg','chocolate','flour'],['2 adet','100 g','30 g'],['2','100 g','30 g'],['Çikolatayı benmari usulü erit ve biraz ılıt.','Yumurtaları çırp, çikolatayı ve elenmiş unu ekle.','Karışımı küçük silikon kalıplara böl; 175°C fırında yaklaşık 15–18 dakika, ortası pişene kadar pişir.'],['Melt chocolate over a water bath and let it cool slightly.','Whisk eggs, then fold in chocolate and sifted flour.','Divide into small silicone moulds and bake at 175°C (350°F) for 15–18 minutes, until the centres are set.']),
R('feslegenli-peynirli-makarna','Fesleğenli peynirli makarna','Basil & cheese pasta','main',20,'🍝',['pasta','basil','cheese'],['160 g','15 yaprak','60 g'],['160 g','15 leaves','60 g'],['Makarnayı bol suda paketine göre haşla. Yarım bardak haşlama suyu ayır.','Fesleğeni ince doğra, peynirle ve biraz makarna suyuyla karıştır.','Süzülen sıcak makarnayı karışıma ekle ve servis et.'],['Boil pasta in water according to the packet; reserve half a cup of pasta water.','Chop basil and mix with cheese and a little pasta water.','Toss with drained hot pasta and serve.']),
R('firinda-citir-patates','Fırında çıtır patates','Crispy baked potatoes','main',40,'🥔',['potato','oil','salt'],['400 g','1 yemek kaşığı','Yarım çay kaşığı'],['400 g','1 tbsp','½ tsp'],['Patatesi ince dilimle ve kâğıt havluyla kurula.','Zeytinyağı ve tuzla harmanlayıp pişirme kâğıdına tek kat diz.','220°C fırında 30–35 dakika, ortasında çevirerek pişir.'],['Slice potatoes and pat dry.','Toss with olive oil and salt; spread on parchment in one layer.','Bake at 220°C (425°F) for 30–35 minutes, turning halfway.']),
R('muzlu-smoothie','Muzlu smoothie','Banana smoothie','drink',5,'🥤',['banana','yogurt','honey'],['1 adet','200 g','1 çay kaşığı'],['1','200 g','1 tsp'],['Muzu dilimle.','Yoğurt ve balı ekle.','Pürüzsüz olana kadar blenderdan geçir ve soğuk servis et.'],['Slice banana.','Add yogurt and honey.','Blend until smooth and serve cold.']),
R('elmali-yulaf','Elmalı tarçınlı yulaf','Apple cinnamon oats','breakfast',10,'🍎',['apple','oats','cinnamon'],['1 adet','50 g','Yarım çay kaşığı'],['1','50 g','½ tsp'],['Elmayı rendele.','Yulafı suyla yumuşayıncaya kadar pişir, elmayı ekle.','Tarçınla karıştırıp ılık servis et.'],['Grate the apple.','Cook oats in water until soft, then add the apple.','Stir in cinnamon and serve warm.']),
R('muzlu-fistik-ezmesi','Muzlu fıstık ezmeli lokmalar','Banana peanut butter bites','snack',10,'🍌',['banana','peanutbutter','oats'],['1 adet','2 yemek kaşığı','40 g'],['1','2 tbsp','40 g'],['Muzu ez, fıstık ezmesiyle karıştır.','Yulafı ekleyip kaşıkla küçük toplar yap.','Buzdolabında dinlendir ve soğuk tüket.'],['Mash banana and stir in peanut butter.','Add oats and shape into small bites.','Chill in the fridge and serve cold.']),
R('avokadolu-tost','Limonlu avokado tost','Lemon avocado toast','breakfast',8,'🥑',['avocado','bread','lemon'],['Yarım adet','2 dilim','Yarım adet'],['½','2 slices','½'],['Ekmek dilimlerini kızart.','Avokadoyu ez ve limon suyuyla karıştır.','Karışımı tostların üzerine sür.'],['Toast the bread.','Mash avocado with lemon juice.','Spread over the toast.']),
R('salatalik-yogurt','Salatalıklı yoğurt kasesi','Cucumber yogurt bowl','snack',8,'🥒',['cucumber','yogurt','lemon'],['1 adet','200 g','Çeyrek adet'],['1','200 g','¼'],['Salatalığı yıka ve küçük küpler halinde doğra.','Yoğurtla karıştır, limon suyunu ekle.','Soğuk servis et.'],['Wash and dice cucumber.','Mix with yogurt and add lemon juice.','Serve chilled.']),
R('limonlu-nohut','Limonlu nohut salatası','Lemon chickpea salad','main',10,'🥗',['chickpea','lemon','oil'],['240 g haşlanmış','Yarım adet','1 yemek kaşığı'],['240 g cooked','½','1 tbsp'],['Pişmiş nohudu süz.','Limon suyu ve zeytinyağını çırp.','Nohutla harmanlayıp servis et.'],['Drain the cooked chickpeas.','Whisk lemon juice and olive oil.','Toss with chickpeas and serve.']),
R('havuclu-yogurt','Havuçlu yoğurt','Carrot & yogurt','snack',15,'🥕',['carrot','yogurt','oil'],['2 adet','200 g','1 çay kaşığı'],['2','200 g','1 tsp'],['Havuçları rendele.','Zeytinyağında orta ateşte yaklaşık 6 dakika yumuşat ve soğut.','Yoğurtla karıştırıp servis et.'],['Grate the carrots.','Sauté in olive oil for about 6 minutes until tender; cool.','Mix with yogurt and serve.']),
R('kabak-peynir','Peynirli kabak dilimleri','Cheesy zucchini slices','main',25,'🥒',['zucchini','cheese','oil'],['2 adet','70 g','1 yemek kaşığı'],['2','70 g','1 tbsp'],['Kabakları dilimle, zeytinyağıyla hafifçe kapla.','200°C fırında 15 dakika pişir.','Peyniri üzerine serp, eriyene kadar 5 dakika daha pişir.'],['Slice zucchini and coat lightly with olive oil.','Bake at 200°C (400°F) for 15 minutes.','Sprinkle with cheese and bake 5 more minutes until melted.']),
R('tereyagli-mantar','Tereyağlı mantar','Butter mushrooms','main',15,'🍄',['mushroom','butter','salt'],['250 g','15 g','Bir tutam'],['250 g','15 g','A pinch'],['Mantarları temizleyip dilimle.','Tereyağını erit, mantarları tavaya al.','Suyu çekilene ve mantarlar pişene kadar sotele; tuzla tamamla.'],['Clean and slice mushrooms.','Melt butter and add mushrooms to the pan.','Sauté until tender and liquid evaporates; finish with salt.']),
R('peynirli-ispanak','Ispanaklı peynirli omlet','Spinach cheese omelette','breakfast',15,'🍳',['spinach','cheese','egg'],['80 g','50 g','2 adet'],['80 g','50 g','2'],['Ispanağı yıkayıp yapışmaz tavada suyunu bırakıp çekene kadar pişir.','Çırpılmış yumurta ve peyniri ekle.','Kısık ateşte tamamen pişene kadar kapağı kapalı tut.'],['Wash spinach and cook in a non-stick pan until wilted and excess liquid evaporates.','Add beaten eggs and cheese.','Cover and cook over low heat until fully set.']),
R('cilekli-smoothie','Çilekli sütlü smoothie','Strawberry milk smoothie','drink',5,'🍓',['strawberry','milk','banana'],['150 g','200 ml','Yarım adet'],['150 g','200 ml','½'],['Çilekleri yıka ve saplarını ayır.','Muz, süt ve çilekleri blendera ekle.','Pürüzsüz olana kadar karıştır.'],['Wash and hull strawberries.','Add strawberries, banana and milk to a blender.','Blend until smooth.']),
R('hurmali-kakao','Hurma kakao topları','Date cocoa bites','dessert',10,'🍫',['dates','cocoa','walnut'],['100 g çekirdeksiz','1 yemek kaşığı','40 g'],['100 g pitted','1 tbsp','40 g'],['Hurma ve cevizi mutfak robotunda çek.','Kakaoyu ekleyerek yoğur.','Küçük toplar yap ve buzdolabında dinlendir.'],['Pulse dates and walnuts in a food processor.','Add cocoa and mix into a paste.','Roll into small balls and chill.']),
R('tahinli-muz','Tahinli muz tatlısı','Tahini banana dessert','dessert',5,'🍌',['banana','tahini','cinnamon'],['1 adet','1 yemek kaşığı','Bir tutam'],['1','1 tbsp','A pinch'],['Muzu dilimle.','Tahin gezdir.','Tarçın serperek servis et.'],['Slice banana.','Drizzle with tahini.','Sprinkle with cinnamon and serve.']),
R('mercimek-corba','Sade mercimek çorbası','Simple lentil soup','main',35,'🥣',['lentil','onion','oil'],['120 g','1 küçük','1 yemek kaşığı'],['120 g','1 small','1 tbsp'],['Soğanı doğra ve yağda birkaç dakika kavur.','Yıkanmış mercimeği ve 600 ml pişirme suyunu ekle.','Mercimek iyice yumuşayıncaya kadar yaklaşık 25 dakika kaynat ve blenderdan geçir.'],['Chop onion and cook in oil for a few minutes.','Add rinsed lentils and 600 ml cooking water.','Simmer until lentils are very soft, about 25 minutes; blend.']),
R('biberli-misir','Peynirli mısır ve biber','Corn, pepper & cheese','main',15,'🌽',['corn','pepper','cheese'],['150 g haşlanmış','1 adet','50 g'],['150 g cooked','1','50 g'],['Biberi küçük doğra, yapışmaz tavada yumuşayana kadar pişir.','Haşlanmış mısırı ekleyip ısıt.','Peyniri ekle ve eriyince servis et.'],['Dice pepper and cook in a non-stick pan until tender.','Add cooked corn and heat through.','Add cheese and serve once melted.']),
R('balli-cevizli-yogurt','Ballı cevizli yoğurt','Honey walnut yogurt','snack',5,'🍯',['yogurt','honey','walnut'],['200 g','1 çay kaşığı','30 g'],['200 g','1 tsp','30 g'],['Yoğurdu kaseye al.','Cevizi iri kır ve üzerine serp.','Balı gezdirip servis et.'],['Spoon yogurt into a bowl.','Roughly break walnuts and scatter over it.','Drizzle with honey and serve.']),
R('elmali-ceviz','Fırınlanmış cevizli elma','Baked walnut apple','dessert',25,'🍏',['apple','walnut','cinnamon'],['2 adet','30 g','Yarım çay kaşığı'],['2','30 g','½ tsp'],['Elmaları ikiye böl ve çekirdeklerini çıkar.','İçlerine kırılmış cevizi ve tarçını koy.','180°C fırında elmalar yumuşayana kadar yaklaşık 20 dakika pişir.'],['Halve apples and remove the cores.','Fill with chopped walnuts and cinnamon.','Bake at 180°C (355°F) for about 20 minutes, until tender.']),
R('muz-dondurma','Muzlu kakao dondurması','Banana cocoa ice cream','dessert',10,'🍨',['banana','cocoa','milk'],['2 adet önceden dondurulmuş','1 yemek kaşığı','2 yemek kaşığı'],['2 frozen','1 tbsp','2 tbsp'],['Önceden dondurulmuş muz dilimlerini blendera al.','Kakao ve sütü ekle.','Kremamsı olana kadar aralıklı çek; hemen servis et.'],['Place frozen banana slices in a blender.','Add cocoa and milk.','Pulse until creamy and serve immediately.']),
R('peynirli-domates-tost','Domatesli peynirli tost','Tomato cheese toast','breakfast',10,'🥪',['bread','tomato','cheese'],['2 dilim','1 küçük','50 g'],['2 slices','1 small','50 g'],['Domatesi ince dilimle.','Ekmek arasına kaşar peyniri ve domatesi katla.','Tost makinesinde peynir eriyene ve ekmek kızarana kadar pişir.'],['Thinly slice the tomato.','Layer cheese and tomato between bread slices.','Toast until cheese melts and bread is golden.'])
];

// Shared editorial metadata, used by the interactive and indexed recipe pages.
// These are possible label allergens, not an assurance against cross-contact.
const RECIPE_ALLERGENS=Object.freeze({
 egg:['Yumurta','Egg'],milk:['Süt','Milk'],cheese:['Süt','Milk'],feta:['Süt','Milk'],
 yogurt:['Süt','Milk'],cream:['Süt','Milk'],butter:['Süt','Milk'],mascarpone:['Süt','Milk'],
 flour:['Buğday','Wheat'],pasta:['Buğday; yumurta içerebilir','Wheat; may contain egg'],
 bread:['Buğday; diğer içerikleri kontrol et','Wheat; check other ingredients'],
 tortilla:['Buğday içerebilir','May contain wheat'],bulgur:['Buğday','Wheat'],couscous:['Buğday','Wheat'],
 oats:['Yulaf; etiketi kontrol et','Oats; check label'],oatmilk:['Yulaf; etiketi kontrol et','Oats; check label'],
 pasta_sauce:['Hazır sos; içerik ve alerjen etiketi gerekli','Prepared sauce; check ingredients and allergen label'],
 tuna:['Balık','Fish'],soy:['Soya; buğday içerebilir','Soy; may contain wheat'],tofu:['Soya','Soy'],
 peanutbutter:['Yer fıstığı','Peanut'],walnut:['Ceviz','Walnut'],almond:['Badem','Almond'],
 almondmilk:['Badem','Almond'],hazelnut:['Fındık','Hazelnut'],pistachio:['Antep fıstığı','Pistachio'],
 cocoa_sweet:['Fındık; süt içerebilir','Hazelnut; may contain milk'],chocolate:['Süt/kuruyemiş içerebilir','May contain milk/nuts'],
 tahini:['Susam','Sesame'],sesame:['Susam','Sesame']
});
function suggestedServings(r) {
 if(Number.isInteger(r.servings)&&r.servings>=1&&r.servings<=20)return r.servings;
 if(r.cat==='dessert'&&/kek|bites|lokma|kurabiye|cookie/.test(r.id))return 4;
 if(r.cat==='main'&&r.items.some(id=>['pasta','rice','lentil','quinoa','bulgur','couscous'].includes(id)))return 2;
 if(['klasik-krep','firinda-citir-patates'].includes(r.id))return 2;
 return 1;
}
function recipeAllergenLabels(r,language='tr'){
 return [...new Set(r.items.filter(id=>RECIPE_ALLERGENS[id]).map(id=>RECIPE_ALLERGENS[id][language==='tr'?0:1]))];
}
function ingredientLookupKey(s){
 return String(s??'').trim().replace(/ı/g,'i').replace(/İ/g,'I').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
}
// Canonical ingredient labels take precedence over synonyms. This avoids
// generic "peynir" and specific "beyaz peynir" silently collapsing into one ID.
function createIngredientIndex(ingredients){
 const result=new Map(),canonical=new Map(),ambiguous=new Set();
 for(const [id,names] of Object.entries(ingredients)){
  for(const n of names.slice(0,2)){const k=ingredientLookupKey(n);if(canonical.has(k)&&canonical.get(k)!==id)ambiguous.add(k);else canonical.set(k,id);}
  for(const n of names){const k=ingredientLookupKey(n);if(result.has(k)&&result.get(k)!==id)ambiguous.add(k);else result.set(k,id);}
 }
 for(const k of ambiguous)result.delete(k);
 for(const [k,id] of canonical)result.set(k,id);
 // "Pepper" may mean black pepper or a vegetable in English. The vegetable
 // is identified by its label / synonyms; never map black pepper to it.
 return result;
}
function ingredientSuggestions(value,index,ingredients,language='tr'){
 const q=ingredientLookupKey(value);if(q.length<2||index.has(q))return [];
 function distance(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,p[j]+1,p[j-1]+Number(a[i-1]!==b[j-1]));p=next;}return p[b.length];}
 const options=new Map();for(const [k,id] of index){const d=distance(q,k);if(k.startsWith(q)||d<=Math.min(2,Math.floor(q.length/3)))options.set(id,Math.min(options.get(id)??99,k.startsWith(q)?0.5:d));}
 const ranked=[...options.entries()].sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0]));
 return ranked.filter(x=>x[1]<=ranked[0][1]+0.5).slice(0,3).map(([id])=>ingredients[id][language==='tr'?0:1]);
}
