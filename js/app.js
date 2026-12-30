"use strict";

/* Secciones y frases del documento «Observaciones genéricas para el alumnado» */
var SECCIONES = [
  { titulo: "Entrega de tareas y plazos", frases: [
    "No ha entregado varias de las tareas y prácticas propuestas durante el trimestre, lo que ha impedido valorar la adquisición de los aprendizajes.",
    "Entrega los trabajos de forma irregular y, en ocasiones, incompletos, por lo que no alcanza los criterios de evaluación establecidos.",
    "Debe mejorar la planificación y entrega puntual de las actividades para poder superar la materia."
  ]},
  { titulo: "Trabajo en clase, atención y participación", frases: [
    "Muestra escasa constancia en el trabajo diario y no aprovecha suficientemente el tiempo de clase.",
    "Se distrae con facilidad durante las explicaciones, lo que hace que pierda indicaciones importantes y repercuta en la calidad de sus trabajos.",
    "Su participación en clase es escasa; debe implicarse más en las actividades individuales y mantener la atención de forma continuada.",
    "Su rendimiento mejora cuando trabaja de forma guiada y mantiene la concentración, pero aún no sostiene ese ritmo de manera autónoma."
  ]},
  { titulo: "Organización, autonomía y presentación", frases: [
    "Le cuesta organizar su trabajo, revisar las instrucciones antes de empezar y comprobar el resultado antes de entregarlo.",
    "Debe ganar autonomía en la resolución de actividades, sin depender constantemente de la ayuda del profesorado o de sus compañeros.",
    "Debe cuidar la presentación de los trabajos (orden, claridad y corrección escrita) y justificar con más detalle los procedimientos y resultados."
  ]},
  { titulo: "Pruebas y comprensión de contenidos", frases: [
    "No ha superado las pruebas realizadas porque presenta dificultades en la comprensión y aplicación de los contenidos trabajados.",
    "Comete errores frecuentes en los procedimientos básicos y necesita repasar los contenidos antes de afrontar nuevas actividades.",
    "Debe reforzar los aprendizajes no adquiridos y practicar con ejercicios similares a los trabajados en clase."
  ]},
  { titulo: "Trabajo en grupo y convivencia", frases: [
    "En el trabajo en grupo participa poco, su aportación es irregular y debe asumir una parte activa respetando los acuerdos comunes.",
    "Trabaja mejor en actividades individuales que en grupo, donde debe mejorar la escucha, la colaboración y el respeto hacia sus compañeros.",
    "Debe cuidar su comportamiento en el aula y respetar las normas de convivencia para favorecer un buen clima de trabajo."
  ]},
  { titulo: "Asistencia y puntualidad", frases: [
    "Las faltas de asistencia reiteradas han dificultado el seguimiento de los contenidos y la realización de las actividades propuestas.",
    "Debe mejorar la puntualidad y la asistencia regular para no perder el ritmo de trabajo de la materia.",
    "Cuando asiste con regularidad, su rendimiento mejora; la continuidad es clave para que alcance los objetivos."
  ]},
  { titulo: "Materiales y herramientas", frases: [
    "No trae con regularidad el material necesario para trabajar en clase, lo que limita su participación en las actividades prácticas.",
    "Debe cuidar el uso de los materiales y herramientas del aula y seguir las normas de seguridad establecidas.",
    "En las actividades prácticas necesita seguir el procedimiento paso a paso y no saltarse las comprobaciones previas."
  ]},
  { titulo: "Evolución y consolidación", frases: [
    "Ha mostrado una evolución positiva durante el trimestre, aunque aún debe consolidar algunos aprendizajes básicos.",
    "Alcanza los objetivos de la materia con un trabajo irregular; con mayor constancia, su calificación podría mejorar notablemente.",
    "Presenta capacidad suficiente, pero su rendimiento está por debajo de sus posibilidades; no debe confiarse."
  ]},
  { titulo: "Vía de recuperación", frases: [
    "Para recuperar, deberá completar las actividades pendientes y demostrar la adquisición de los aprendizajes no superados.",
    "Se recomienda repasar los contenidos del trimestre, entregar las tareas pendientes y consultar las dudas antes de la prueba de recuperación.",
    "Con un trabajo más constante y la entrega de las actividades pendientes, puede alcanzar los objetivos de la materia."
  ]},
  { titulo: "Rendimiento positivo y excelencia", frases: [
    "Muestra una actitud excelente, trabaja con autonomía y constancia, y supera con solvencia los objetivos de la materia.",
    "Participa activamente en clase, colabora con sus compañeros y entrega sus trabajos con gran calidad y puntualidad.",
    "Mantiene un ritmo de trabajo ejemplar; se le anima a seguir profundizando en los contenidos."
  ]}
];

var $ = function (id) { return document.getElementById(id); };

/* ---------- Navegación entre pantallas ---------- */
function mostrarPantalla(nombre) {
  var esDatos = nombre === "datos";
  $("tab-datos").setAttribute("aria-selected", esDatos ? "true" : "false");
  $("tab-observaciones").setAttribute("aria-selected", esDatos ? "false" : "true");
  $("pantalla-datos").hidden = !esDatos;
  $("pantalla-observaciones").hidden = esDatos;
  $("barra-movil").hidden = esDatos;
}
$("tab-datos").addEventListener("click", function () { mostrarPantalla("datos"); });
$("tab-observaciones").addEventListener("click", function () { mostrarPantalla("observaciones"); });

/* ---------- Construcción de las secciones (acordeón) ---------- */
var contenedor = $("secciones");
function alternarAcordeon(indice) {
  var secActual = $("seccion-" + indice);
  var opsActual = $("opciones-sec-" + indice);
  var btnActual = secActual.querySelector(".sec-toggle");
  var estabaAbierta = btnActual.getAttribute("aria-expanded") === "true";

  SECCIONES.forEach(function (_s, k) {
    var fs = $("seccion-" + k);
    var ops = $("opciones-sec-" + k);
    var btn = fs.querySelector(".sec-toggle");
    fs.classList.remove("abierta");
    ops.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  });

  if (!estabaAbierta) {
    secActual.classList.add("abierta");
    opsActual.hidden = false;
    btnActual.setAttribute("aria-expanded", "true");
  }
}

SECCIONES.forEach(function (sec, i) {
  var fs = document.createElement("fieldset");
  fs.className = "seccion";
  fs.id = "seccion-" + i;

  var legend = document.createElement("legend");
  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "sec-toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "opciones-sec-" + i);
  toggle.addEventListener("click", function () { alternarAcordeon(i); });

  var num = document.createElement("span");
  num.className = "sec-num";
  num.textContent = String(i + 1);
  var tit = document.createElement("span");
  tit.className = "sec-titulo";
  tit.textContent = sec.titulo;
  var est = document.createElement("span");
  est.className = "sec-estado";
  est.id = "estado-sec-" + i;
  est.textContent = "Sin incluir";
  var chev = document.createElement("span");
  chev.className = "sec-chevron";
  chev.setAttribute("aria-hidden", "true");
  chev.textContent = "▾";

  toggle.appendChild(num); toggle.appendChild(tit); toggle.appendChild(est); toggle.appendChild(chev);
  legend.appendChild(toggle);
  fs.appendChild(legend);

  var ops = document.createElement("div");
  ops.className = "opciones";
  ops.id = "opciones-sec-" + i;
  ops.hidden = true;

  function opcion(valor, etiqueta, texto, esNinguna) {
    var label = document.createElement("label");
    label.className = "opcion" + (esNinguna ? " ninguna" : "");
    var radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "sec-" + i;
    radio.value = String(valor);
    if (esNinguna) radio.checked = true;
    radio.addEventListener("change", actualizar);
    var chip = document.createElement("span");
    chip.className = "nivel";
    chip.textContent = etiqueta;
    var frase = document.createElement("span");
    frase.className = "frase";
    frase.textContent = texto;
    label.appendChild(radio); label.appendChild(chip); label.appendChild(frase);
    return label;
  }

  ops.appendChild(opcion(-1, "—", "No incluir esta sección", true));
  sec.frases.forEach(function (frase, j) {
    ops.appendChild(opcion(j, "Nivel " + (j + 1), frase, false));
  });

  fs.appendChild(ops);
  contenedor.appendChild(fs);
});

