'use strict';
// Editorial translations of the existing recipes; not additional recipes.
// Each entry: id, Spanish title/quantities/steps, Portuguese title/quantities/steps.
const rows=[
['domatesli-peynirli-yumurta','Huevos con tomate y queso','2|50 g|1','Corta el tomate en dados y cocínalo 4 minutos en una sartén antiadherente, hasta reducir el líquido.|Bate los huevos y añade el queso desmenuzado.|Vierte en la sartén y cocina a fuego bajo hasta que los huevos estén completamente cuajados.','Ovos com tomate e queijo','2|50 g|1','Corte o tomate em cubos e cozinhe por 4 minutos em uma frigideira antiaderente até reduzir o líquido.|Bata os ovos e acrescente o queijo esfarelado.|Despeje na frigideira e cozinhe em fogo baixo até os ovos firmarem por completo.'],
['muzlu-yulaf-pankek','Tortitas de plátano y avena','1 maduro|40 g|1','Machaca el plátano y mézclalo con la avena y el huevo.|Pon pequeñas porciones en una sartén antiadherente.|Cocina por ambos lados a fuego medio-bajo hasta que estén completamente hechas.','Panquecas de banana e aveia','1 madura|40 g|1','Amasse a banana e misture com a aveia e o ovo.|Coloque pequenas porções em uma frigideira antiaderente.|Cozinhe dos dois lados em fogo médio-baixo até firmarem por completo.'],
['cikolatali-mini-kek','Minipasteles de chocolate','2|100 g|30 g','Derrite el chocolate al baño María y deja que se enfríe un poco.|Bate los huevos e incorpora el chocolate y la harina tamizada.|Reparte en moldes pequeños de silicona y hornea a 175 °C durante 15–18 minutos, hasta que el centro esté firme.','Minibolos de chocolate','2|100 g|30 g','Derreta o chocolate em banho-maria e deixe amornar.|Bata os ovos e incorpore o chocolate e a farinha peneirada.|Distribua em forminhas de silicone e asse a 175 °C por 15–18 minutos, até o centro firmar.'],
['feslegenli-peynirli-makarna','Pasta con albahaca y queso','160 g|15 hojas|60 g','Hierve la pasta en agua según el envase; reserva media taza del agua de cocción.|Pica la albahaca y mézclala con el queso y un poco del agua de cocción.|Mezcla con la pasta caliente escurrida y sirve.','Macarrão com manjericão e queijo','160 g|15 folhas|60 g','Cozinhe o macarrão em água conforme a embalagem; reserve meia xícara da água do cozimento.|Pique o manjericão e misture com o queijo e um pouco da água do cozimento.|Misture com o macarrão quente escorrido e sirva.'],
['firinda-citir-patates','Patatas crujientes al horno','400 g|1 cucharada|½ cucharadita','Corta las patatas en rodajas y sécalas.|Mezcla con aceite de oliva y sal; distribuye en una sola capa sobre papel de horno.|Hornea a 220 °C durante 30–35 minutos, dándoles la vuelta a mitad de cocción.','Batatas crocantes assadas','400 g|1 colher de sopa|½ colher de chá','Corte as batatas em fatias e seque-as.|Misture com azeite e sal; espalhe em uma única camada sobre papel-manteiga.|Asse a 220 °C por 30–35 minutos, virando na metade do tempo.'],
['muzlu-smoothie','Batido de plátano','1|200 g|1 cucharadita','Corta el plátano en rodajas.|Añade el yogur y la miel.|Tritura hasta obtener una mezcla homogénea y sirve frío.','Vitamina de banana','1|200 g|1 colher de chá','Corte a banana em rodelas.|Adicione o iogurte e o mel.|Bata até ficar homogêneo e sirva gelado.'],
['elmali-yulaf','Avena con manzana y canela','1|50 g|½ cucharadita','Ralla la manzana.|Cocina la avena en agua hasta que esté tierna y añade la manzana.|Incorpora la canela y sirve caliente.','Aveia com maçã e canela','1|50 g|½ colher de chá','Rale a maçã.|Cozinhe a aveia em água até amaciar e acrescente a maçã.|Misture a canela e sirva quente.'],
['muzlu-fistik-ezmesi','Bocaditos de plátano y crema de cacahuete','1|2 cucharadas|40 g','Machaca el plátano y mézclalo con la crema de cacahuete.|Añade la avena y forma pequeños bocaditos.|Refrigera y sirve frío.','Bolinhas de banana e pasta de amendoim','1|2 colheres de sopa|40 g','Amasse a banana e misture com a pasta de amendoim.|Acrescente a aveia e modele pequenas bolinhas.|Leve à geladeira e sirva geladas.'],
['avokadolu-tost','Tostadas de aguacate y limón','½|2 rebanadas|½','Tuesta el pan.|Machaca el aguacate con el zumo de limón.|Unta la mezcla sobre las tostadas.','Torradas de abacate com limão','½|2 fatias|½','Torre o pão.|Amasse o abacate com o suco de limão.|Espalhe sobre as torradas.'],
['salatalik-yogurt','Pepino con yogur','1|200 g|¼','Lava y corta el pepino en dados.|Mezcla con el yogur y añade el zumo de limón.|Sirve frío.','Pepino com iogurte','1|200 g|¼','Lave e corte o pepino em cubos.|Misture com o iogurte e acrescente o suco de limão.|Sirva gelado.'],
['limonlu-nohut','Ensalada de garbanzos al limón','240 g cocidos|½|1 cucharada','Escurre los garbanzos cocidos.|Bate el zumo de limón con el aceite de oliva.|Mezcla con los garbanzos y sirve.','Salada de grão-de-bico com limão','240 g cozido|½|1 colher de sopa','Escorra o grão-de-bico cozido.|Misture o suco de limão com o azeite.|Junte ao grão-de-bico e sirva.'],
['havuclu-yogurt','Zanahoria con yogur','2|200 g|1 cucharadita','Ralla las zanahorias.|Saltéalas en aceite de oliva unos 6 minutos hasta que estén tiernas y deja enfriar.|Mezcla con el yogur y sirve.','Cenoura com iogurte','2|200 g|1 colher de chá','Rale as cenouras.|Refogue no azeite por cerca de 6 minutos até amaciar e deixe esfriar.|Misture com o iogurte e sirva.'],
['kabak-peynir','Rodajas de calabacín con queso','2|70 g|1 cucharada','Corta el calabacín en rodajas y úntalas ligeramente con aceite de oliva.|Hornea a 200 °C durante 15 minutos.|Espolvorea el queso y hornea 5 minutos más hasta que se derrita.','Abobrinha assada com queijo','2|70 g|1 colher de sopa','Corte a abobrinha em rodelas e unte levemente com azeite.|Asse a 200 °C por 15 minutos.|Distribua o queijo e asse mais 5 minutos até derreter.'],
['tereyagli-mantar','Champiñones a la mantequilla','250 g|15 g|Una pizca','Limpia y corta los champiñones.|Derrite la mantequilla y añade los champiñones a la sartén.|Saltea hasta que estén tiernos y el líquido se evapore; termina con sal.','Cogumelos na manteiga','250 g|15 g|Uma pitada','Limpe e fatie os cogumelos.|Derreta a manteiga e coloque os cogumelos na frigideira.|Refogue até amaciarem e o líquido evaporar; finalize com sal.'],
['peynirli-ispanak','Tortilla de espinacas y queso','80 g|50 g|2','Lava las espinacas y cocínalas en una sartén antiadherente hasta que reduzcan su volumen y se evapore el exceso de líquido.|Añade los huevos batidos y el queso.|Tapa y cocina a fuego bajo hasta que esté completamente cuajada.','Omelete de espinafre e queijo','80 g|50 g|2','Lave o espinafre e cozinhe em uma frigideira antiaderente até murchar e o excesso de líquido evaporar.|Adicione os ovos batidos e o queijo.|Tampe e cozinhe em fogo baixo até firmar por completo.'],
['cilekli-smoothie','Batido de fresa y leche','150 g|200 ml|½','Lava las fresas y quítales el tallo.|Pon las fresas, el plátano y la leche en la batidora.|Tritura hasta que quede homogéneo.','Vitamina de morango com leite','150 g|200 ml|½','Lave os morangos e retire os cabinhos.|Coloque os morangos, a banana e o leite no liquidificador.|Bata até ficar homogêneo.'],
['hurmali-kakao','Bocaditos de dátiles y cacao','100 g sin hueso|1 cucharada|40 g','Tritura los dátiles y las nueces en un procesador.|Añade el cacao y mezcla hasta formar una pasta.|Forma bolitas y refrigera.','Bolinhas de tâmara e cacau','100 g sem caroço|1 colher de sopa|40 g','Triture as tâmaras e as nozes no processador.|Acrescente o cacau e misture até formar uma pasta.|Modele bolinhas e leve à geladeira.'],
['tahinli-muz','Postre de plátano con tahini','1|1 cucharada|Una pizca','Corta el plátano en rodajas.|Rocía con tahini.|Espolvorea canela y sirve.','Sobremesa de banana com tahine','1|1 colher de sopa|Uma pitada','Corte a banana em rodelas.|Regue com tahine.|Polvilhe canela e sirva.'],
['mercimek-corba','Sopa sencilla de lentejas','120 g|1 pequeña|1 cucharada','Pica la cebolla y cocínala en el aceite unos minutos.|Añade las lentejas enjuagadas y 600 ml de agua de cocción.|Cocina a fuego lento hasta que las lentejas estén muy tiernas, unos 25 minutos; tritura.','Sopa simples de lentilha','120 g|1 pequena|1 colher de sopa','Pique a cebola e refogue no azeite por alguns minutos.|Adicione a lentilha lavada e 600 ml de água para cozinhar.|Cozinhe em fogo baixo até a lentilha ficar bem macia, cerca de 25 minutos; bata.'],
['biberli-misir','Maíz con pimiento y queso','150 g cocido|1|50 g','Corta el pimiento en dados y cocínalo en una sartén antiadherente hasta que esté tierno.|Añade el maíz cocido y caliéntalo bien.|Incorpora el queso y sirve cuando se derrita.','Milho com pimentão e queijo','150 g cozido|1|50 g','Corte o pimentão em cubos e cozinhe em uma frigideira antiaderente até amaciar.|Acrescente o milho cozido e aqueça bem.|Adicione o queijo e sirva quando derreter.'],
['balli-cevizli-yogurt','Yogur con miel y nueces','200 g|1 cucharadita|30 g','Coloca el yogur en un cuenco.|Trocea las nueces y repártelas por encima.|Rocía con miel y sirve.','Iogurte com mel e nozes','200 g|1 colher de chá|30 g','Coloque o iogurte em uma tigela.|Quebre as nozes grosseiramente e espalhe por cima.|Regue com mel e sirva.'],
['elmali-ceviz','Manzana asada con nueces','2|30 g|½ cucharadita','Corta las manzanas por la mitad y retira el centro.|Rellena con nueces picadas y canela.|Hornea a 180 °C durante unos 20 minutos, hasta que estén tiernas.','Maçã assada com nozes','2|30 g|½ colher de chá','Corte as maçãs ao meio e retire os miolos.|Recheie com nozes picadas e canela.|Asse a 180 °C por cerca de 20 minutos, até amaciarem.'],
['muz-dondurma','Helado de plátano y cacao','2 congelados|1 cucharada|2 cucharadas','Pon las rodajas de plátano congelado en una batidora.|Añade el cacao y la leche.|Tritura a pulsos hasta que quede cremoso y sirve de inmediato.','Sorvete de banana e cacau','2 congeladas|1 colher de sopa|2 colheres de sopa','Coloque rodelas de banana congelada no liquidificador.|Adicione o cacau e o leite.|Bata em pulsos até ficar cremoso e sirva imediatamente.'],
['peynirli-domates-tost','Sándwich tostado de tomate y queso','2 rebanadas|1 pequeño|50 g','Corta el tomate en rodajas finas.|Coloca el queso y el tomate entre las rebanadas de pan.|Tuesta hasta que el queso se derrita y el pan esté dorado.','Sanduíche tostado de tomate e queijo','2 fatias|1 pequeno|50 g','Corte o tomate em fatias finas.|Coloque o queijo e o tomate entre as fatias de pão.|Toste até o queijo derreter e o pão dourar.']
];
rows.push(...[
 [
  "tahinli-fistikli-armut",
  "Pera en abanico con tahini y pistachos",
  "300 g|30 g|20 g",
  "Lava las peras, pártelas por la mitad y retira el corazón.|Corta láminas finas sin separar el extremo del tallo y ábrelas en abanico.|Remueve el tahini, viértelo en hilos y reparte los pistachos picados.",
  "Pera em leque com tahine e pistache",
  "300 g|30 g|20 g",
  "Lave as peras, corte ao meio e retire os miolos.|Fatie sem separar a extremidade do cabo e abra em leque.|Misture o tahine, regue as peras e distribua o pistache picado."
 ],
 [
  "elmali-havuc-seritleri",
  "Tiras de manzana y zanahoria con nueces",
  "160 g|120 g|30 g",
  "Corta la zanahoria lavada en cintas largas con un pelador.|Quita el corazón a la manzana lavada, córtala en bastones y mezcla enseguida.|Trocea las nueces, mezcla la mitad y añade el resto al servir.",
  "Fitas de maçã e cenoura com nozes",
  "160 g|120 g|30 g",
  "Corte a cenoura lavada em fitas longas com um descascador.|Retire o miolo da maçã lavada, corte em palitos e misture logo com a cenoura.|Quebre as nozes, misture metade e espalhe o restante ao servir."
 ],
 [
  "kimyonlu-pancar-ezmesi",
  "Crema de remolacha y yogur con comino",
  "200 g cocida|120 g|1 g",
  "Ralla la remolacha cocida y fría y escurre el exceso de líquido.|Remueve el yogur con el comino hasta que esté uniforme.|Reserva un cuarto de la remolacha, mezcla el resto con el yogur y dibuja remolinos con la porción reservada.",
  "Pasta de beterraba e iogurte com cominho",
  "200 g cozida|120 g|1 g",
  "Rale a beterraba cozida e fria e escorra o excesso de líquido.|Misture o iogurte com o cominho até ficar uniforme.|Reserve um quarto da beterraba, misture o restante ao iogurte e faça desenhos com a parte reservada."
 ],
 [
  "bademli-limonlu-brokoli",
  "Brócoli con limón y almendras tostadas",
  "300 g|35 g|50 g",
  "Lava el brócoli, divide en ramilletes iguales y corta fino el tallo tierno.|Cocina al vapor 5–7 minutos hasta que esté tierno pero firme; mientras, tuesta las almendras picadas en una sartén seca.|Exprime el limón sobre el brócoli templado y añade las almendras al servir.",
  "Brócolis com limão e amêndoas tostadas",
  "300 g|35 g|50 g",
  "Lave o brócolis, separe em floretes iguais e fatie o talo tenro.|Cozinhe no vapor por 5–7 minutos até ficar macio, mas firme; enquanto isso, toste as amêndoas picadas na frigideira seca.|Esprema o limão sobre o brócolis morno e adicione as amêndoas na hora de servir."
 ],
 [
  "zencefilli-kabak-corbasi",
  "Sopa de calabaza con jengibre y leche de coco",
  "450 g|6 g|300 g",
  "Corta la calabaza pelada en dados de 2 cm y cocina al vapor 15–20 minutos hasta ablandar.|Machaca en una olla, añade el jengibre rallado y poco a poco la leche de coco.|Bate a fuego bajo y deja hervir suavemente 5 minutos; reparte en cuencos.",
  "Sopa de abóbora com gengibre e leite de coco",
  "450 g|6 g|300 g",
  "Corte a abóbora descascada em cubos de 2 cm e cozinhe no vapor por 15–20 minutos até amaciar.|Amasse na panela, acrescente o gengibre ralado e adicione aos poucos o leite de coco.|Mexa com um batedor em fogo baixo por 5 minutos em fervura suave e distribua em tigelas."
 ],
 [
  "findikli-karnabahar-puresi",
  "Puré de coliflor con mantequilla y avellanas",
  "500 g|25 g|40 g",
  "Cocina los ramilletes lavados al vapor unos 15 minutos hasta que estén muy tiernos.|Derrite la mantequilla a fuego bajo y añade las avellanas picadas hasta que desprendan aroma.|Machaca la coliflor con una cucharada de mantequilla de la sartén y vierte el resto con las avellanas por encima.",
  "Purê de couve-flor com manteiga e avelãs",
  "500 g|25 g|40 g",
  "Cozinhe os floretes lavados no vapor por cerca de 15 minutos até ficarem bem macios.|Derreta a manteiga em fogo baixo e misture as avelãs picadas até ficarem aromáticas.|Amasse a couve-flor com uma colher da manteiga e regue com o restante e as avelãs."
 ],
 [
  "pirasali-kremali-mantar",
  "Champiñones y puerro a la crema",
  "300 g|200 g|120 g",
  "Abre el puerro a lo largo, lava entre las capas y corta fino; limpia y lamina los champiñones.|Cocina los champiñones en sartén antiadherente amplia a fuego medio hasta que suelten líquido. Añade el puerro, tapa y cocina 7–9 minutos.|Añade la nata y cocina destapado a fuego bajo hasta que los champiñones estén hechos y espese la salsa.",
  "Cogumelos e alho-poró ao creme",
  "300 g|200 g|120 g",
  "Corte o alho-poró ao meio, lave entre as camadas e fatie; limpe e fatie os cogumelos.|Cozinhe os cogumelos em frigideira antiaderente larga em fogo médio até soltarem líquido. Junte o alho-poró, tampe e cozinhe 7–9 minutos.|Acrescente o creme de leite e cozinhe destampado em fogo baixo até os cogumelos estarem cozidos e o molho engrossar."
 ],
 [
  "bezelyeli-peynirli-makarna",
  "Pasta con guisantes machacados y feta",
  "160 g|160 g|80 g",
  "Hierve la pasta en agua según el envase y los guisantes en otra olla hasta que estén tiernos.|Escurre los guisantes y machaca la mitad con un tenedor. Desmenuza el feta.|Mezcla la pasta caliente escurrida con todos los guisantes y añade el queso fuera del fuego.",
  "Macarrão com ervilhas amassadas e feta",
  "160 g|160 g|80 g",
  "Cozinhe o macarrão em água conforme a embalagem e as ervilhas em outra panela até amaciarem.|Escorra as ervilhas e amasse metade com um garfo. Esfarele o feta.|Misture a massa quente escorrida com todas as ervilhas e acrescente o queijo fora do fogo."
 ],
 [
  "naneli-salatalikli-kinoa",
  "Ensalada de quinoa con pepino y menta",
  "80 g seca|180 g|8 g",
  "Enjuaga la quinoa seca, cuece en agua según el envase y deja templar en un plato amplio.|Corta el pepino lavado en dados; reserva la parte acuosa con semillas en un cuenco.|Machaca la parte reservada y mézclala con la quinoa; añade el pepino y la menta fresca picada fina.",
  "Salada de quinoa com pepino e hortelã",
  "80 g seca|180 g|8 g",
  "Lave a quinoa seca, cozinhe em água conforme a embalagem e deixe amornar em um prato amplo.|Corte o pepino lavado em cubos; reserve a parte aquosa com sementes em uma tigela.|Amasse a parte reservada e misture à quinoa; junte o pepino em cubos e a hortelã fresca picada."
 ],
 [
  "cilekli-bademli-yulaf",
  "Gachas de avena con fresas y leche de almendras",
  "120 g|220 g|45 g",
  "Lava las fresas, quita los tallos, machaca la mitad y lamina el resto.|Cuece la avena con la leche de almendras a fuego bajo, removiendo 6–8 minutos hasta espesar.|Retira del fuego, mezcla ligeramente con las fresas machacadas y coloca las rodajas encima.",
  "Mingau de aveia com morangos e leite de amêndoas",
  "120 g|220 g|45 g",
  "Lave os morangos, retire os cabinhos, amasse metade e fatie o restante.|Cozinhe a aveia com o leite de amêndoas em fogo baixo, mexendo por 6–8 minutos até engrossar.|Retire do fogo, misture levemente os morangos amassados e disponha as fatias por cima."
 ],
 [
  "susamli-hurma-lokmalari",
  "Bocaditos de dátiles y cacao con sésamo",
  "160 g|30 g|12 g",
  "Quita los huesos a los dátiles blandos y pésalos sin hueso.|Pícalos y machácalos con el cacao hasta obtener una pasta pegajosa.|Forma ocho bolitas iguales y presiónalas suavemente sobre las semillas de sésamo.",
  "Docinhos de tâmaras e cacau com gergelim",
  "160 g|30 g|12 g",
  "Retire os caroços das tâmaras macias e pese sem os caroços.|Pique e amasse com o cacau até formar uma pasta pegajosa.|Modele oito bolinhas iguais e pressione levemente no gergelim para cobrir."
 ],
 [
  "mor-lahana-portakal-susam",
  "Ensalada de lombarda con naranja y sésamo",
  "220 g|200 g|20 g",
  "Retira el corazón duro de la lombarda lavada y corta las hojas en tiras finas.|Exprime media naranja sobre la lombarda y masajea suavemente un minuto. Pela y corta la otra mitad.|Deja reposar cinco minutos, incorpora los trozos de naranja y espolvorea el sésamo.",
  "Salada de repolho roxo com laranja e gergelim",
  "220 g|200 g|20 g",
  "Retire o miolo duro do repolho lavado e fatie as folhas bem finas.|Esprema metade da laranja e massageie o repolho delicadamente por um minuto. Descasque e corte a outra metade.|Deixe descansar cinco minutos, misture os pedaços de laranja e salpique o gergelim."
 ]
]);

