// =====================================================================
//  CONFIGURACIÓN DEL ADMINISTRADOR
//  Cambia aquí la fecha, la hora o los datos del restaurante.
//  Al subir el cambio a GitHub, Vercel actualiza la web sola.
// =====================================================================
window.CONFIG = {
  grupo: "AMIGUETES DE BENAVENTE",

  evento: {
    fechaISO: "2026-12-27",               // formato AAAA-MM-DD
    fechaTexto: "domingo 27 de diciembre de 2026",
    hora: "15:00",
    titulo: "Comida de Navidad 2026",
  },

  restaurante: {
    nombre: "Las Cubas Grill",
    direccion: "Calle Portugal, 51-53",
    cp: "24750",
    localidad: "La Bañeza (León)",
    telefono: "987 354 908",
    telefonoLink: "+34987354908",
    mapa: "https://www.google.com/maps/search/?api=1&query=Las+Cubas+Grill+Calle+Portugal+51+La+Ba%C3%B1eza",
  },

  // Cómo se calcula el presupuesto aproximado
  estimacion: {
    // Los entrantes se comparten: se estima que cada persona "consume"
    // el equivalente a 3/4 de un plato (≈ 3 platos repartidos entre 4).
    platosEntrantePorPersona: 0.75,
    maxEntrantes: 3,           // cuántos entrantes puede marcar cada persona
  },
};
