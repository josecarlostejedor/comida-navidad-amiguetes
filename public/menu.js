// =====================================================================
//  MENÚS DE GRUPO DE LAS CUBAS GRILL (precio cerrado por comensal)
//  Transcritos del PDF «MENUS GRUPOS LAS CUBAS 2027».
//  Si el restaurante cambia algún plato o precio, edítalo aquí.
//  "precio" es lo que paga cada comensal por ese menú.
// =====================================================================
window.MENU = {
  // Lo que llevan TODOS los menús
  incluye: {
    postre: "Tarta de queso y cuajada con caramelo y galleta",
    bebida: ["Café", "Vino Castelo Nouveau", "Agua y gaseosa"],
  },

  menus: [
    {
      id: "menu-1", numero: 1, precio: 30,
      platos: [
        "Tabla de curados",
        "Croquetas",
        "Secreto de cerdo a la brasa con patata risolada",
      ],
    },
    {
      id: "menu-2", numero: 2, precio: 36,
      platos: [
        "Tortilla de patata con cebolla trufada",
        "Parrillada de carnes con patatas fritas",
      ],
    },
    {
      id: "menu-3", numero: 3, precio: 42,
      platos: [
        "Hojaldre de cecina, manzana y salsa de queso azul",
        "Lasaña de boloñesa y queso ahumado",
        "Muslo de gallo de corral con crema de castaña y salsa de vino tinto",
      ],
    },
    {
      id: "menu-4", numero: 4, precio: 50,
      platos: [
        "Hojaldre de salmón y gambas con salsa americana",
        "Dorada al horno con verduras",
        "Muslo de pintada relleno de foie y pasas con salsa demi-glace y su parmentier",
      ],
    },
    {
      id: "menu-5", numero: 5, precio: 65,
      platos: [
        "Canutillo de cecina relleno de manzana y foie",
        "Corvina a la espalda y espárragos trigueros",
        "Lingote de lechazo con parmentier de trufa y ajonegro",
      ],
    },
  ],
};

// Índice rápido id -> menú (con su nombre "Menú N")
window.MENU_INDEX = (function () {
  const idx = {};
  MENU.menus.forEach(m => { idx[m.id] = Object.assign({ nombre: "Menú " + m.numero }, m); });
  return idx;
})();