/* ---------- Estado y vista previa ---------- */
function seleccionadas() {
  var elegidas = [];
  SECCIONES.forEach(function (sec, i) {
    var marcada = document.querySelector('input[name="sec-' + i + '"]:checked');
    var v = marcada ? parseInt(marcada.value, 10) : -1;
    var est = $("estado-sec-" + i);
    if (v >= 0) {
      elegidas.push(sec.frases[v]);
      est.textContent = "Nivel " + (v + 1);
      est.classList.add("activa");
    } else {
      est.textContent = "Sin incluir";
      est.classList.remove("activa");
    }
  });
  return elegidas;
}

function datosCabecera() {
  var pares = [
    ["Alumno/a", $("f-nombre").value.trim()],
    ["Grupo", $("f-grupo").value.trim()],
    ["Materia", $("f-materia").value.trim()],
    ["Evaluación", $("f-evaluacion").value.trim()],
    // Nota eliminada: no se introducen calificaciones
  ];
  return pares.filter(function (p) { return p[1] !== ""; });
}

function textoCompuesto() {
  return seleccionadas().join("\n\n");
}

function actualizar() {
  sincronizarActivo();
  var frases = seleccionadas();
  var n = frases.length;

  $("cuenta").textContent = String(n);
  $("cuenta-movil").textContent = n + "/13";
  $("barra-relleno").style.width = (n / 13 * 100) + "%";
  $("progreso-nota").textContent = n === 0
    ? "Elige al menos una frase para generar el PDF."
    : (n === 13 ? "Todas las secciones están incluidas." : "Puedes seguir añadiendo secciones o generar ya el PDF.");

  var datos = datosCabecera();
  var dl = $("doc-datos");
  dl.innerHTML = "";
  datos.forEach(function (p) {
    var dt = document.createElement("dt"); dt.textContent = p[0] + ":";
    var dd = document.createElement("dd"); dd.textContent = p[1];
    dl.appendChild(dt); dl.appendChild(dd);
  });
  dl.hidden = datos.length === 0;

  var evaluacion = $("f-evaluacion").value.trim();
  var sub = $("doc-sub");
  sub.textContent = evaluacion;
  sub.hidden = evaluacion === "";

  var texto = $("doc-texto");
  if (!alumnoActivo()) {
    texto.textContent = "Selecciona un grupo y un alumno/a para ver o editar su observación.";
    texto.classList.add("vacio");
  } else if (n === 0) {
    texto.textContent = "Todavía no has seleccionado ninguna frase. Elige un nivel en alguna de las secciones y el texto aparecerá aquí.";
    texto.classList.add("vacio");
  } else {
    texto.textContent = frases.join("\n\n");
    texto.classList.remove("vacio");
  }

  var listo = n > 0;
  ["btn-pdf", "btn-copiar", "btn-pdf-movil", "btn-copiar-movil"].forEach(function (id) {
    $(id).disabled = !listo;
  });
  prepararImprimible(frases, datos);
  if (!omitirRenderClase) renderClase();
  guardarEstado();
}

function prepararImprimible(frases, datos) {
  var imp = $("imprimible");
  imp.innerHTML = "";
  var h = document.createElement("h1");
  h.textContent = "Observación del alumnado";
  imp.appendChild(h);
  var evaluacion = $("f-evaluacion").value.trim();
  if (evaluacion) {
    var sub = document.createElement("p");
    sub.className = "sub";
    sub.textContent = evaluacion;
    imp.appendChild(sub);
  }
  if (datos.length) {
    var dl = document.createElement("dl");
    datos.forEach(function (p) {
      var dt = document.createElement("dt"); dt.textContent = p[0] + ":";
      var dd = document.createElement("dd"); dd.textContent = p[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
    imp.appendChild(dl);
  }
  var p = document.createElement("p");
  p.className = "texto";
  p.textContent = frases.join("\n\n");
  imp.appendChild(p);
}

["f-nombre", "f-grupo", "f-materia", "f-evaluacion"].forEach(function (id) {
  $(id).addEventListener("input", actualizar);
  $(id).addEventListener("change", actualizar);
});

/* ---------- Mensajes de estado ---------- */
var temporizador = null;
function avisar(mensaje, ok) {
  var est = $("estado");
  est.textContent = mensaje;
  est.classList.toggle("ok", !!ok);
  if (temporizador) clearTimeout(temporizador);
  temporizador = setTimeout(function () {
    est.textContent = "";
    est.classList.remove("ok");
  }, 5000);
}

/* ---------- Copiar texto ---------- */
function copiar() {
  var texto = textoCompuesto();
  if (!texto) return;
  function hecho() { avisar("Texto copiado. Ya puedes pegarlo donde lo necesites.", true); }
  function fallo() {
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      if (document.execCommand("copy")) hecho();
      else avisar("No se ha podido copiar automáticamente; selecciona el texto de la vista previa y cópialo a mano.", false);
    } catch (e) {
      avisar("No se ha podido copiar automáticamente; selecciona el texto de la vista previa y cópialo a mano.", false);
    }
    document.body.removeChild(ta);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(hecho, fallo);
  } else {
    fallo();
  }
}
$("btn-copiar").addEventListener("click", copiar);
$("btn-copiar-movil").addEventListener("click", copiar);

/* ---------- Limpiar ---------- */
$("btn-limpiar").addEventListener("click", function () {
  SECCIONES.forEach(function (sec, i) {
    var ninguna = document.querySelector('input[name="sec-' + i + '"][value="-1"]');
    if (ninguna) ninguna.checked = true;
  });
  // sin campo de nota
  if (!alumnoActivo()) {
    ["f-nombre", "f-grupo", "f-materia"].forEach(function (id) { $(id).value = ""; });
    $("f-evaluacion").value = "";
  }
  actualizar();
  avisar(alumnoActivo()
    ? "Niveles limpiados para este alumno/a; el resto de la clase no se ha tocado."
    : "Selección limpiada. Puedes empezar de nuevo.", true);
});

/* ---------- Clase completa: estado, guardado en el navegador ---------- */
/* Estructura preparada para una futura sincronización con Google Sheets:
   { clase, materia, evaluacion, activoId,
     alumnos: [{ id, nombre, clase, nota, terminado, niveles:[13], textoExtra }] }
   De momento se persiste en localStorage y se exporta a CSV/JSON. */
var CLAVE_GUARDADO = "generador-observaciones-clase-v1";
var estadoClase = { clase: "", materia: "", evaluacion: "", activoId: null, alumnos: [] };
var obsActivaId = null;
var omitirRenderClase = false;
var suprimirGuardado = false;
var copiaDeshacer = null;
var borrarArmado = false;
var contadorId = 0;

function nuevoId() {
  contadorId++;
  return "a" + Date.now().toString(36) + "-" + contadorId + "-" + Math.floor(Math.random() * 1e6).toString(36);
}
function normalizar(s) {
  return String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/\s+/g, " ").trim();
}
function nivelesVacios() { return SECCIONES.map(function () { return -1; }); }
function sanearNiveles(niveles) {
  var salida = nivelesVacios();
  if (Array.isArray(niveles)) {
    niveles.forEach(function (v, i) {
      if (i < SECCIONES.length && typeof v === "number" && v >= 0 && v < SECCIONES[i].frases.length) salida[i] = v;
    });
  }
  return salida;
}
function observacionesDeAlumno(al) {
  if (!Array.isArray(al.observaciones)) {
    al.observaciones = [{
      id: nuevoId(),
      etiqueta: estadoClase.evaluacion || "Primera",
      niveles: sanearNiveles(al.niveles),
      terminado: !!al.terminado
    }];
  }
  return al.observaciones;
}

function actualizarUIEtiqueta(etiqueta) {
  var val = (etiqueta || "").trim();
  document.querySelectorAll("#obs-etiqueta-bar .etiqueta-pill").forEach(function (btn) {
    btn.classList.toggle("activa", btn.getAttribute("data-etiqueta") === val);
  });
  var custom = $("obs-etiqueta-custom");
  if (custom) {
    var esPreset = ["Primera", "Segunda", "Ordinaria"].indexOf(val) !== -1;
    custom.value = esPreset ? "" : val;
  }
  if ($("f-evaluacion")) $("f-evaluacion").value = val;
}
function comentarioDeAlumno(al) {
  var partes = [];
  al.niveles.forEach(function (v, i) {
    if (v >= 0 && SECCIONES[i].frases[v]) partes.push(SECCIONES[i].frases[v]);
  });
  if (al.textoExtra) partes.push(al.textoExtra);
  return partes.join("\n\n");
}
function seccionesDeAlumno(al) {
  return al.niveles.filter(function (v) { return v >= 0; }).length;
}
function alumnoActivo() {
  if (!estadoClase.activoId) return null;
  for (var i = 0; i < estadoClase.alumnos.length; i++) {
    if (estadoClase.alumnos[i].id === estadoClase.activoId) return estadoClase.alumnos[i];
  }
  return null;
}
function nivelesActuales() {
  return SECCIONES.map(function (sec, i) {
    var marcada = document.querySelector('input[name="sec-' + i + '"]:checked');
    return marcada ? parseInt(marcada.value, 10) : -1;
  });
}
function aplicarNiveles(niveles) {
  SECCIONES.forEach(function (sec, i) {
    var radio = document.querySelector('input[name="sec-' + i + '"][value="' + niveles[i] + '"]');
    if (radio) radio.checked = true;
  });
}

function guardarEstado() {
  if (suprimirGuardado) { suprimirGuardado = false; return; }
  try {
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(estadoClase));
  } catch (e) { /* almacenamiento no disponible: se sigue trabajando en memoria */ }
  if (window.fbObservaciones && window.fbObservaciones.guardarEstadoRemoto) {
    window.fbObservaciones.guardarEstadoRemoto(estadoClase);
  }
}