rows.push(
 ['izmir-menemen','Huevos con tomate y pimiento al estilo de Esmirna','2|1|2','Lava y corta el tomate y el pimiento en dados pequeños.|Cocina las verduras en una sartén antiadherente en su propio jugo hasta que estén tiernas.|Añade los huevos y cocina hasta que estén completamente cuajados.','Ovos com tomate e pimentão inspirados em Esmirna','2|1|2','Lave e corte o tomate e o pimentão em cubos pequenos.|Cozinhe os legumes em uma frigideira antiaderente no próprio líquido até amaciarem.|Acrescente os ovos e cozinhe até firmarem por completo.'],
 ['cilbir-esintisi','Huevos con yogur y mantequilla al estilo turco','2|150 g|1 cucharadita','Cuece los huevos en agua hasta que estén completamente hechos.|Extiende el yogur sobre un plato.|Pela los huevos, colócalos encima y rocía con la mantequilla derretida.','Ovos com iogurte e manteiga de inspiração turca','2|150 g|1 colher de chá','Cozinhe os ovos em água até ficarem totalmente cozidos.|Espalhe o iogurte em um prato.|Descasque os ovos, coloque sobre o iogurte e regue com a manteiga derretida.'],
 ['yunanistan-salata','Ensalada mediterránea de tomate, pepino y feta','2|1|80 g','Lava los tomates y el pepino.|Corta las verduras en piezas del mismo tamaño.|Desmenuza el feta por encima y sirve de inmediato.','Salada mediterrânea de tomate, pepino e feta','2|1|80 g','Lave os tomates e o pepino.|Corte os legumes em pedaços de tamanho parecido.|Esfarele o feta por cima e sirva imediatamente.'],
 ['fas-havuc','Zanahorias al comino y limón de inspiración marroquí','250 g|½ cucharadita|½','Lava las zanahorias y córtalas en rodajas.|Hiérvelas en agua hasta que estén tiernas y escúrrelas.|Mezcla con el zumo de limón y el comino.','Cenoura com cominho e limão de inspiração marroquina','250 g|½ colher de chá|½','Lave as cenouras e corte em rodelas.|Cozinhe em água até amaciarem e escorra.|Misture com o suco de limão e o cominho.'],
 ['ispanya-tortilla','Tortilla de patatas de tres ingredientes','250 g|3|1 cucharada','Corta las patatas en láminas finas, hiérvelas brevemente en agua y escúrrelas.|Termina de ablandarlas en una sartén antiadherente con el aceite.|Vierte los huevos batidos y cocina por ambos lados hasta que el centro esté completamente cuajado.','Tortilha de batata com três ingredientes','250 g|3|1 colher de sopa','Corte as batatas em fatias finas, pré-cozinhe em água e escorra.|Termine de amaciar em uma frigideira antiaderente com o azeite.|Despeje os ovos batidos e cozinhe dos dois lados até o centro firmar por completo.'],
 ['klasik-krep','Crepes de tres ingredientes','2|100 g|220 ml','Bate los huevos e incorpora la leche y la harina hasta obtener una mezcla lisa.|Calienta una sartén antiadherente a fuego medio y vierte una capa fina de masa.|Dale la vuelta cuando se sequen los bordes y cocina por ambos lados hasta que esté completamente hecha.','Crepes de três ingredientes','2|100 g|220 ml','Bata os ovos, junte o leite e a farinha e misture até ficar homogêneo.|Aqueça uma frigideira antiaderente em fogo médio e despeje uma camada fina de massa.|Vire quando as bordas secarem e cozinhe dos dois lados até ficar completamente cozido.'],
 ['kinoa-avokado-limon','Quinoa con aguacate y limón','120 g|1|½','Enjuaga la quinoa y cuécela en agua siguiendo las instrucciones del envase.|Escurre la quinoa cocida y déjala reposar un poco; corta el aguacate en dados.|Mezcla con cuidado la quinoa, el aguacate y el zumo de limón.','Quinoa com abacate e limão','120 g|1|½','Lave a quinoa e cozinhe em água conforme as instruções da embalagem.|Escorra a quinoa cozida e deixe descansar um pouco; corte o abacate em cubinhos.|Misture delicadamente a quinoa, o abacate e o suco de limão.'],
 ['mercimek-ispanak-limon','Lentejas con espinacas y limón','120 g|100 g|½','Enjuaga las lentejas y cuécelas en agua según el envase.|Lava y pica las espinacas; incorpóralas y cocina hasta que se ablanden por completo.|Mezcla con el zumo de limón y sirve caliente.','Lentilha com espinafre e limão','120 g|100 g|½','Lave a lentilha e cozinhe em água conforme a embalagem.|Lave e pique o espinafre, acrescente à lentilha e cozinhe até murchar por completo.|Misture o suco de limão e sirva quente.'],
 ['karnabahar-patates-sut','Crema de coliflor y patata con leche','200 g|1|150 ml','Trocea la coliflor y la patata y hiérvelas en agua hasta que estén tiernas.|Retira el exceso de agua, añade la leche y tritura o aplasta.|Calienta a fuego suave sin dejar de remover y sirve.','Creme de couve-flor e batata com leite','200 g|1|150 ml','Corte a couve-flor e a batata e cozinhe em água até amaciarem.|Retire o excesso de água, acrescente o leite e amasse.|Deixe ferver suavemente, mexendo, e sirva.'],
 ['makarna-tahin-limon','Pasta con salsa de tahini y limón','120 g|2 cucharadas|½','Cuece la pasta en agua según las instrucciones del envase.|Bate el tahini y el zumo de limón; aligera la salsa con un poco del agua de cocción.|Escurre la pasta y mézclala con la salsa.','Macarrão com molho de tahine e limão','120 g|2 colheres de sopa|½','Cozinhe o macarrão em água conforme a embalagem.|Misture o tahine e o suco de limão; dilua o molho com um pouco da água do cozimento.|Escorra o macarrão e misture com o molho.'],
 ['hurma-tahin-susam','Bolitas de dátiles, tahini y sésamo','120 g|30 g|20 g','Retira los huesos de los dátiles y aplástalos.|Añade el tahini poco a poco hasta conseguir una masa que se pueda moldear.|Forma bolitas y pásalas por las semillas de sésamo.','Bolinhas de tâmara, tahine e gergelim','120 g|30 g|20 g','Retire os caroços das tâmaras e amasse.|Acrescente o tahine aos poucos até obter uma massa que possa ser modelada.|Faça bolinhas e passe nas sementes de gergelim.'],
 ['armut-yulaf-bal','Pera al horno con avena y miel','300 g|50 g|25 g','Lava las peras, retira el corazón y córtalas en dados pequeños.|Mézclalas con la avena y colócalas en una fuente pequeña para horno.|Hornea a 190 °C hasta que las peras estén tiernas; rocía con miel cuando estén templadas.','Pera assada com aveia e mel','300 g|50 g|25 g','Lave as peras, retire os miolos e corte em cubinhos.|Misture com a aveia e coloque em uma assadeira pequena.|Asse a 190 °C até as peras amaciarem; regue com mel quando estiverem mornas.']
);

