// ===== PLAN DEL MES: es lo único que hay que cambiar cada mes =====
// Cada comida = lista de PUNTOS; cada punto = lista de OPCIONES (elige 1).
// X([...]) = punto opcional de "extra calórico" (se pueden marcar varios).
const X=a=>Object.assign(a,{opt:1}),
FR=["120 g piña","1 kiwi","60 g arándanos o frambuesas","150 g fresas","2 albaricoques","240 g sandía","120 g melón","1 manzana sin piel","1 pera","1 caqui"],
FRP=[...FR,"1 plátano grande"],
CER=g=>[g+" g avena o harina de avena",g+" g cereales (Corn Flakes, Rice Krispies o Avena Crunchy)"],
NUT=g=>g+" g almendras, avellanas o anacardos crudos",
LACT=["2 yogures naturales","300 ml queso fresco batido 0%","300 ml Skyr","1 yogur griego","1 yogur de soja"],
V=["Ensalada mixta (lechuga, tomate, zanahoria…)","Verduras a la plancha o al horno","Crema o caldo de verduras"],
EP=["+ 60 g más de proteína (pavo, pollo o atún)","+ 30 g queso","+ 10 ml aceite de oliva extra o 40 g aguacate"],
EC=["+ 40 g pan o 20 g más de arroz o pasta (en seco)","+ 30 g queso o 50 g de pavo","+ 10 ml aceite de oliva extra o 40 g aguacate"],
EF=["+ 1 patata más o 40 g pan","+ 10 ml aceite de oliva extra o 40 g aguacate","+ 30 g queso o 15 g frutos secos"],
EL=["+ 40 g pan","+ 60 g pavo o pollo","+ 10 ml aceite de oliva extra"],
C=(p,e)=>[p,V,X(e)],
DES=[
 ["60 g pan de barra o Bimbo (centeno, multicereales, integral)","2 rebanadas de pan molde",...CER(40),"5 tortitas de arroz, maíz o legumbre"],
 ["10 ml aceite de oliva virgen extra","40 g aguacate o guacamole",NUT(15),"Crema de cacahuete natural","20 g hummus","25 g membrillo"],
 ["80 g fiambre de pavo o pollo","50 g jamón serrano o lomo embuchado extra",...LACT],
 FR,
 ["Café + 200-300 ml leche de soja"],
 X(["+ 1 tostada más con aguacate o crema de cacahuete","+ 20 g frutos secos","+ 1 yogur o 1 plátano más"])
],
MER=[
 ["Yogur o Skyr + 20 g avena o cereales","Tostada de pan integral con pavo o jamón","2 tortitas con crema de cacahuete o hummus","Queso fresco batido + 20 g avena"],
 FR,
 X(["+ 25 g frutos secos","+ 1 onza de chocolate +70%","+ 1 tostada o 2 tortitas más"])
];

const PLAN={
 nombre:"Plan próximo mes",
 notas:[
  "Beber mínimo 2 L de agua al día. 3 comidas libres a la semana.",
  "Light y extra: la base de cada plato es la opción light. Quien necesite más calorías marca también los extras. Se cocina lo mismo para los dos.",
  "Pesos en seco: pasta, arroz y legumbre cocidos pesan ×3. Los demás alimentos mantienen el mismo peso.",
  "Organización: pescado fresco de domingo a martes; el resto de la semana, congelado o en lata. Legumbres miércoles y sábado. Cocina de más arroz, tomate casero y estofados para dos días.",
  "Huevo solo en tortilla de patata, carbonara o bacalao a la dorada."],
 comidas:["Desayuno","Comida","Merienda","Cena"],
 semana:["L","M","X","J","V","S","D"],
 dias:{
  L:[DES,C(["Noodles de arroz salteados con verduras y pollo","Arroz con verduras y pavo"],EP),MER,C(["Merluza al horno con patata y verduras","Salmón a la plancha con patata asada"],EF)],
  M:[DES,C(["Pasta sin gluten con tomate casero y pollo o pavo","Ensalada de arroz o pasta con atún, tomate y maíz (se lleva fría)"],EC),MER,C(["Sopa de verduras + tortilla de patata con queso","Crema de verduras + sándwich de pavo y queso"],EC)],
  X:[DES,C(["Lentejas estofadas con verduras y arroz","Garbanzos con espinacas y zanahoria"],EL),MER,C(["Pollo al horno con verduras y patata","Hamburguesa de pavo con boniato al horno"],EP)],
  J:[DES,C(["Arroz al horno con pollo y verduras","Pasta de legumbre con tomate y atún"],EC),MER,C(["Bacalao a la dorada con patata y cebolla","Crema de verduras + tostas de pavo y queso fresco"],EF)],
  V:[DES,C(["Ternera estofada con patata y zanahoria","Wok de ternera o pavo con verduras y noodles de arroz"],EP),MER,C(["Pizza casera sobre wrap con verduras, pavo y queso","Ensalada completa con atún, aguacate y queso fresco + tostada"],EC)],
  S:[DES,C(["Ensalada templada de garbanzos con atún y verduras","Crema de lentejas con verduras + pechuga a la plancha"],EL),MER,C(["Espaguetis a la carbonara con pavo (sin nata)","Pescado blanco al horno con verduras y patata"],EC)],
  D:[DES,C(["Arroz con verduras y gambas o pescado","Salmón al horno con patata y verduras"],EF),MER,C(["Crema de calabaza + wrap de pollo, aguacate y queso","Sopa de verduras + tostas de jamón serrano y tomate"],EC)]
 },
 ent:[
  {n:"Día 1",cal:["6 min andando en cinta a ritmo suave","Sentadillas con peso corporal 2x15","Femoral sentada 1x15"],ej:[
   ["Femoral sentada a 1 pierna","1 min","2x15 por pierna"],
   ["Sentadillas con barra o Multipower","2 min","1x15 · 1x12 · 1x10"],
   ["Jalón con Gironda","2 min","2x15 · 1x10-12"],
   ["Prensa inclinada (pies en la parte superior)","2 min","1x15 · 2x12"],
   ["Patada de glúteo en polea baja","1 min","2x15 por pierna"],
   ["Elevaciones laterales con mancuernas (hombro)","1 min","2x12"],
   ["Curl martillo con mancuernas","1 min","2x12"]]},
  {n:"Día 2",cal:["6 min andando en cinta a ritmo suave","Glute bridge 2x15","Sentadillas libres 1x15"],ej:[
   ["Máquina de aductor (movimiento hacia dentro)","1 min","2x15"],
   ["Prensa vertical","2 min","1x12-15 · 1x10 · 1x8"],
   ["Hip thrust con barra o en máquina","2 min","1x12-15 · 1x10 · 1x8"],
   ["Remo en máquina, agarre neutro","2 min","2x12"],
   ["Dominadas en máquina asistida, agarre inverso, 20 kg de asistencia","2 min","2x10-15"],
   ["Patada de glúteo lateral en máquina","1 min","2x15 por pierna"],
   ["Cadera-glúteo en máquina sentada (movimiento hacia fuera)","1 min","2x15"]]}
 ],
 notaEnt:"Calentamiento siempre con pesos muy livianos."
};