function cargarEstado() {
  var crudo = null;
  try { crudo = localStorage.getItem(CLAVE_GUARDADO); } catch (e) { crudo = null; }
  if (!crudo) return;
  try {
    var datos = JSON.parse(crudo);
    if (!datos || !Array.isArray(datos.alumnos)) return;
    estadoClase.clase = String(datos.clase || "");
    estadoClase.materia = String(datos.materia || "");
    estadoClase.evaluacion = String(datos.evaluacion || "");
    estadoClase.activoId = datos.activoId || null;
    estadoClase.alumnos = datos.alumnos.map(function (al) {
      return {
        id: String(al.id || nuevoId()),
        nombre: String(al.nombre || ""),
        clase: String(al.clase || ""),
        nota: String(al.nota == null ? "" : al.nota),
        terminado: !!al.terminado,
        niveles: sanearNiveles(al.niveles),
        textoExtra: String(al.textoExtra || "")
      };
    });
  } catch (e) { return; }
  $("imp-clase").value = estadoClase.clase;
  $("f-materia").value = estadoClase.materia;
  $("f-evaluacion").value = estadoClase.evaluacion;
  var activo = alumnoActivo();
  if (activo) poblarEditor(activo);
  else estadoClase.activoId = null;
}

function poblarEditor(al) {
  $("f-nombre").value = al.nombre;
  $("f-grupo").value = al.clase || estadoClase.clase;
  $("f-materia").value = estadoClase.materia;
  $("f-evaluacion").value = estadoClase.evaluacion;
  aplicarNiveles(al.niveles);
}

function sincronizarActivo() {
  estadoClase.clase = $("imp-clase").value.trim();
  estadoClase.materia = $("f-materia").value.trim();
  estadoClase.evaluacion = $("f-evaluacion").value.trim();
  var al = alumnoActivo();
  if (!al) return;
  al.nombre = $("f-nombre").value.trim();
  al.clase = $("f-grupo").value.trim();
  // sin campo de nota
  al.niveles = nivelesActuales();
}