rows.push(...require('./v45-recipes.cjs'));
rows.push(...require('./v51-recipes.cjs'));
if(new Set(rows.map(row=>row[0])).size!==rows.length)throw Error('Duplicate localized recipe ID');
const data=Object.fromEntries(rows.map(([id,et,eq,es,pt,pq,ps])=>[id,{es:{title:et,qty:eq.split('|'),steps:es.split('|')},pt:{title:pt,qty:pq.split('|'),steps:ps.split('|')}}]));
const names={egg:['Huevo','Ovo'],cheese:['Queso','Queijo'],tomato:['Tomate','Tomate'],banana:['Plátano','Banana'],oats:['Avena','Aveia'],chocolate:['Chocolate','Chocolate'],flour:['Harina','Farinha de trigo'],pasta:['Pasta','Macarrão'],basil:['Albahaca','Manjericão'],potato:['Patata','Batata'],oil:['Aceite de oliva','Azeite'],salt:['Sal','Sal'],yogurt:['Yogur','Iogurte'],honey:['Miel','Mel'],apple:['Manzana','Maçã'],cinnamon:['Canela','Canela'],peanutbutter:['Crema de cacahuete','Pasta de amendoim'],avocado:['Aguacate','Abacate'],bread:['Pan','Pão'],lemon:['Limón','Limão'],cucumber:['Pepino','Pepino'],chickpea:['Garbanzos','Grão-de-bico'],carrot:['Zanahoria','Cenoura'],zucchini:['Calabacín','Abobrinha'],mushroom:['Champiñones','Cogumelos'],butter:['Mantequilla','Manteiga'],spinach:['Espinacas','Espinafre'],strawberry:['Fresas','Morangos'],milk:['Leche','Leite'],dates:['Dátiles','Tâmaras'],cocoa:['Cacao','Cacau'],walnut:['Nueces','Nozes'],tahini:['Tahini','Tahine'],lentil:['Lentejas','Lentilha'],onion:['Cebolla','Cebola'],corn:['Maíz','Milho'],pepper:['Pimiento','Pimentão']};
const allergen={Egg:['Huevo','Ovo'],Milk:['Leche','Leite'],Wheat:['Trigo','Trigo'],'Wheat; may contain egg':['Trigo; puede contener huevo','Trigo; pode conter ovo'],'Wheat; check other ingredients':['Trigo; revisa los demás ingredientes','Trigo; confira os demais ingredientes'],'Oats; check label':['Avena; revisa la etiqueta','Aveia; confira o rótulo'],'May contain milk/nuts':['Puede contener leche o frutos secos','Pode conter leite ou castanhas'],Peanut:['Cacahuete','Amendoim'],Walnut:['Nueces','Nozes'],Sesame:['Sésamo','Gergelim']};
Object.assign(names,{"pear": ["Pera", "Pera"], "pistachio": ["Pistachos", "Pistache"], "beets": ["Remolacha", "Beterraba"], "cumin": ["Comino", "Cominho"], "broccoli": ["Brócoli", "Brócolis"], "almond": ["Almendras", "Amêndoas"], "pumpkin": ["Calabaza", "Abóbora"], "ginger": ["Jengibre", "Gengibre"], "coconutmilk": ["Leche de coco", "Leite de coco"], "cauliflower": ["Coliflor", "Couve-flor"], "hazelnut": ["Avellanas", "Avelãs"], "leek": ["Puerro", "Alho-poró"], "cream": ["Nata", "Creme de leite"], "peas": ["Guisantes", "Ervilhas"], "feta": ["Queso feta", "Queijo feta"], "quinoa": ["Quinoa", "Quinoa"], "mint": ["Menta", "Hortelã"], "almondmilk": ["Leche de almendras", "Leite de amêndoas"], "sesame": ["Sésamo", "Gergelim"], "redcabbage": ["Lombarda", "Repolho roxo"], "orange": ["Naranja", "Laranja"]});
Object.assign(allergen,{"Pistachio": ["Pistachos", "Pistache"], "Almond": ["Almendras", "Amêndoas"], "Hazelnut": ["Avellanas", "Avelãs"]});
Object.assign(names,{
 cornmeal:['Harina de maíz','Farinha de milho'],tortilla:['Tortilla','Tortilha'],
 beans:['Alubias','Feijão'],garlic:['Ajo','Alho'],rice:['Arroz','Arroz'],tuna:['Atún','Atum'],
 nori:['Alga nori','Alga nori'],turmeric:['Cúrcuma','Cúrcuma'],soy:['Salsa de soja','Molho de soja'],
 bulgur:['Bulgur','Trigo para quibe (bulgur)'],parsley:['Perejil','Salsinha'],tofu:['Tofu','Tofu'],
 couscous:['Cuscús','Cuscuz marroquino'],mango:['Mango','Manga'],eggplant:['Berenjena','Berinjela'],
 kiwi:['Kiwi','Kiwi'],orangejuice:['Zumo de naranja','Suco de laranja'],watermelon:['Sandía','Melancia']
});
Object.assign(allergen,{
 Fish:['Pescado','Peixe'],Soy:['Soja','Soja'],
 'Soy; may contain wheat':['Soja; puede contener trigo','Soja; pode conter trigo'],
 'May contain wheat':['Puede contener trigo','Pode conter trigo']
});
const dirs={es:'/es/recetas/',pt:'/pt/receitas/'};
const url=(lang,id)=>dirs[lang]+(id?id+'.html':'');
const alternates=id=>data[id]?['es','pt'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="https://the3in1kitchen.com'+url(l,id)+'">').join(''):'';
const links=id=>data[id]?'<a href="'+url('es',id)+'" lang="es" hreflang="es">Español</a> <a href="'+url('pt',id)+'" lang="pt" hreflang="pt">Português</a>':'';
module.exports={data,names,allergen,dirs,url,alternates,links};
