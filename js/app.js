/* ============================================
   MIINVENTARIO - LÓGICA DE LA APLICACIÓN
   CRUD de equipos + búsqueda + filtros + resumen
   Los datos se guardan en localStorage con la
   clave "miinventario_equipos".
   ============================================ */

// ---------- Constantes ----------

// Clave con la que guardamos los equipos en localStorage
const CLAVE_ALMACEN = "miinventario_equipos";

// Límite de unidades para considerar el stock como bajo
const LIMITE_STOCK_BAJO = 2;

// ---------- Referencias a los elementos de la página ----------

const campoNombre = document.getElementById("campo-nombre");
const campoCategoria = document.getElementById("campo-categoria");
const campoCantidad = document.getElementById("campo-cantidad");
const campoUbicacion = document.getElementById("campo-ubicacion");
const campoEstado = document.getElementById("campo-estado");
const campoFecha = document.getElementById("campo-fecha");
const campoIdOculto = document.getElementById("equipo-id");

const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroEstado = document.getElementById("filtro-estado");

const cuerpoTabla = document.getElementById("cuerpo-tabla");
const tituloFormulario = document.getElementById("titulo-formulario");
const botonGuardar = document.getElementById("boton-guardar");

let equipos = [];

// ---------- Carga y guardado de datos ----------

// Carga la lista de equipos desde localStorage.
// Si es la primera visita, usa los datos iniciales del Excel.
function cargarEquipos() {
  const guardados = localStorage.getItem(CLAVE_ALMACEN);
  if (guardados) {
    equipos = JSON.parse(guardados);
  } else {
    // Primera visita: copiamos los datos iniciales del Excel
    equipos = EQUIPOS_INICIALES.map(function (e) { return { ...e }; });
    guardarEquipos();
  }
}

// Guarda la lista completa en localStorage
function guardarEquipos() {
  localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(equipos));
}

// ---------- Utilidades ----------

// Devuelve el id más alto + 1 para el siguiente equipo
function siguienteId() {
  let mayor = 0;
  for (const e of equipos) {
    if (e.id > mayor) {
      mayor = e.id;
    }
  }
  return mayor + 1;
}

// Pone la primera letra en mayúscula
function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Textos legibles para categorías y estados
const NOMBRES_CATEGORIAS = {
  "portatil": "Portátil",
  "sobremesa": "Sobremesa",
  "monitor": "Monitor",
  "periferico": "Periférico",
  "red": "Red",
  "impresora": "Impresora",
  "cable": "Cable",
  "otro": "Otro"
};

const NOMBRES_ESTADOS = {
  "operativo": "Operativo",
  "en-reparacion": "En reparación",
  "averiado": "Averiado",
  "baja": "Baja",
  "sin-registrar": "Sin registrar"
};

