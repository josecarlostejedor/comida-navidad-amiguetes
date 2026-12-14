// =====================================================================
//  CARTA DE LAS CUBAS GRILL (transcrita de las fotos de la carta)
//  Si el restaurante cambia algún precio, edítalo aquí.
//  "precio" es el número que se usa para calcular el presupuesto.
// =====================================================================
window.MENU = {
  // ----- Recomendaciones (hoja "RECOMENDACIONES") -----
  recomendaciones: [
    { nombre: "Torrezno de patas y mahonesa de ajonegro", precio: 14 },
    { nombre: "Steak tartar estilo «Las Cubas»", precio: 22 },
    { nombre: "Zamburiñas con espuma de plancton, peta zetas de lima y crispy de maracuyá", precio: 36 },
    { nombre: "Tartar de atún, aguacate y mango con sichimi, soja y aceite de almendras", precio: 24 },
    { nombre: "Wok de anticucho de buey con verduras, soja, lima y cilantro", precio: 18 },
    { nombre: "Foie fresco con mango en dos texturas y frutos rojos", precio: 33 },
    { nombre: "Colas de gambón al ajillo", precio: 22 },
    { nombre: "Wok de solomillo de vaca con verduras y ras el hanout", precio: 22 },
    { nombre: "Entraña de vaca marinada con parmentier de curry ahumado", precio: 22 },
  ],

  // ----- Entrantes para compartir (hoja "ENTRANTES") -----
  entrantes: [
    {
      categoria: "Entrantes",
      platos: [
        { id: "cecina", nombre: "Cecina de buey curada en bodega", precio: 25 },
        { id: "carpaccio", nombre: "Carpaccio de lomo de vaca madurado con foie rallado", precio: 24 },
        { id: "tabla-curados", nombre: "Tabla de curados", desc: "Cecina de buey, chorizo, salchichón y queso", precio: 25 },
        { id: "tartar-atun", nombre: "Tartar de atún, aguacate y mango", desc: "Con soja, sichimi y almendras molidas", precio: 25 },
        { id: "steak-tartar", nombre: "Steak tartar de buey estilo «Las Cubas»", precio: 25 },
        { id: "burrata", nombre: "Burrata con berenjena asada", desc: "Rúcula frita, cherrys confitados, almendras y crujiente de cecina", precio: 18 },
        { id: "zamburinas", nombre: "Zamburiñas, espuma de plancton y fruta de la pasión", desc: "6 unidades", precio: 36 },
        { id: "croquetas", nombre: "Croquetas caseras", precioTexto: "2,20 €/ud", nota: "Estimado: ración de 8 uds", precio: 17.6 },
        { id: "foie", nombre: "Foie fresco con mango en dos texturas y frutos rojos", precio: 34 },
        { id: "torrezno", nombre: "Torrezno de patas de buey con mahonesa de ajo negro", precio: 18 },
        { id: "morcilla", nombre: "Morcilla de buey (estilo Matachana)", precio: 15 },
        { id: "gambon", nombre: "Colas de gambón al ajillo", precio: 22 },
      ],
    },
    {
      categoria: "Ensaladas",
      platos: [
        { id: "ens-sardina", nombre: "Ensalada de sardina ahumada", desc: "Lechugas y rúcula con queso fresco, tomates secos, aceitunas negras, sardina ahumada y polvo de cecina de buey", precio: 18 },
        { id: "ens-pollo", nombre: "Ensalada de pollo", desc: "Lechuga, rúcula con crujiente de queso, pechuga de pollo en escabeche, nueces, zanahoria rallada y alcaparrones encurtidos", precio: 18 },
        { id: "escalibada-sardina", nombre: "Escalibada de verduras con sardina ahumada", desc: "Pimientos, cebolla, tomate y berenjena asados a la brasa", precio: 18 },
        { id: "ens-normal", nombre: "Ensalada normal", desc: "Lechuga, tomate, cebolla, pimientos, zanahoria rallada y aceitunas negras", precio: 14 },
      ],
    },
    {
      categoria: "Guisos y estofados",
      platos: [
        { id: "alubias", nombre: "Alubias de La Bañeza estofadas", desc: "Con chorizo, oreja y panceta", precio: 15 },
        { id: "callos", nombre: "Guiso de callos y morro de buey", desc: "Con chorizo y jamón", precio: 15 },
        { id: "patas-langostinos", nombre: "Guiso de patas y morro de buey con langostinos", desc: "Flambeados al whisky", precio: 18 },
        { id: "ancas", nombre: "Ancas de rana en salsa de La Bañeza", precio: 32 },
      ],
    },
  ],

  // ----- Segundos y hamburguesas (hoja "SEGUNDOS / HAMBURGUESAS") -----
  segundos: [
    {
      categoria: "Segundos",
      platos: [
        { id: "bacalao-arriero", nombre: "Bacalao al ajo arriero", desc: "Con pimiento italiano confitado y huevo escalfado", precio: 22 },
        { id: "bacalao-brasa", nombre: "Bacalao a la brasa", desc: "Con patatas asadas al mojo rojo", precio: 22 },
        { id: "chuleta", nombre: "Chuleta de vaca de trabajo madurada", desc: "Sin guarnición", precioTexto: "65 €/kg", nota: "Estimado: ración de unos 500 g", precio: 32.5 },
        { id: "solomillo", nombre: "Solomillo de vaca madurado a la brasa", desc: "Con parmentier de trufa y ajonegro", precio: 32 },
        { id: "lechazo", nombre: "Lingote de lechazo con demi-glace de carne", desc: "Con parmentier de trufa y ajo negro", precio: 25 },
        { id: "costilla", nombre: "Costilla de cerdo a la brasa glaseada", desc: "Con barbacoa de kimchee y parmentier de curry, trufa y ajo negro", precio: 23 },
        { id: "gallo", nombre: "Muslo de gallo de corral guisado en su propio jugo", desc: "Con parmentier de curry ahumado", precio: 19 },
        { id: "lengua", nombre: "Lengua de vacuno braseada", desc: "Con parmentier de curry ahumado", precio: 17 },
        { id: "entrana", nombre: "Entraña de vacuno marinada estilo oriental a la parrilla", desc: "Con parmentier de curry ahumado", precio: 22 },
      ],
    },
    {
      categoria: "Recomendaciones del chef",
      platos: [
        { id: "wok-anticucho", nombre: "Wok de anticucho de buey", desc: "Con verduras, soja, lima y cilantro", precio: 18 },
        { id: "wok-solomillo", nombre: "Wok de solomillo de vaca", desc: "Con verduras y ras el hanout", precio: 22 },
      ],
    },
    {
      categoria: "Hamburguesas de buey gourmet",
      nota: "No llevan guarnición · Ingrediente extra +1 € · Pan sin gluten +1 €",
      hamburguesas: true,
      platos: [
        { id: "h-clasica", nombre: "Hamburguesa Clásica", desc: "Carne de buey, tomate, lechuga, huevo frito y queso ahumado", precio: 15, burger: true },
        { id: "h-llionesa", nombre: "Hamburguesa Llionesa", desc: "Carne de buey, morcilla de buey, cecina de buey, mermelada de pimientos asados y salsa de queso Valdeón", precio: 17, burger: true },
        { id: "h-iberica", nombre: "Hamburguesa Ibérica", desc: "Carne de buey, alioli, papada a la brasa, queso curado y guindilla vasca", precio: 16, burger: true },
        { id: "h-azteca", nombre: "Hamburguesa Azteca", desc: "Carne de buey, cochinita pibil, salsa de aguacate, jalapeños en escabeche y salsa de queso chile", precio: 16, burger: true },
        { id: "h-romana", nombre: "Hamburguesa Romana", desc: "Carne de buey, tomates secos, albahaca, aceitunas negras y grana padano", precio: 16, burger: true },
        { id: "h-bocuse", nombre: "Hamburguesa Bocuse", desc: "Carne de buey, boletus con mantequilla y trufa, queso brie y foie rallado", precio: 17, burger: true },
        { id: "h-asiatica", nombre: "Hamburguesa Asiática", desc: "Carne de buey, mahonesa de kimchee, alga wakame, panceta glaseada con kimchee y tofu macerado en salsa teriyaki", precio: 17, burger: true },
      ],
    },
  ],

  // ----- Guarniciones (hoja "GUARNICIONES") -----
  guarniciones: [
    { id: "parm-curry", nombre: "Parmentier de patata de curry ahumado", precio: 6 },
    { id: "parm-trufa", nombre: "Parmentier de patata con trufa y ajonegro", precio: 8 },
    { id: "fritas", nombre: "Patatas fritas", precio: 6 },
    { id: "gajo", nombre: "Patatas gajo con mahonesa de kimchee", precio: 7.5 },
    { id: "pimientos", nombre: "Pimientos asados a la parrilla", precio: 9 },
    { id: "escalibada", nombre: "Escalibada de verduras a la brasa", desc: "Berenjena, pimiento, cebolla y tomate", precio: 11 },
    { id: "boniato", nombre: "Boniato asado con salsa de aguacate y leche de coco", desc: "Y piña liofilizada", precio: 9 },
  ],
  salsaExtra: { id: "salsa", nombre: "Extra de salsa (cualquiera de la carta)", precio: 1 },

  pan: [
    { id: "pan", nombre: "Ración de pan", precio: 1.6 },
    { id: "pan-sg", nombre: "Ración de pan sin gluten", precio: 1.5 },
  ],

  // ----- Postres caseros -----
  postres: [
    { id: "helados", nombre: "Helados caseros", desc: "Consultar sabores al personal", precio: 6.5 },
    { id: "tarta-quesos", nombre: "Tarta 4 quesos al horno con nueces y miel", desc: "Brie, Valdeón, Idiazábal y queso crema", precio: 8 },
    { id: "setas-dulce", nombre: "Setas, dulce de leche y chocolate blanco", desc: "Helado de setas, tofee de dulce de leche, trufa y Baileys y espuma de chocolate blanco", precio: 9 },
    { id: "tarta-choco", nombre: "Tarta de chocolate y queso crema", precio: 8 },
    { id: "torrija", nombre: "Torrija de brioche con confitura de naranja", desc: "Peta zetas y helado de chocolate con harisa", precio: 9 },
    { id: "donut", nombre: "Donut a la brasa", desc: "Peta zeta de lima, gel de manzana, helado de vainilla y espuma de manzana", precio: 9 },
    { id: "coulant-caramelo", nombre: "Coulant de caramelo con nueces y helado de vainilla", precio: 7.5 },
    { id: "coulant-blanco", nombre: "Coulant de chocolate blanco con helado de frutos rojos", precio: 7.5 },
    { id: "coulant-choco", nombre: "Coulant de chocolate con helado de nata", precio: 7.5 },
  ],
};

// Índice rápido id -> plato
window.MENU_INDEX = (function () {
  const idx = {};
  const add = (p, tipo) => { idx[p.id] = Object.assign({ tipo }, p); };
  MENU.entrantes.forEach(c => c.platos.forEach(p => add(p, "entrante")));
  MENU.segundos.forEach(c => c.platos.forEach(p => add(p, "segundo")));
  MENU.guarniciones.forEach(p => add(p, "guarnicion"));
  MENU.postres.forEach(p => add(p, "postre"));
  MENU.pan.forEach(p => add(p, "pan"));
  add(MENU.salsaExtra, "extra");
  return idx;
})();
