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

  // Confirmación y pago por adelantado
  reserva: {
    fechaLimiteTexto: "lunes 21 de diciembre",   // hasta cuándo se puede confirmar
    anticipo: 30,                                // % que se paga al reservar
  },
};