// Convierte "2023-09-01" en "01/09/2023" para la tabla
function formatearFecha(fecha) {
  if (!fecha) {
    return "-";
  }
  const partes = fecha.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// ---------- Resumen (tarjetas de arriba) ----------

function actualizarResumen() {
  let unidades = 0;
  let stockBajo = 0;
  let averiados = 0;

  for (const e of equipos) {
    unidades = unidades + e.cantidad;
    if (e.cantidad <= LIMITE_STOCK_BAJO) stockBajo = stockBajo + 1;
    if (e.estado === "averiado") averiados = averiados + 1;
  }

  document.getElementById("resumen-registrados").textContent = equipos.length;
  document.getElementById("resumen-unidades").textContent = unidades;
  document.getElementById("resumen-stock").textContent = stockBajo;
  document.getElementById("resumen-averiados").textContent = averiados;
}

// ---------- Búsqueda y filtros ----------

// Devuelve los equipos que cumplen los tres criterios a la vez
function filtrarEquipos() {
  const texto = buscador.value.toLowerCase().trim();
  const categoriaElegida = filtroCategoria.value;
  const estadoElegido = filtroEstado.value;

  return equipos.filter(function (e) {
    // Búsqueda por nombre o ubicación
    const coincideTexto = (e.referencia || "").toLowerCase().includes(texto) || e.nombre.toLowerCase().includes(texto) ||
      e.ubicacion.toLowerCase().includes(texto);

    // Filtro por categoría y estado
    const coincideCategoria = categoriaElegida === "" || e.categoria === categoriaElegida;
    const coincideEstado = estadoElegido === "" || e.estado === estadoElegido;

    return coincideTexto && coincideCategoria && coincideEstado;
  });
}

// ---------- Tabla ----------

// Pinta la tabla con los equipos filtrados
function mostrarTabla() {
  const lista = filtrarEquipos();
  const mensajeVacio = document.getElementById("mensaje-vacio");

  cuerpoTabla.innerHTML = "";

  if (lista.length === 0) {
    mensajeVacio.classList.remove("oculto");
  } else {
    mensajeVacio.classList.add("oculto");
  }

  for (const equipo of lista) {
    // Fila nueva
    const fila = document.createElement("tr");

    // Si hay poco stock, destaco la fila en amarillo
    if (equipo.cantidad <= LIMITE_STOCK_BAJO) {
      fila.classList.add("fila-stock-bajo");
    }

    const celdaReferencia = document.createElement("td");
    celdaReferencia.textContent = equipo.referencia || "INV-" + String(equipo.id).padStart(4, "0");
    fila.appendChild(celdaReferencia);

    // Celda: nombre
    const celdaNombre = document.createElement("td");
    celdaNombre.textContent = equipo.nombre;
    fila.appendChild(celdaNombre);

    // Celda: categoría
    const celdaCategoria = document.createElement("td");
    celdaCategoria.className = "columna-ocultable";
    celdaCategoria.textContent = NOMBRES_CATEGORIAS[equipo.categoria];
    fila.appendChild(celdaCategoria);

    // Celda: cantidad
    const celdaCantidad = document.createElement("td");
    celdaCantidad.textContent = equipo.cantidad;
    fila.appendChild(celdaCantidad);

    // Celda: ubicación
    const celdaUbicacion = document.createElement("td");
    celdaUbicacion.textContent = equipo.ubicacion;
    fila.appendChild(celdaUbicacion);

    // Celda: estado (con su badge de color)
    const celdaEstado = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "badge badge-" + equipo.estado;
    badge.textContent = NOMBRES_ESTADOS[equipo.estado];
    celdaEstado.appendChild(badge);
    fila.appendChild(celdaEstado);

    // Celda: fecha de compra
    const celdaFecha = document.createElement("td");
    celdaFecha.className = "columna-ocultable";
    celdaFecha.textContent = formatearFecha(equipo.fecha);
    fila.appendChild(celdaFecha);

    // Celda: botones de editar y borrar
    const celdaAcciones = document.createElement("td");
    const botonEditar = document.createElement("button");
    botonEditar.className = "boton-accion boton-editar";
    botonEditar.textContent = "Editar";
    botonEditar.addEventListener("click", function () {
      editarEquipo(equipo.id);
    });

    const botonBorrar = document.createElement("button");
    botonBorrar.className = "boton-accion boton-borrar";
    botonBorrar.textContent = "Borrar";
    botonBorrar.addEventListener("click", function () {
      borrarEquipo(equipo.id);
    });

    celdaAcciones.appendChild(botonEditar);
    celdaAcciones.appendChild(botonBorrar);
    fila.appendChild(celdaAcciones);

    cuerpoTabla.appendChild(fila);
  }

  actualizarResumen();
}

// ---------- Formulario ----------

// Comprueba los campos obligatorios antes de guardar
function validarFormulario() {
  let valido = true;

  // Quitamos los errores anteriores
  const conError = document.querySelectorAll(".invalido");
  for (const campo of conError) {
    campo.classList.remove("invalido");
  }

  // Campos de texto y listas obligatorios
  if (campoNombre.value.trim() === "") {
    campoNombre.classList.add("invalido");
    valido = false;
  }
  if (campoCategoria.value === "") {
    campoCategoria.classList.add("invalido");
    valido = false;
  }
  if (campoUbicacion.value.trim() === "") {
    campoUbicacion.classList.add("invalido");
    valido = false;
  }

  // La cantidad debe ser un número de 1 en adelante
  if (campoCantidad.value === "" || (!Number.isInteger(Number(campoCantidad.value)) || Number(campoCantidad.value) < 1)) {
    campoCantidad.classList.add("invalido");
    valido = false;
  }

  return valido;
}

// Guarda un equipo nuevo o actualiza el que se está editando
function manejarFormulario(evento) {
  evento.preventDefault();

  if (!validarFormulario()) {
    alert("Revisa los campos marcados en rojo.");
    return;
  }

  const idGuardado = campoIdOculto.value;

  const anterior = equipos.find(function (e) { return e.id === Number(idGuardado); });
  const equipo = {
    ...anterior,
    nombre: campoNombre.value.trim(),
    categoria: campoCategoria.value,
    cantidad: Number(campoCantidad.value),
    ubicacion: campoUbicacion.value.trim(),
    estado: campoEstado.value,
    fecha: campoFecha.value
  };

  if (idGuardado === "") {
    // Alta: equipo nuevo
    equipo.id = siguienteId();
    equipo.referencia = "INV-" + String(equipo.id).padStart(4, "0");
    equipos.push(equipo);
  } else {
    // Edición: sustituimos el equipo con ese id
    const id = Number(idGuardado);
    equipos = equipos.map(function (e) {
      if (e.id === id) {
        equipo.id = id;
        return equipo;
      }
      return e;
    });
  }

  guardarEquipos();
  limpiarFormulario();
  mostrarTabla();
}

// Rellena el formulario con los datos del equipo elegido
function editarEquipo(id) {
  const equipo = equipos.find(function (e) {
    return e.id === id;
  });

  if (!equipo) {
    return;
  }

  campoIdOculto.value = equipo.id;
  campoNombre.value = equipo.nombre;
  campoCategoria.value = equipo.categoria;
  campoCantidad.value = equipo.cantidad;
  campoUbicacion.value = equipo.ubicacion;
  campoEstado.value = equipo.estado;
  campoFecha.value = equipo.fecha;

  tituloFormulario.textContent = "Editar equipo";
  botonGuardar.textContent = "Guardar cambios";
  campoNombre.focus();
}

function borrarEquipo(id) {
  const equipo = equipos.find(function (e) {
    return e.id === id;
  });

  if (confirm("¿Seguro que quieres borrar este equipo?")) {
    equipos = equipos.filter(function (e) {
      return e.id !== id;
    });
    guardarEquipos();
    mostrarTabla();
  }
}

// Deja el formulario vacío y preparado para un alta
function limpiarFormulario() {
  campoIdOculto.value = "";
  campoNombre.value = "";
  campoCategoria.value = "";
  campoCantidad.value = "1";
  campoUbicacion.value = "";
  campoEstado.value = "sin-registrar";
  campoFecha.value = "";

  tituloFormulario.textContent = "Añadir equipo";
  botonGuardar.textContent = "Guardar";

  const conError = document.querySelectorAll(".invalido");
  for (const campo of conError) {
    campo.classList.remove("invalido");
  }
}

// ---------- Eventos ----------

// Cada cambio en el buscador o los filtros refresca la tabla
buscador.addEventListener("input", mostrarTabla);
filtroCategoria.addEventListener("change", mostrarTabla);
filtroEstado.addEventListener("change", mostrarTabla);

document.getElementById("formulario-equipo").addEventListener("submit", manejarFormulario);

document.getElementById("boton-cancelar").addEventListener("click", limpiarFormulario);

// ---------- Inicio ----------

cargarEquipos();
mostrarTabla();