function seleccionarAlumno(id, desplazar) {
  sincronizarActivo();
  var al = null;
  estadoClase.alumnos.forEach(function (a) { if (a.id === id) al = a; });
  if (!al) return;
  estadoClase.activoId = id;
  if (typeof observacionesDeAlumno === "function") {
    var obsLista = observacionesDeAlumno(al);
    if (obsLista.length > 0) {
      var obs = obsLista[0];
      obsActivaId = obs.id;
      al.niveles = sanearNiveles(obs.niveles);
      al.terminado = !!obs.terminado;
      estadoClase.evaluacion = obs.etiqueta || "";
      if (typeof actualizarUIEtiqueta === "function") actualizarUIEtiqueta(obs.etiqueta || "");
    }
  }
  poblarEditor(al);
  actualizar();
  if (typeof actualizarSelectoresObservaciones === "function") {
    actualizarSelectoresObservaciones();
  }
  if (desplazar) {
    mostrarPantalla("observaciones");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

$("btn-desvincular").addEventListener("click", function () {
  sincronizarActivo();
  estadoClase.activoId = null;
  actualizar();
  avisar("Ahora trabajas en modo individual; lo ya guardado de la clase no se ha tocado.", true);
});
$("imp-clase").addEventListener("input", function () {
  estadoClase.clase = $("imp-clase").value.trim();
  guardarEstado();
});

/* ---------- Lista de la clase ---------- */
function avisarImport(mensaje, tipo) {
  var est = $("estado-import");
  est.textContent = mensaje;
  est.className = "estado-import" + (tipo ? " " + tipo : "");
}

function renderClase() {
  var alumnos = estadoClase.alumnos;
  var conComentario = alumnos.filter(function (a) { return comentarioDeAlumno(a) !== ""; }).length;
  var terminados = alumnos.filter(function (a) { return a.terminado; }).length;
  var resumen = $("resumen-clase");
  if (!alumnos.length) {
    resumen.innerHTML = "";
    resumen.textContent = "Alumnado de la clase";
  } else {
    resumen.textContent = "";
    resumen.appendChild(document.createTextNode(
      alumnos.length + (alumnos.length === 1 ? " alumno/a" : " alumnos/as") +
      (estadoClase.clase ? " · " + estadoClase.clase : "") + "  "));
    var detalle = document.createElement("span");
    detalle.textContent = conComentario + " con comentario · " + terminados + " terminados · " +
      (alumnos.length - conComentario) + " sin comentario";
    resumen.appendChild(detalle);
  }

  var activo = alumnoActivo();
  var banner = $("editando");
  if (activo) {
    banner.hidden = false;
    $("editando-texto").textContent = "Editando a " + (activo.nombre || "alumno/a sin nombre") +
      (activo.clase || estadoClase.clase ? " (" + (activo.clase || estadoClase.clase) + ")" : "") +
      ". Los cambios se guardan solos en este navegador.";
  } else {
    banner.hidden = true;
  }

  ["btn-pdf-clase", "btn-exportar-csv", "btn-exportar-json"]
    .forEach(function (id) { if ($(id)) $(id).disabled = alumnos.length === 0; });
  $("btn-deshacer").disabled = !copiaDeshacer;

  var filtroWrap = $("filtro-clase-wrap");
  var filtroSelect = $("filtro-clase");
  var clasesDistintas = Array.isArray(estadoClase.clasesExtra) ? estadoClase.clasesExtra.slice() : [];
  alumnos.forEach(function (al) {
    var c = (al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase";
    if (clasesDistintas.indexOf(c) === -1) clasesDistintas.push(c);
  });

  var listaClasesEl = $("lista-clases-registradas");
  if (listaClasesEl) {
    listaClasesEl.innerHTML = "";
    clasesDistintas.forEach(function (c) {
      var count = alumnos.filter(function (al) {
        return ((al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase") === c;
      }).length;
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "clase-chip";
      var spanNombre = document.createElement("span");
      spanNombre.textContent = c;
      var spanCount = document.createElement("span");
      spanCount.className = "clase-count";
      spanCount.textContent = count + (count === 1 ? " alumno/a" : " alumnos/as");
      chip.appendChild(spanNombre);
      chip.appendChild(spanCount);
      chip.addEventListener("click", function () {
        var sel = $("filtro-clase");
        if (sel) {
          sel.value = c;
          renderClase();
        }
        var alumnadoPanel = document.querySelector(".alumnado-panel");
        if (alumnadoPanel) {
          var btn = alumnadoPanel.querySelector(".card-acordeon-btn");
          var body = alumnadoPanel.querySelector(".card-acordeon-body");
          if (btn && body && body.hidden) {
            btn.setAttribute("aria-expanded", "true");
            body.hidden = false;
          }
          alumnadoPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
      listaClasesEl.appendChild(chip);
    });
  }

  var claseSeleccionada = "";
  if (filtroWrap && filtroSelect) {
    var prev = filtroSelect.value;
    filtroSelect.innerHTML = "";
    var optTodas = document.createElement("option");
    optTodas.value = "";
    optTodas.textContent = "Todas las clases (" + alumnos.length + ")";
    filtroSelect.appendChild(optTodas);
    clasesDistintas.forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      filtroSelect.appendChild(opt);
    });
    if (prev && clasesDistintas.indexOf(prev) !== -1) {
      filtroSelect.value = prev;
      claseSeleccionada = prev;
    } else {
      filtroSelect.value = "";
    }
    filtroWrap.hidden = false;
  }

  var alumnosVisibles = claseSeleccionada
    ? alumnos.filter(function (al) {
        return ((al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase") === claseSeleccionada;
      })
    : alumnos;

  var lista = $("lista-alumnos");
  lista.innerHTML = "";
  if (!alumnosVisibles.length) {
    var vacio = document.createElement("div");
    vacio.className = "lista-vacia";
    vacio.textContent = "Todavía no hay alumnado importado. Importa un archivo JSON, Excel o CSV, pega los nombres o añade un alumno/a suelto.";
    lista.appendChild(vacio);
    return;
  }

  alumnosVisibles.forEach(function (al) {
    var comentario = comentarioDeAlumno(al);
    var nSec = seccionesDeAlumno(al);
    var fila = document.createElement("div");
    fila.className = "alumno-row" + (activo && activo.id === al.id ? " activa" : "");

    var main = document.createElement("div");
    main.className = "alumno-main";
    var nombre = document.createElement("div");
    nombre.className = "alumno-nombre";
    nombre.textContent = al.nombre || "Sin nombre";
    var meta = document.createElement("div");
    meta.className = "alumno-meta";
    var pill = document.createElement("span");
    if (al.terminado) { pill.className = "pill fin"; pill.textContent = "Terminado"; }
    else if (comentario) { pill.className = "pill con"; pill.textContent = "Con comentario"; }
    else { pill.className = "pill"; pill.textContent = "Sin comentario"; }
    meta.appendChild(pill);
    var metaTexto = document.createElement("span");
    metaTexto.textContent = [al.clase || estadoClase.clase, nSec + "/13 secciones"]
      .filter(Boolean).join(" · ");
    meta.appendChild(metaTexto);
    main.appendChild(nombre); main.appendChild(meta);
    var obsLista = observacionesDeAlumno(al);
    var obsChips = document.createElement("div");
    obsChips.className = "alumno-obs-chips";
    obsLista.forEach(function (obs) {
      var chipSpan = document.createElement("span");
      chipSpan.className = "obs-chip-btn";
      chipSpan.style.cursor = "default";
      chipSpan.textContent = obs.etiqueta || "Sin etiqueta";
      chipSpan.title = "Observación asociada (se gestiona en la pestaña Observaciones)";
      obsChips.appendChild(chipSpan);
    });
    main.appendChild(obsChips);
    fila.appendChild(main);

    var acciones = document.createElement("div");
    acciones.className = "alumno-acciones";
    function boton(texto, clase, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn small" + (clase ? " " + clase : "");
      b.textContent = texto;
      b.addEventListener("click", fn);
      acciones.appendChild(b);
      return b;
    }
    var btnVerModal = boton("Ver obs.", "", function () {
      if (typeof abrirModalObservacion === "function") abrirModalObservacion(al);
    });
    btnVerModal.title = "Ver las observaciones de este alumno/a en una ventana emergente";
    var btnEditar = boton(activo && activo.id === al.id ? "Viendo" : "Observaciones", "", function () {
      seleccionarAlumno(al.id, true);
    });
    if (activo && activo.id === al.id) btnEditar.disabled = true;
    boton(al.terminado ? "Reabrir" : "Marcar terminado", "", function () {
      al.terminado = !al.terminado;
      actualizar();
    });
    var btnPdf = boton("PDF", "", function () { generarPDFAlumno(al); });
    btnPdf.disabled = !comentario;
    btnPdf.title = comentario ? "Descargar el PDF de este alumno/a" : "Este alumno/a aún no tiene comentario";
    boton("Eliminar", "peligro", function () {
      copiaDeshacer = JSON.parse(JSON.stringify(estadoClase));
      estadoClase.alumnos = estadoClase.alumnos.filter(function (a) { return a.id !== al.id; });
      if (estadoClase.activoId === al.id) estadoClase.activoId = null;
      actualizar();
      avisarImport("Se ha eliminado a " + (al.nombre || "alumno/a sin nombre") + " de la lista. Puedes deshacerlo.", "ok");
    });
    fila.appendChild(acciones);

    var detalles = document.createElement("details");
    detalles.className = "alumno-comentario";
    var sumario = document.createElement("summary");
    sumario.textContent = "Ver comentario";
    var texto = document.createElement("p");
    texto.textContent = comentario || "Todavía no tiene comentario. Pulsa «Editar» y elige un nivel en alguna sección.";
    detalles.appendChild(sumario); detalles.appendChild(texto);
    fila.appendChild(detalles);

    lista.appendChild(fila);
  });
}

/* ---------- Importación del listado ---------- */
function descargarBlob(blob, nombreArchivo) {
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = nombreArchivo;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
}
function descargarTexto(texto, nombreArchivo, tipo) {
  descargarBlob(new Blob([texto], { type: tipo || "text/plain;charset=utf-8" }), nombreArchivo);
}
function slug(s) {
  return normalizar(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/* Niveles que pueden venir en un JSON/CSV exportado: número, «Nivel 2» o la frase */
function nivelDesdeValor(valor, indiceSeccion) {
  if (valor == null || valor === "") return -1;
  if (typeof valor === "number") {
    var n = Math.round(valor);
    /* En la exportación el nivel va 1..n; un 0 se entiende como «sin incluir» */
    if (n >= 1 && n <= SECCIONES[indiceSeccion].frases.length) return n - 1;
    return -1;
  }
  var texto = String(valor).trim();
  var m = texto.match(/nivel\s*(\d+)/i) || texto.match(/^(\d+)$/);
  if (m) {
    var k = parseInt(m[1], 10);
    if (k >= 1 && k <= SECCIONES[indiceSeccion].frases.length) return k - 1;
    return -1;
  }
  var buscada = normalizar(texto);
  for (var j = 0; j < SECCIONES[indiceSeccion].frases.length; j++) {
    if (normalizar(SECCIONES[indiceSeccion].frases[j]) === buscada) return j;
  }
  return -1;
}
function nivelesDesdeObjeto(niveles) {
  var salida = nivelesVacios();
  if (Array.isArray(niveles)) {
    niveles.forEach(function (v, i) {
      if (i < SECCIONES.length) salida[i] = nivelDesdeValor(v, i);
    });
  } else if (niveles && typeof niveles === "object") {
    Object.keys(niveles).forEach(function (clave) {
      var buscada = normalizar(clave);
      SECCIONES.forEach(function (sec, i) {
        if (normalizar(sec.titulo) === buscada || buscada === "seccion " + (i + 1) || buscada === String(i + 1)) {
          salida[i] = nivelDesdeValor(niveles[clave], i);
        }
      });
    });
  }
  return salida;
}

function alumnoDesdeObjeto(obj, clasePorDefecto) {
  if (typeof obj === "string") {
    return { nombre: obj.trim(), clase: clasePorDefecto || "", nota: "", terminado: false, niveles: nivelesVacios(), textoExtra: "" };
  }
  if (!obj || typeof obj !== "object") return null;
  var nombre = obj.nombre || obj.alumno || obj.alumna || obj["alumno/a"] || obj.estudiante || obj.name || "";
  var apellidos = obj.apellidos || obj.apellido || "";
  if (apellidos && normalizar(nombre).indexOf(normalizar(apellidos)) === -1) {
    nombre = (nombre + " " + apellidos).trim();
  }
  var niveles = nivelesDesdeObjeto(obj.niveles || obj.secciones || null);
  var tieneNiveles = niveles.some(function (v) { return v >= 0; });
  var comentario = obj.comentario || obj.observacion || obj.observación || "";
  return {
    nombre: String(nombre).trim(),
    clase: String(obj.clase || obj.grupo || obj.curso || clasePorDefecto || "").trim(),
    nota: String(obj.nota != null ? obj.nota : (obj.calificacion != null ? obj.calificacion : (obj.calificación != null ? obj.calificación : ""))).trim(),
    terminado: !!(obj.terminado || obj.completado || obj.hecho),
    niveles: niveles,
    textoExtra: (!tieneNiveles && comentario) ? String(comentario).trim() : ""
  };
}

/* Acepta: lista de nombres, lista de objetos, {clase, alumnado:[...]},
   o un objeto cuyas claves son clases y cuyos valores son listas. */
function alumnosDesdeJSON(datos) {
  var clase = "";
  var items = [];
  if (Array.isArray(datos)) {
    items = datos.map(function (item) { return { item: item, clase: "" }; });
  } else if (datos && typeof datos === "object") {
    clase = String(datos.clase || datos.grupo || datos.curso || "").trim();
    var lista = datos.alumnado || datos.alumnos || datos.alumnas || datos.estudiantes ||
      datos.lista || datos.nombres || null;
    if (Array.isArray(lista)) {
      items = lista.map(function (item) { return { item: item, clase: clase }; });
    } else {
      Object.keys(datos).forEach(function (clave) {
        if (Array.isArray(datos[clave])) {
          datos[clave].forEach(function (item) { items.push({ item: item, clase: clave }); });
          if (!clase) clase = clave;
        }
      });
    }
    if (datos.materia) estadoClase.materia = String(datos.materia);
    if (datos.evaluacion || datos.evaluación) estadoClase.evaluacion = String(datos.evaluacion || datos.evaluación);
  }
  var alumnos = items.map(function (x) { return alumnoDesdeObjeto(x.item, x.clase); })
    .filter(function (a) { return a && a.nombre; });
  return { clase: clase, alumnos: alumnos };
}

/* Tabla (CSV o Excel) -> alumnado, detectando cabeceras */
function alumnosDesdeTabla(filas) {
  var limpias = filas.map(function (fila) {
    return fila.map(function (c) { return String(c == null ? "" : c).trim(); });
  }).filter(function (fila) { return fila.some(function (c) { return c !== ""; }); });
  if (!limpias.length) return { clase: "", alumnos: [] };

  var cabecera = limpias[0].map(normalizar);
  function buscar(patrones) {
    for (var i = 0; i < cabecera.length; i++) {
      for (var j = 0; j < patrones.length; j++) {
        if (patrones[j].test(cabecera[i])) return i;
      }
    }
    return -1;
  }
  var iNombre = buscar([/^nombre/, /alumno/, /estudiante/, /^name/]);
  var iApellidos = buscar([/^apellidos?/]);
  var iClase = buscar([/^clase/, /^grupo/, /^curso/]);
  var iTerminado = buscar([/^terminado/, /^completado/]);
  var iComentario = buscar([/^comentario/, /^observacion/]);
  var columnasSeccion = SECCIONES.map(function (sec) {
    return cabecera.indexOf(normalizar(sec.titulo));
  });
  var hayCabecera = iNombre >= 0 || iClase >= 0 ||
    columnasSeccion.some(function (i) { return i >= 0; });
  if (iNombre < 0) iNombre = 0;

  var alumnos = [];
  var claseDetectada = "";
  limpias.slice(hayCabecera ? 1 : 0).forEach(function (fila) {
    var nombre = fila[iNombre] || "";
    if (iApellidos >= 0 && fila[iApellidos] && normalizar(nombre).indexOf(normalizar(fila[iApellidos])) === -1) {
      nombre = (nombre + " " + fila[iApellidos]).trim();
    }
    if (!nombre) return;
    var clase = iClase >= 0 ? (fila[iClase] || "") : "";
    if (clase && !claseDetectada) claseDetectada = clase;
    var niveles = nivelesVacios();
    columnasSeccion.forEach(function (col, i) {
      if (col >= 0) niveles[i] = nivelDesdeValor(fila[col], i);
    });
    var tieneNiveles = niveles.some(function (v) { return v >= 0; });
    alumnos.push({
      nombre: nombre,
      clase: clase,
      terminado: iTerminado >= 0 && /^(si|sí|x|true|1)$/i.test(fila[iTerminado] || ""),
      niveles: niveles,
      textoExtra: (!tieneNiveles && iComentario >= 0) ? (fila[iComentario] || "") : ""
    });
  });
  return { clase: claseDetectada, alumnos: alumnos };
}

function parsearCSV(texto) {
  var primeraLinea = texto.split(/\r?\n/)[0] || "";
  var candidatos = [";", ",", "\t", "|"];
  var delimitador = ",";
  var mejor = -1;
  candidatos.forEach(function (d) {
    var n = primeraLinea.split(d).length - 1;
    if (n > mejor) { mejor = n; delimitador = d; }
  });
  var filas = [], fila = [], campo = "", entreComillas = false;
  for (var i = 0; i < texto.length; i++) {
    var c = texto[i];
    if (entreComillas) {
      if (c === '"') {
        if (texto[i + 1] === '"') { campo += '"'; i++; }
        else entreComillas = false;
      } else campo += c;
    } else if (c === '"') {
      entreComillas = true;
    } else if (c === delimitador) {
      fila.push(campo); campo = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      fila.push(campo); campo = "";
      filas.push(fila); fila = [];
    } else campo += c;
  }
  if (campo !== "" || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}

/* Lectura mínima de .xlsx sin librerías: ZIP + XML de la primera hoja */
function extraerEntradaZip(buffer, entrada) {
  var vista = new DataView(buffer);
  var desplazamientoLocal = entrada.desplazamientoLocal;
  if (vista.getUint32(desplazamientoLocal, true) !== 0x04034b50) {
    return Promise.reject(new Error("Archivo Excel dañado."));
  }
  var nombreLen = vista.getUint16(desplazamientoLocal + 26, true);
  var extraLen = vista.getUint16(desplazamientoLocal + 28, true);
  var inicio = desplazamientoLocal + 30 + nombreLen + extraLen;
  var datos = buffer.slice(inicio, inicio + entrada.tamComprimido);
  if (entrada.metodo === 0) return Promise.resolve(datos);
  if (entrada.metodo !== 8) return Promise.reject(new Error("Compresión del Excel no admitida."));
  if (typeof DecompressionStream === "undefined") {
    return Promise.reject(new Error("Este navegador no puede descomprimir el Excel; guárdalo como CSV e impórtalo así."));
  }
  var flujo = new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(flujo).arrayBuffer();
}
function leerEntradasZip(buffer) {
  var vista = new DataView(buffer);
  var fin = -1;
  for (var i = buffer.byteLength - 22; i >= 0 && i >= buffer.byteLength - 22 - 65536; i--) {
    if (vista.getUint32(i, true) === 0x06054b50) { fin = i; break; }
  }
  if (fin < 0) throw new Error("No parece un archivo .xlsx válido.");
  var total = vista.getUint16(fin + 10, true);
  var pos = vista.getUint32(fin + 16, true);
  var entradas = {};
  var decodificador = new TextDecoder("utf-8");
  for (var n = 0; n < total; n++) {
    if (vista.getUint32(pos, true) !== 0x02014b50) break;
    var metodo = vista.getUint16(pos + 10, true);
    var tamComprimido = vista.getUint32(pos + 20, true);
    var nombreLen = vista.getUint16(pos + 28, true);
    var extraLen = vista.getUint16(pos + 30, true);
    var comentarioLen = vista.getUint16(pos + 32, true);
    var desplazamientoLocal = vista.getUint32(pos + 42, true);
    var nombre = decodificador.decode(new Uint8Array(buffer, pos + 46, nombreLen));
    entradas[nombre] = { metodo: metodo, tamComprimido: tamComprimido, desplazamientoLocal: desplazamientoLocal };
    pos += 46 + nombreLen + extraLen + comentarioLen;
  }
  return entradas;
}
function textoDeEntrada(buffer, entradas, nombre) {
  if (!entradas[nombre]) return Promise.resolve(null);
  return extraerEntradaZip(buffer, entradas[nombre]).then(function (datos) {
    return new TextDecoder("utf-8").decode(datos);
  });
}
function columnaDesdeReferencia(ref) {
  var letras = (ref.match(/^[A-Z]+/) || ["A"])[0];
  var col = 0;
  for (var i = 0; i < letras.length; i++) col = col * 26 + (letras.charCodeAt(i) - 64);
  return col - 1;
}
function filasDesdeXLSX(buffer) {
  var entradas = leerEntradasZip(buffer);
  return Promise.all([
    textoDeEntrada(buffer, entradas, "xl/sharedStrings.xml"),
    textoDeEntrada(buffer, entradas, "xl/workbook.xml"),
    textoDeEntrada(buffer, entradas, "xl/_rels/workbook.xml.rels")
  ]).then(function (partes) {
    var compartidas = [];
    if (partes[0]) {
      var docC = new DOMParser().parseFromString(partes[0], "application/xml");
      Array.prototype.forEach.call(docC.getElementsByTagNameNS("*", "si"), function (si) {
        compartidas.push(si.textContent);
      });
    }
    var rutaHoja = "xl/worksheets/sheet1.xml";
    if (partes[1] && partes[2]) {
      var docLibro = new DOMParser().parseFromString(partes[1], "application/xml");
      var docRels = new DOMParser().parseFromString(partes[2], "application/xml");
      var hojas = docLibro.getElementsByTagNameNS("*", "sheet");
      if (hojas.length) {
        var rid = hojas[0].getAttribute("r:id") ||
          hojas[0].getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
        Array.prototype.forEach.call(docRels.getElementsByTagNameNS("*", "Relationship"), function (rel) {
          if (rel.getAttribute("Id") === rid) {
            var destino = rel.getAttribute("Target") || "";
            rutaHoja = destino.charAt(0) === "/" ? destino.slice(1)
              : (destino.indexOf("xl/") === 0 ? destino : "xl/" + destino.replace(/^\.\//, ""));
          }
        });
      }
    }
    if (!entradas[rutaHoja]) {
      var candidatas = Object.keys(entradas).filter(function (n) {
        return /^xl\/worksheets\/sheet\d+\.xml$/.test(n);
      }).sort();
      if (candidatas.length) rutaHoja = candidatas[0];
    }
    return textoDeEntrada(buffer, entradas, rutaHoja).then(function (xmlHoja) {
      if (!xmlHoja) throw new Error("No se ha encontrado ninguna hoja en el Excel.");
      var doc = new DOMParser().parseFromString(xmlHoja, "application/xml");
      var filas = [];
      Array.prototype.forEach.call(doc.getElementsByTagNameNS("*", "row"), function (filaXml) {
        var fila = [];
        Array.prototype.forEach.call(filaXml.getElementsByTagNameNS("*", "c"), function (celda) {
          var col = columnaDesdeReferencia(celda.getAttribute("r") || "A1");
          var tipo = celda.getAttribute("t");
          var valor = "";
          var v = celda.getElementsByTagNameNS("*", "v")[0];
          var enLinea = celda.getElementsByTagNameNS("*", "is")[0];
          if (tipo === "s" && v) valor = compartidas[parseInt(v.textContent, 10)] || "";
          else if (enLinea) valor = enLinea.textContent;
          else if (v) valor = v.textContent;
          while (fila.length < col) fila.push("");
          fila[col] = valor;
        });
        filas.push(fila);
      });
      return filas;
    });
  });
}

/* .xls antiguos: se aceptan si en realidad son texto/HTML; el binario BIFF no */
function filasDesdeXLS(buffer) {
  var bytes = new Uint8Array(buffer.slice(0, 8));
  var esOLE = bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
  if (esOLE) {
    throw new Error("Ese .xls es del formato antiguo de Excel. Ábrelo y guárdalo como .xlsx o CSV para importarlo.");
  }
  var texto = new TextDecoder("utf-8").decode(buffer);
  if (/<table[\s>]/i.test(texto)) {
    var doc = new DOMParser().parseFromString(texto, "text/html");
    var filas = [];
    Array.prototype.forEach.call(doc.querySelectorAll("tr"), function (tr) {
      var fila = [];
      Array.prototype.forEach.call(tr.querySelectorAll("th,td"), function (td) {
        fila.push(td.textContent.trim());
      });
      if (fila.length) filas.push(fila);
    });
    return filas;
  }
  return parsearCSV(texto);
}

function incorporarAlumnos(resultado, origen, forzarAnadir) {
  var nuevos = (resultado.alumnos || []).filter(function (a) { return a.nombre; });
  if (!nuevos.length) {
    avisarImport("No se ha encontrado ningún nombre en " + origen + ". Revisa el formato con el ejemplo de arriba.", "error");
    return;
  }
  var claseImportada = (resultado.clase || "").trim() || $("imp-clase").value.trim();
  var sustituir = !forzarAnadir && $("imp-modo").value === "sustituir";
  copiaDeshacer = JSON.parse(JSON.stringify(estadoClase));
  if (sustituir) {
    estadoClase.alumnos = [];
    estadoClase.activoId = null;
  }
  var existentes = {};
  estadoClase.alumnos.forEach(function (a) {
    existentes[normalizar(a.nombre) + "|" + normalizar(a.clase || estadoClase.clase)] = true;
  });
  var anadidos = [], omitidos = 0;
  nuevos.forEach(function (a) {
    var clase = a.clase || claseImportada;
    var clave = normalizar(a.nombre) + "|" + normalizar(clase);
    if (existentes[clave]) { omitidos++; return; }
    existentes[clave] = true;
    var alumno = {
      id: nuevoId(), nombre: a.nombre, clase: clase, nota: a.nota || "",
      terminado: !!a.terminado, niveles: sanearNiveles(a.niveles), textoExtra: a.textoExtra || ""
    };
    estadoClase.alumnos.push(alumno);
    anadidos.push(alumno);
  });
  if (claseImportada) {
    estadoClase.clase = claseImportada;
    $("imp-clase").value = claseImportada;
  }
  $("f-materia").value = estadoClase.materia;
  $("f-evaluacion").value = estadoClase.evaluacion;
  if (anadidos.length && !alumnoActivo()) {
    estadoClase.activoId = anadidos[0].id;
    poblarEditor(anadidos[0]);
  }
  actualizar();
  avisarImport(
    "Importados " + anadidos.length + (anadidos.length === 1 ? " alumno/a" : " alumnos/as") +
    " desde " + origen + (claseImportada ? " · Clase: " + claseImportada : "") +
    (omitidos ? " · " + omitidos + " duplicados omitidos" : "") +
    ". Pulsa «Editar» en cada uno para generar su comentario.",
    anadidos.length ? "ok" : "error");
}

$("imp-archivo").addEventListener("change", function () {
  var archivo = $("imp-archivo").files && $("imp-archivo").files[0];
  if (!archivo) return;
  var nombre = archivo.name;
  var ext = (nombre.split(".").pop() || "").toLowerCase();
  avisarImport("Leyendo «" + nombre + "»…", "");
  var promesa;
  if (ext === "json") {
    promesa = archivo.text().then(function (texto) {
      return alumnosDesdeJSON(JSON.parse(texto));
    });
  } else if (ext === "xlsx") {
    promesa = archivo.arrayBuffer().then(filasDesdeXLSX).then(alumnosDesdeTabla);
  } else if (ext === "xls") {
    promesa = archivo.arrayBuffer().then(filasDesdeXLS).then(alumnosDesdeTabla);
  } else {
    promesa = archivo.text().then(function (texto) {
      var limpio = texto.replace(/^﻿/, "");
      if (/^\s*[\[{]/.test(limpio)) return alumnosDesdeJSON(JSON.parse(limpio));
      return alumnosDesdeTabla(parsearCSV(limpio));
    });
  }
  promesa.then(function (resultado) {
    incorporarAlumnos(resultado, "«" + nombre + "»", false);
  }).catch(function (error) {
    avisarImport("No se ha podido importar «" + nombre + "»: " +
      (error && error.message ? error.message : "formato no reconocido."), "error");
  }).then(function () {
    $("imp-archivo").value = "";
  });
});

$("btn-importar-texto").addEventListener("click", function () {
  var lineas = $("imp-texto").value.split(/\r?\n/).map(function (l) { return l.trim(); })
    .filter(Boolean);
  if (!lineas.length) {
    avisarImport("Pega primero los nombres, uno por línea.", "error");
    return;
  }
  var alumnos = lineas.map(function (linea) {
    var partes = linea.split(/[;\t]/).map(function (p) { return p.trim(); });
    var clase = partes[1] || "";
    return { nombre: partes[0], clase: clase, terminado: false, niveles: nivelesVacios(), textoExtra: "" };
  });
  incorporarAlumnos({ clase: $("imp-clase").value.trim(), alumnos: alumnos }, "el texto pegado", false);
  $("imp-texto").value = "";
});

function anadirAlumnoManual() {
  var nombre = $("nuevo-nombre").value.trim();
  if (!nombre) {
    avisarImport("Escribe el nombre del alumno/a que quieres añadir.", "error");
    return;
  }
  incorporarAlumnos({
    clase: $("imp-clase").value.trim(),
    alumnos: [{ nombre: nombre, clase: "", nota: "", terminado: false, niveles: nivelesVacios(), textoExtra: "" }]
  }, "la lista", true);
  $("nuevo-nombre").value = "";
}
$("btn-anadir-alumno").addEventListener("click", anadirAlumnoManual);
$("nuevo-nombre").addEventListener("keydown", function (e) {
  if (e.key === "Enter") { e.preventDefault(); anadirAlumnoManual(); }
});

$("btn-ejemplo-json").addEventListener("click", function () {
  var ejemplo = {
    clase: "2.º ESO B",
    alumnado: [
      { nombre: "Lucía García Pérez" },
      { nombre: "Mario Ruiz López" },
      "Sofía Martín Díaz"
    ]
  };
  descargarTexto(JSON.stringify(ejemplo, null, 2), "ejemplo-listado-alumnado.json", "application/json;charset=utf-8");
  avisarImport("Ejemplo JSON descargado: edítalo con tu clase y tu alumnado e impórtalo aquí.", "ok");
});

/* ---------- Acciones sobre toda la clase y exportación ---------- */
function aplicarSeleccion(soloSinComentario) {
  var niveles = nivelesActuales();
  if (!niveles.some(function (v) { return v >= 0; })) {
    avisarImport("Elige primero al menos un nivel en las secciones de abajo y después aplícalo a la clase.", "error");
    $("editor").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  copiaDeshacer = JSON.parse(JSON.stringify(estadoClase));
  var afectados = 0;
  estadoClase.alumnos.forEach(function (al) {
    if (soloSinComentario && comentarioDeAlumno(al)) return;
    al.niveles = niveles.slice();
    afectados++;
  });
  actualizar();
  avisarImport(
    "Selección aplicada a " + afectados + (afectados === 1 ? " alumno/a" : " alumnos/as") +
    (soloSinComentario ? " que no tenían comentario" : " de la clase") +
    ". Puedes deshacerlo o retocar a cada uno con «Editar».", "ok");
}
if ($("btn-aplicar-todos")) $("btn-aplicar-todos").addEventListener("click", function () { aplicarSeleccion(false); });
if ($("btn-aplicar-sin")) $("btn-aplicar-sin").addEventListener("click", function () { aplicarSeleccion(true); });

$("btn-deshacer").addEventListener("click", function () {
  if (!copiaDeshacer) return;
  estadoClase = copiaDeshacer;
  copiaDeshacer = null;
  $("imp-clase").value = estadoClase.clase;
  $("f-materia").value = estadoClase.materia;
  $("f-evaluacion").value = estadoClase.evaluacion;
  var activo = alumnoActivo();
  if (activo) poblarEditor(activo);
  actualizar();
  avisarImport("Cambio deshecho.", "ok");
});

$("btn-borrar-guardados").addEventListener("click", function () {
  var boton = $("btn-borrar-guardados");
  if (!borrarArmado) {
    borrarArmado = true;
    boton.textContent = "Pulsa otra vez para borrar todo";
    boton.classList.add("armado");
    avisarImport("Esto borrará la clase, el alumnado, los niveles y los comentarios guardados en este navegador. Exporta antes el CSV o el JSON si quieres conservarlos.", "error");
    setTimeout(function () {
      borrarArmado = false;
      boton.textContent = "Borrar datos guardados";
      boton.classList.remove("armado");
    }, 6000);
    return;
  }
  borrarArmado = false;
  boton.textContent = "Borrar datos guardados";
  boton.classList.remove("armado");
  try { localStorage.removeItem(CLAVE_GUARDADO); } catch (e) { /* sin almacenamiento */ }
  estadoClase = { clase: "", materia: "", evaluacion: "", activoId: null, alumnos: [] };
  copiaDeshacer = null;
  $("imp-clase").value = "";
  ["f-nombre", "f-grupo", "f-materia"].forEach(function (id) { $(id).value = ""; });
  $("f-evaluacion").value = "";
  aplicarNiveles(nivelesVacios());
  suprimirGuardado = true;
  actualizar();
  avisarImport("Datos guardados borrados de este navegador.", "ok");
});

function nombreArchivoClase(prefijo, extension) {
  var base = slug(estadoClase.clase);
  return prefijo + (base ? "-" + base : "") + "." + extension;
}

$("btn-exportar-csv").addEventListener("click", function () {
  sincronizarActivo();
  var cabecera = ["Clase", "Alumno/a", "Terminado"]
    .concat(SECCIONES.map(function (sec) { return sec.titulo; }))
    .concat(["Comentario"]);
  function celda(valor) {
    var texto = String(valor == null ? "" : valor);
    return /[",\n\r]/.test(texto) ? '"' + texto.replace(/"/g, '""') + '"' : texto;
  }
  var lineas = [cabecera.map(celda).join(",")];
  estadoClase.alumnos.forEach(function (al) {
    var fila = [al.clase || estadoClase.clase, al.nombre, al.terminado ? "Sí" : "No"]
      .concat(al.niveles.map(function (v) { return v >= 0 ? "Nivel " + (v + 1) : ""; }))
      .concat([comentarioDeAlumno(al)]);
    lineas.push(fila.map(celda).join(","));
  });
  /* BOM para que Excel y Google Sheets lean bien los acentos */
  descargarTexto("﻿" + lineas.join("\r\n"), nombreArchivoClase("observaciones", "csv"), "text/csv;charset=utf-8");
  avisarImport("CSV exportado con toda la clase, listo para importar en Google Sheets (Archivo → Importar).", "ok");
});

$("btn-exportar-json").addEventListener("click", function () {
  sincronizarActivo();
  var salida = {
    version: 1,
    clase: estadoClase.clase,
    materia: estadoClase.materia,
    evaluacion: estadoClase.evaluacion,
    exportadoEn: new Date().toISOString(),
    alumnado: estadoClase.alumnos.map(function (al) {
      var niveles = {};
      SECCIONES.forEach(function (sec, i) {
        niveles[sec.titulo] = al.niveles[i] >= 0 ? al.niveles[i] + 1 : null;
      });
      return {
        nombre: al.nombre,
        clase: al.clase || estadoClase.clase,
        terminado: al.terminado,
        niveles: niveles,
        comentario: comentarioDeAlumno(al)
      };
    })
  };
  descargarTexto(JSON.stringify(salida, null, 2), nombreArchivoClase("observaciones", "json"), "application/json;charset=utf-8");
  avisarImport("JSON exportado con toda la clase. Puedes volver a importarlo aquí tal cual.", "ok");
});

/* ---------- Generación del PDF (sin dependencias) ---------- */
/* PDF A4 construido a mano: Helvetica / Helvetica-Bold, codificación WinAnsi. */

var ANCHOS = { " ": 278, "i": 278, "j": 278, "l": 278, "f": 278, "t": 278, "r": 333,
  ".": 278, ",": 278, ":": 278, ";": 278, "'": 191, "(": 333, ")": 333, "-": 333,
  "m": 833, "w": 944, "M": 833, "W": 944, "I": 278 };
function anchoTexto(s, tam) {
  var total = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s[i];
    var w = ANCHOS[c];
    if (w === undefined) {
      if (c >= "0" && c <= "9") w = 556;
      else if (c === c.toUpperCase() && c !== c.toLowerCase()) w = 667;
      else w = 556;
    }
    total += w;
  }
  return total / 1000 * tam;
}

function partirLineas(texto, tam, anchoMax) {
  var palabras = texto.split(/\s+/).filter(Boolean);
  var lineas = [], actual = "";
  palabras.forEach(function (palabra) {
    var candidata = actual ? actual + " " + palabra : palabra;
    if (anchoTexto(candidata, tam) <= anchoMax || !actual) {
      actual = candidata;
    } else {
      lineas.push(actual);
      actual = palabra;
    }
  });
  if (actual) lineas.push(actual);
  return lineas;
}

/* Convierte a bytes WinAnsi (latin-1 ampliado) para el flujo PDF */
function aWinAnsi(s) {
  var mapa = { "€": 128, "‚": 130, "„": 132, "…": 133, "†": 134, "‡": 135,
    "ˆ": 136, "‰": 137, "Š": 138, "‹": 139, "Œ": 140, "Ž": 142, "‘": 145,
    "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "˜": 152,
    "™": 153, "š": 154, "›": 155, "œ": 156, "ž": 158, "Ÿ": 159 };
  var salida = "";
  for (var i = 0; i < s.length; i++) {
    var codigo = s.charCodeAt(i);
    if (codigo < 256) salida += s[i];
    else if (mapa[s[i]] !== undefined) salida += String.fromCharCode(mapa[s[i]]);
    else salida += "?";
  }
  return salida;
}

function escaparPDF(s) {
  return aWinAnsi(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

var ANCHO_UTIL_PDF = 595.28 - 56 * 2;

function bloquesObservacion(subtitulo, datos, texto) {
  var bloques = [];
  bloques.push({ fuente: "F2", tam: 19, interlineado: 24, antes: 0,
    lineas: partirLineas("Observación del alumnado", 19, ANCHO_UTIL_PDF) });
  if (subtitulo) {
    bloques.push({ fuente: "F1", tam: 11.5, interlineado: 16, antes: 2, gris: true,
      lineas: partirLineas(subtitulo, 11.5, ANCHO_UTIL_PDF) });
  }
  if (datos.length) {
    var lineasDatos = [];
    datos.forEach(function (p) {
      partirLineas(p[0] + ": " + p[1], 11.5, ANCHO_UTIL_PDF).forEach(function (l) { lineasDatos.push(l); });
    });
    bloques.push({ fuente: "F1", tam: 11.5, interlineado: 17, antes: 14, lineas: lineasDatos });
  }
  var parrafos = String(texto || "").split(/\n+/).map(function (p) { return p.trim(); }).filter(Boolean);
  parrafos.forEach(function (parrafo, idx) {
    bloques.push({ fuente: "F1", tam: 12, interlineado: 19, antes: idx === 0 ? 16 : 10,
      lineas: partirLineas(parrafo, 12, ANCHO_UTIL_PDF) });
  });
  return bloques;
}

function construirYDescargarPDF(bloques, nombreArchivo, mensaje) {
  var ANCHO_PAG = 595.28, ALTO_PAG = 841.89, MARGEN = 56;

  /* Reparto en páginas */
  var paginas = [[]];
  var y = ALTO_PAG - MARGEN;
  bloques.forEach(function (bloque) {
    var paginaActual = paginas[paginas.length - 1];
    if (bloque.saltoAntes && paginaActual.length) {
      paginas.push([]);
      y = ALTO_PAG - MARGEN;
    } else if (bloque.mantener && paginaActual.length &&
        y - bloque.antes - bloque.interlineado * 2 < MARGEN) {
      paginas.push([]);
      y = ALTO_PAG - MARGEN;
    } else {
      y -= bloque.antes;
    }
    bloque.lineas.forEach(function (linea) {
      if (y - bloque.interlineado < MARGEN) {
        paginas.push([]);
        y = ALTO_PAG - MARGEN;
      }
      y -= bloque.interlineado;
      paginas[paginas.length - 1].push({
        fuente: bloque.fuente, tam: bloque.tam, gris: bloque.gris, texto: linea, y: y
      });
    });
  });

  function flujoPagina(lineas) {
    var ops = [];
    lineas.forEach(function (l) {
      ops.push("BT " + (l.gris ? "0.35 0.42 0.48 rg" : "0.08 0.12 0.16 rg") +
        " /" + l.fuente + " " + l.tam + " Tf " + MARGEN + " " + l.y.toFixed(2) +
        " Td (" + escaparPDF(l.texto) + ") Tj ET");
    });
    return ops.join("\n");
  }

  /* Objetos: 1 catálogo, 2 páginas, 3/4 fuentes, luego página+flujo por hoja */
  var objetos = [];
  var idsPaginas = paginas.map(function (_, i) { return 5 + i * 2; });
  objetos[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objetos[2] = "<< /Type /Pages /Kids [" + idsPaginas.map(function (id) { return id + " 0 R"; }).join(" ") +
    "] /Count " + paginas.length + " >>";
  objetos[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objetos[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  paginas.forEach(function (lineas, i) {
    var idPagina = 5 + i * 2, idFlujo = idPagina + 1;
    objetos[idPagina] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + ANCHO_PAG + " " + ALTO_PAG +
      "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + idFlujo + " 0 R >>";
    var flujo = flujoPagina(lineas);
    objetos[idFlujo] = "<< /Length " + flujo.length + " >>\nstream\n" + flujo + "\nendstream";
  });

  var pdf = "%PDF-1.4\n";
  var offsets = [0];
  for (var id = 1; id < objetos.length; id++) {
    offsets[id] = pdf.length;
    pdf += id + " 0 obj\n" + objetos[id] + "\nendobj\n";
  }
  var inicioXref = pdf.length;
  pdf += "xref\n0 " + objetos.length + "\n";
  pdf += "0000000000 65535 f \n";
  for (var j = 1; j < objetos.length; j++) {
    pdf += ("0000000000" + offsets[j]).slice(-10) + " 00000 n \n";
  }
  pdf += "trailer\n<< /Size " + objetos.length + " /Root 1 0 R >>\nstartxref\n" + inicioXref + "\n%%EOF";

  var bytes = new Uint8Array(pdf.length);
  for (var k = 0; k < pdf.length; k++) bytes[k] = pdf.charCodeAt(k) & 0xff;
  descargarBlob(new Blob([bytes], { type: "application/pdf" }), nombreArchivo);
  avisar(mensaje, true);
  avisarImport(mensaje, "ok");
}

function generarPDF() {
  var frases = seleccionadas();
  if (!frases.length) return;
  var nombre = slug($("f-nombre").value);
  var archivo = "observacion" + (nombre ? "-" + nombre : "") + ".pdf";
  construirYDescargarPDF(
    bloquesObservacion($("f-evaluacion").value.trim(), datosCabecera(), frases.join("\n\n")),
    archivo,
    "PDF generado: se ha descargado «" + archivo + "».");
}

function datosDeAlumno(al) {
  return [
    ["Alumno/a", al.nombre],
    ["Grupo", al.clase || estadoClase.clase],
    ["Materia", estadoClase.materia],
    ["Evaluación", estadoClase.evaluacion]
  ].filter(function (p) { return p[1]; });
}

function generarPDFAlumno(al) {
  sincronizarActivo();
  var comentario = comentarioDeAlumno(al);
  if (!comentario) return;
  var nombre = slug(al.nombre);
  var archivo = "observacion" + (nombre ? "-" + nombre : "") + ".pdf";
  construirYDescargarPDF(
    bloquesObservacion(estadoClase.evaluacion, datosDeAlumno(al), comentario),
    archivo,
    "PDF generado: se ha descargado «" + archivo + "».");
}

function generarPDFClase() {
  sincronizarActivo();
  if (!estadoClase.alumnos.length) return;
  var subtitulo = [estadoClase.clase, estadoClase.materia, estadoClase.evaluacion]
    .filter(Boolean).join(" · ");
  var bloques = [];
  bloques.push({ fuente: "F2", tam: 19, interlineado: 24, antes: 0,
    lineas: partirLineas("Observaciones de la clase", 19, ANCHO_UTIL_PDF) });
  if (subtitulo) {
    bloques.push({ fuente: "F1", tam: 11.5, interlineado: 16, antes: 2, gris: true,
      lineas: partirLineas(subtitulo, 11.5, ANCHO_UTIL_PDF) });
  }
  estadoClase.alumnos.forEach(function (al) {
    var comentario = comentarioDeAlumno(al);
    bloques.push({ fuente: "F2", tam: 13.5, interlineado: 18, antes: 20, mantener: true,
      lineas: partirLineas(al.nombre || "Sin nombre", 13.5, ANCHO_UTIL_PDF) });
    var meta = [al.clase || estadoClase.clase,
      al.terminado ? "Terminado" : (comentario ? "Con comentario" : "Sin comentario")]
      .filter(Boolean).join(" · ");
    bloques.push({ fuente: "F1", tam: 10.5, interlineado: 14, antes: 1, gris: true,
      lineas: partirLineas(meta, 10.5, ANCHO_UTIL_PDF) });
    bloques.push({ fuente: "F1", tam: 11.5, interlineado: 17.5, antes: 5, gris: !comentario,
      lineas: partirLineas(comentario || "Sin comentario.", 11.5, ANCHO_UTIL_PDF) });
  });
  var archivo = nombreArchivoClase("observaciones", "pdf");
  construirYDescargarPDF(bloques, archivo,
    "PDF de toda la clase generado: se ha descargado «" + archivo + "» con " +
    estadoClase.alumnos.length + " alumnos/as.");
}
$("btn-pdf-clase").addEventListener("click", generarPDFClase);

$("btn-pdf").addEventListener("click", generarPDF);
$("btn-pdf-movil").addEventListener("click", generarPDF);

cargarEstado();
actualizar();
if (estadoClase.alumnos.length) {
  avisarImport("Se ha recuperado la clase guardada en este navegador: " +
    estadoClase.alumnos.length + " alumnos/as" +
    (estadoClase.clase ? " de " + estadoClase.clase : "") + ".", "ok");
}
