/* MiInventario: 22 referencias de Mi_INVENTARIO.xlsx (275 unidades).
   Solo se cargan en la primera visita; después se usa localStorage. */
const EQUIPOS_INICIALES = [
  { id: 1, referencia: "INV-0001", nombre: "Teclado Logitech", categoria: "periferico", modelo: "Logitech", cantidad: 17, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 2, referencia: "INV-0002", nombre: "Ratón Logitech", categoria: "periferico", modelo: "Logitech", cantidad: 16, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 3, referencia: "INV-0003", nombre: "Cable de Alimentación", categoria: "cable", modelo: "", cantidad: 42, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 4, referencia: "INV-0004", nombre: "Cable VGA", categoria: "cable", modelo: "", cantidad: 10, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 5, referencia: "INV-0005", nombre: "Cable HDMI-HDMI", categoria: "cable", modelo: "", cantidad: 45, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 6, referencia: "INV-0006", nombre: "Cable DisplayPort-DisplayPort", categoria: "cable", modelo: "", cantidad: 8, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 7, referencia: "INV-0007", nombre: "Cable HDMI-DisplayPort", categoria: "cable", modelo: "", cantidad: 16, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 8, referencia: "INV-0008", nombre: "Cascos Jabra", categoria: "periferico", modelo: "Jabra", cantidad: 22, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 9, referencia: "INV-0009", nombre: "Cascos Poly", categoria: "periferico", modelo: "Poly", cantidad: 12, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 10, referencia: "INV-0010", nombre: "Smartphone", categoria: "otro", modelo: "", cantidad: 1, ubicacion: "", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 11, referencia: "INV-0011", nombre: "Pantallas Benq", categoria: "monitor", modelo: "Benq", cantidad: 14, ubicacion: "Almacén", asignado: "", estado: "sin-registrar", observaciones: "Comedor", fecha: "" },
  { id: 12, referencia: "INV-0012", nombre: "Teclado Antiguo", categoria: "periferico", modelo: "Antiguo", cantidad: 1, ubicacion: "", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 13, referencia: "INV-0013", nombre: "Equipo", categoria: "sobremesa", modelo: "", cantidad: 13, ubicacion: "", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 14, referencia: "INV-0014", nombre: "Webcam", categoria: "periferico", modelo: "-", cantidad: 1, ubicacion: "Sala", asignado: "Isabel Pacheco", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 15, referencia: "INV-0015", nombre: "Webcam AMDIS03B", categoria: "periferico", modelo: "AMDIS03B", cantidad: 1, ubicacion: "Sala", asignado: "Jose Luis Blanca", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 16, referencia: "INV-0016", nombre: "Webcam Natec", categoria: "periferico", modelo: "Natec", cantidad: 1, ubicacion: "Sala", asignado: "Marta Guarino", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 17, referencia: "INV-0017", nombre: "Webcam Natec", categoria: "periferico", modelo: "Natec", cantidad: 1, ubicacion: "Sala", asignado: "Estefanía Chaparro", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 18, referencia: "INV-0018", nombre: "Webcam Coolbox", categoria: "periferico", modelo: "Coolbox", cantidad: 1, ubicacion: "Sala", asignado: "Ainara Tobarías", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 19, referencia: "INV-0019", nombre: "Webcam Logi", categoria: "periferico", modelo: "Logi", cantidad: 1, ubicacion: "Sala", asignado: "Aranzazu Mora", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 20, referencia: "INV-0020", nombre: "Equipo", categoria: "sobremesa", modelo: "", cantidad: 1, ubicacion: "Redes superior", asignado: "", estado: "averiado", observaciones: "", fecha: "" },
  { id: 21, referencia: "INV-0021", nombre: "Equipo Completo con dos monitores,teclado y ratón", categoria: "sobremesa", modelo: "", cantidad: 20, ubicacion: "Redes superior", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" },
  { id: 22, referencia: "INV-0022", nombre: "Equipo Completo con dos monitores,teclado y ratón", categoria: "sobremesa", modelo: "", cantidad: 31, ubicacion: "Sala", asignado: "", estado: "sin-registrar", observaciones: "", fecha: "" }
];
