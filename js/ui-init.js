// Convertir todas las secciones de la pantalla principal en acordeones inicialmente replegados
(function initAcordeonesPantallaPrincipal() {
  const secciones = document.querySelectorAll("#pantalla-datos > section.card");
  secciones.forEach((sec, idx) => {
    const cab = sec.querySelector(":scope > .clase-cab");
    const h2 = sec.querySelector(":scope > h2, :scope > .clase-cab > h2");
    if (!h2) return;

    const headerEl = cab || h2;
    const body = document.createElement("div");
    body.className = "card-acordeon-body";
    body.id = `card-body-${idx}`;
    body.hidden = true;

    let next = headerEl.nextSibling;
    while (next) {
      const following = next.nextSibling;
      body.appendChild(next);
      next = following;
    }
    sec.appendChild(body);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-acordeon-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", body.id);

    const label = document.createElement("span");
    label.textContent = h2.textContent;
    h2.textContent = "";
    btn.appendChild(label);

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("card-chevron");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "m6 9 6 6 6-6");
    svg.appendChild(path);
    btn.appendChild(svg);

    btn.addEventListener("click", () => {
      const abierto = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", abierto ? "false" : "true");
      body.hidden = abierto;
    });

    h2.appendChild(btn);
  });
})();

const filtroClaseEl = document.getElementById("filtro-clase");
if (filtroClaseEl) {
  filtroClaseEl.addEventListener("change", () => {
    if (typeof renderClase === "function") renderClase();
  });
}

// Ayuda rápida superior derecha
const btnAyudaEl = document.getElementById("btn-ayuda");
const panelAyudaEl = document.getElementById("ayuda-panel");
if (btnAyudaEl && panelAyudaEl) {
  btnAyudaEl.addEventListener("click", () => {
    const abierto = btnAyudaEl.getAttribute("aria-expanded") === "true";
    btnAyudaEl.setAttribute("aria-expanded", abierto ? "false" : "true");
    panelAyudaEl.hidden = abierto;
  });
}

// Crear nueva clase desde Gestión de clases
const btnNuevaClaseEl = document.getElementById("btn-nueva-clase");
const inputNuevaClaseEl = document.getElementById("nueva-clase-nombre");
if (btnNuevaClaseEl && inputNuevaClaseEl) {
  btnNuevaClaseEl.addEventListener("click", () => {
    const nombre = inputNuevaClaseEl.value.trim();
    if (!nombre) {
      avisarImport("Escribe un nombre para la nueva clase.", "error");
      return;
    }
    if (!Array.isArray(estadoClase.clasesExtra)) estadoClase.clasesExtra = [];
    if (!estadoClase.clasesExtra.includes(nombre)) estadoClase.clasesExtra.push(nombre);
    estadoClase.clase = nombre;
    inputNuevaClaseEl.value = "";
    guardarEstado();
    if (typeof renderClase === "function") renderClase();
    if (filtroClaseEl) {
      filtroClaseEl.value = nombre;
      if (typeof renderClase === "function") renderClase();
    }
    if (typeof actualizarSelectoresObservaciones === "function") {
      actualizarSelectoresObservaciones();
    }
    avisarImport("Clase «" + nombre + "» creada.", "ok");
  });
  inputNuevaClaseEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); btnNuevaClaseEl.click(); }
  });
}

// Renombrar la clase seleccionada en el curso actual
const btnRenombrarClaseEl = document.getElementById("btn-renombrar-clase");
if (btnRenombrarClaseEl && filtroClaseEl) {
  btnRenombrarClaseEl.addEventListener("click", () => {
    const actual = filtroClaseEl.value;
    if (!actual) {
      avisarImport("Selecciona primero una clase para poder renombrarla.", "error");
      return;
    }
    const nuevoRaw = prompt("Nuevo nombre para la clase «" + actual + "»:", actual);
    if (nuevoRaw === null) return;
    const nuevo = nuevoRaw.trim();
    if (!nuevo) {
      avisarImport("El nombre de la clase no puede estar vacío.", "error");
      return;
    }
    if (nuevo === actual) return;

    if (!Array.isArray(estadoClase.clasesExtra)) estadoClase.clasesExtra = [];
    const idxExtra = estadoClase.clasesExtra.indexOf(actual);
    if (idxExtra !== -1) {
      estadoClase.clasesExtra.splice(idxExtra, 1);
    }
    if (!estadoClase.clasesExtra.includes(nuevo)) {
      estadoClase.clasesExtra.push(nuevo);
    }

    const claseGlobalAnterior = (estadoClase.clase || "").trim();
    let cambiados = 0;
    (estadoClase.alumnos || []).forEach((al) => {
      const cAl = (al.clase || claseGlobalAnterior || "Sin clase").trim() || "Sin clase";
      if (cAl === actual) {
        al.clase = nuevo;
        cambiados++;
      }
    });

    if (claseGlobalAnterior === actual) {
      estadoClase.clase = nuevo;
    }

    const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
    if (activo && $("f-grupo")) {
      $("f-grupo").value = activo.clase || estadoClase.clase;
    }

    guardarEstado();
    if (typeof renderClase === "function") renderClase();
    if (filtroClaseEl) {
      filtroClaseEl.value = nuevo;
      if (typeof renderClase === "function") renderClase();
    }
    if (typeof actualizarSelectoresObservaciones === "function") {
      actualizarSelectoresObservaciones();
    }
    avisarImport(
      "Clase renombrada de «" + actual + "» a «" + nuevo + "»" +
      (cambiados ? " (" + cambiados + (cambiados === 1 ? " alumno/a actualizado" : " alumnos/as actualizados") + ")." : "."),
      "ok"
    );
  });
}

// Añadir alumno/a directamente a la clase seleccionada
const btnAlumnadoAnadirEl = document.getElementById("btn-alumnado-anadir");
const inputAlumnadoNombreEl = document.getElementById("alumnado-nuevo-nombre");
if (btnAlumnadoAnadirEl && inputAlumnadoNombreEl) {
  const anadirEnClase = () => {
    const nombre = inputAlumnadoNombreEl.value.trim();
    if (!nombre) return;
    const claseActual = (filtroClaseEl && filtroClaseEl.value) ? filtroClaseEl.value : (estadoClase.clase || "Sin clase");
    estadoClase.alumnos.push({
      id: "al-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      nombre,
      clase: claseActual,
      nota: "",
      niveles: {},
      terminado: false
    });
    inputAlumnadoNombreEl.value = "";
    guardarEstado();
    if (typeof renderClase === "function") renderClase();
    if (typeof actualizarSelectoresObservaciones === "function") actualizarSelectoresObservaciones();
  };
  btnAlumnadoAnadirEl.addEventListener("click", anadirEnClase);
  inputAlumnadoNombreEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); anadirEnClase(); }
  });
}

// Etiquetas de evaluación / momento en Observaciones (permite desactivar pulsando de nuevo)
document.querySelectorAll("#obs-etiqueta-bar .etiqueta-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    const yaActiva = btn.classList.contains("activa");
    const et = yaActiva ? "" : (btn.getAttribute("data-etiqueta") || "");
    estadoClase.evaluacion = et;
    const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
    if (activo) {
      const obsLista = observacionesDeAlumno(activo);
      const obs = obsLista.find((o) => o.id === obsActivaId) || obsLista[0];
      if (obs) {
        obs.etiqueta = et;
        obsActivaId = obs.id;
      }
    }
    actualizarUIEtiqueta(et);
    guardarEstado();
    if (typeof actualizar === "function") actualizar();
  });
});

// Selector de grupo y alumno en la pantalla de Observaciones
function actualizarEstadoControlesObs() {
  const selClase = document.getElementById("obs-sel-clase");
  const selAlumno = document.getElementById("obs-sel-alumno");
  const selActiva = document.getElementById("obs-sel-activa");
  const reqMsg = document.getElementById("obs-requiere-grupo");
  const secCont = document.getElementById("secciones");
  const etBar = document.getElementById("obs-etiqueta-bar");
  const btnNueva = document.getElementById("btn-obs-nueva");
  const btnEliminar = document.getElementById("btn-obs-eliminar");
  const btnMasivo = document.getElementById("btn-obs-masivo-toggle");
  const panelMasivo = document.getElementById("obs-masivo-panel");

  const tieneGrupo = !!(selClase && selClase.value);
  const tieneAlumno = tieneGrupo && !!(selAlumno && selAlumno.value);

  if (selAlumno) selAlumno.disabled = !tieneGrupo;
  if (selActiva) selActiva.disabled = !tieneAlumno;
  if (reqMsg) reqMsg.hidden = tieneGrupo;
  if (secCont) secCont.hidden = !tieneGrupo;
  if (etBar) etBar.hidden = !tieneGrupo;
  if (btnNueva) btnNueva.disabled = !tieneAlumno;
  if (btnEliminar) btnEliminar.disabled = !tieneAlumno;
  if (btnMasivo) btnMasivo.disabled = !tieneGrupo;
  if (!tieneGrupo && panelMasivo) panelMasivo.hidden = true;
}

function renderSelectorObsActiva() {
  const selActiva = document.getElementById("obs-sel-activa");
  if (!selActiva) return;
  selActiva.innerHTML = "";
  const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
  if (!activo) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Sin alumno";
    selActiva.appendChild(opt);
    selActiva.disabled = true;
    return;
  }
  const obsLista = observacionesDeAlumno(activo);
  if (!obsLista.length) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Sin observaciones";
    selActiva.appendChild(opt);
    selActiva.disabled = true;
    return;
  }
  obsLista.forEach((o, idx) => {
    const opt = document.createElement("option");
    opt.value = o.id;
    opt.textContent = o.etiqueta || ("Observación " + (idx + 1));
    selActiva.appendChild(opt);
  });
  if (obsActivaId && obsLista.some((o) => o.id === obsActivaId)) {
    selActiva.value = obsActivaId;
  } else {
    obsActivaId = obsLista[0].id;
    selActiva.value = obsActivaId;
  }
  selActiva.disabled = false;
}

const obsSelActivaEl = document.getElementById("obs-sel-activa");
if (obsSelActivaEl) {
  obsSelActivaEl.addEventListener("change", () => {
    const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
    if (!activo) return;
    const obsLista = observacionesDeAlumno(activo);
    const obs = obsLista.find((o) => o.id === obsSelActivaEl.value);
    if (!obs) return;
    obsActivaId = obs.id;
    activo.niveles = sanearNiveles(obs.niveles);
    activo.terminado = !!obs.terminado;
    estadoClase.evaluacion = obs.etiqueta || "";
    actualizarUIEtiqueta(obs.etiqueta || "");
    if (typeof poblarEditor === "function") poblarEditor(activo);
    if (typeof actualizar === "function") actualizar();
  });
}

function renderListaMasivaObs() {
  const selClase = document.getElementById("obs-sel-clase");
  const cont = document.getElementById("obs-masivo-lista");
  if (!selClase || !cont) return;
  const claseFiltro = selClase.value;
  cont.innerHTML = "";
  if (!claseFiltro) return;
  const alumnos = (estadoClase.alumnos || []).filter((al) =>
    ((al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase") === claseFiltro
  );
  alumnos.forEach((al) => {
    const label = document.createElement("label");
    label.style.display = "flex";
    label.style.alignItems = "center";
    label.style.gap = ".4rem";
    label.style.cursor = "pointer";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.value = al.id;
    cb.checked = true;
    const span = document.createElement("span");
    span.textContent = al.nombre || "Sin nombre";
    label.appendChild(cb);
    label.appendChild(span);
    cont.appendChild(label);
  });
}

function actualizarSelectoresObservaciones() {
  const selClase = document.getElementById("obs-sel-clase");
  const selAlumno = document.getElementById("obs-sel-alumno");
  if (!selClase || !selAlumno || typeof estadoClase === "undefined") return;

  const alumnos = estadoClase.alumnos || [];
  const clases = Array.isArray(estadoClase.clasesExtra) ? estadoClase.clasesExtra.slice() : [];
  alumnos.forEach((al) => {
    const c = (al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase";
    if (!clases.includes(c)) clases.push(c);
  });

  const prevClase = selClase.value;
  selClase.innerHTML = "";
  const optVacia = document.createElement("option");
  optVacia.value = "";
  optVacia.textContent = "Seleccionar...";
  selClase.appendChild(optVacia);
  clases.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    selClase.appendChild(opt);
  });

  if (prevClase && clases.includes(prevClase)) {
    selClase.value = prevClase;
  } else {
    selClase.value = "";
  }

  const claseFiltro = selClase.value;
  const filtrados = claseFiltro
    ? alumnos.filter((al) => ((al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase") === claseFiltro)
    : [];

  selAlumno.innerHTML = "";
  const optNone = document.createElement("option");
  optNone.value = "";
  optNone.textContent = "Seleccionar...";
  selAlumno.appendChild(optNone);

  filtrados.forEach((al) => {
    const opt = document.createElement("option");
    opt.value = al.id;
    opt.textContent = al.nombre || "Sin nombre";
    selAlumno.appendChild(opt);
  });

  const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
  if (activo && claseFiltro && filtrados.some((al) => al.id === activo.id)) {
    selAlumno.value = activo.id;
  } else {
    selAlumno.value = "";
    if (!claseFiltro) {
      estadoClase.activoId = null;
      if ($("f-nombre")) $("f-nombre").value = "";
      if ($("f-grupo")) $("f-grupo").value = "";
    }
  }
  actualizarEstadoControlesObs();
  renderSelectorObsActiva();
  renderListaMasivaObs();
  if (typeof actualizar === "function") actualizar();
}

const obsSelClaseEl = document.getElementById("obs-sel-clase");
const obsSelAlumnoEl = document.getElementById("obs-sel-alumno");
if (obsSelClaseEl && obsSelAlumnoEl) {
  obsSelClaseEl.addEventListener("change", () => {
    const claseFiltro = obsSelClaseEl.value;
    const alumnos = estadoClase.alumnos || [];
    const filtrados = claseFiltro
      ? alumnos.filter((al) => ((al.clase || estadoClase.clase || "Sin clase").trim() || "Sin clase") === claseFiltro)
      : [];
    obsSelAlumnoEl.innerHTML = "";
    const optNone = document.createElement("option");
    optNone.value = "";
    optNone.textContent = "Seleccionar...";
    obsSelAlumnoEl.appendChild(optNone);
    filtrados.forEach((al) => {
      const opt = document.createElement("option");
      opt.value = al.id;
      opt.textContent = al.nombre || "Sin nombre";
      obsSelAlumnoEl.appendChild(opt);
    });
    estadoClase.activoId = null;
    if ($("f-nombre")) $("f-nombre").value = "";
    if ($("f-grupo")) $("f-grupo").value = "";
    actualizarEstadoControlesObs();
    renderListaMasivaObs();
    if (typeof actualizar === "function") actualizar();
  });

  obsSelAlumnoEl.addEventListener("change", () => {
    const id = obsSelAlumnoEl.value;
    if (!id) {
      estadoClase.activoId = null;
      if ($("f-nombre")) $("f-nombre").value = "";
      if ($("f-grupo")) $("f-grupo").value = "";
      actualizarEstadoControlesObs();
      if (typeof actualizar === "function") actualizar();
      return;
    }
    const al = (estadoClase.alumnos || []).find((a) => a.id === id);
    if (al) {
      const obsLista = observacionesDeAlumno(al);
      const obs = obsLista[0];
      if (obs) {
        obsActivaId = obs.id;
        al.niveles = sanearNiveles(obs.niveles);
        al.terminado = !!obs.terminado;
        estadoClase.evaluacion = obs.etiqueta || "";
        actualizarUIEtiqueta(obs.etiqueta || "");
      }
    }
    if (typeof activarAlumno === "function") activarAlumno(id);
    if (typeof actualizar === "function") actualizar();
    actualizarEstadoControlesObs();
  });
}

// Nueva observación / Eliminar observación / Observación genérica masiva
const btnObsNuevaEl = document.getElementById("btn-obs-nueva");
if (btnObsNuevaEl) {
  btnObsNuevaEl.addEventListener("click", () => {
    const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
    if (!activo) return;
    const obsLista = observacionesDeAlumno(activo);
    const etiqueta = (document.getElementById("obs-etiqueta-custom").value || "").trim() || "Nueva";
    const nuevaObs = { id: nuevoId(), etiqueta, niveles: nivelesVacios(), terminado: false };
    obsLista.push(nuevaObs);
    obsActivaId = nuevaObs.id;
    activo.niveles = nivelesVacios();
    activo.terminado = false;
    estadoClase.evaluacion = etiqueta;
    actualizarUIEtiqueta(etiqueta);
    guardarEstado();
    if (typeof actualizar === "function") actualizar();
  });
}

const btnObsEliminarEl = document.getElementById("btn-obs-eliminar");
if (btnObsEliminarEl) {
  btnObsEliminarEl.addEventListener("click", () => {
    const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
    if (!activo) return;
    const obsLista = observacionesDeAlumno(activo);
    if (!obsLista.length) return;
    if (!confirm("¿Eliminar la observación actual de " + (activo.nombre || "este alumno/a") + "?")) return;
    const idx = obsLista.findIndex((o) => o.id === obsActivaId);
    obsLista.splice(idx >= 0 ? idx : 0, 1);
    if (obsLista.length > 0) {
      const sig = obsLista[0];
      obsActivaId = sig.id;
      activo.niveles = sanearNiveles(sig.niveles);
      activo.terminado = !!sig.terminado;
      estadoClase.evaluacion = sig.etiqueta || "";
      actualizarUIEtiqueta(sig.etiqueta || "");
    } else {
      obsActivaId = null;
      activo.niveles = nivelesVacios();
      activo.terminado = false;
      estadoClase.evaluacion = "";
      actualizarUIEtiqueta("");
    }
    guardarEstado();
    if (typeof actualizar === "function") actualizar();
  });
}

const btnObsMasivoToggleEl = document.getElementById("btn-obs-masivo-toggle");
const panelObsMasivoEl = document.getElementById("obs-masivo-panel");
if (btnObsMasivoToggleEl && panelObsMasivoEl) {
  btnObsMasivoToggleEl.addEventListener("click", () => {
    panelObsMasivoEl.hidden = !panelObsMasivoEl.hidden;
    if (!panelObsMasivoEl.hidden) renderListaMasivaObs();
  });
}
const btnObsMasivoCerrarEl = document.getElementById("btn-obs-masivo-cerrar");
if (btnObsMasivoCerrarEl && panelObsMasivoEl) {
  btnObsMasivoCerrarEl.addEventListener("click", () => { panelObsMasivoEl.hidden = true; });
}
const btnObsMasivoTodosEl = document.getElementById("btn-obs-masivo-todos");
if (btnObsMasivoTodosEl) {
  btnObsMasivoTodosEl.addEventListener("click", () => {
    document.querySelectorAll("#obs-masivo-lista input[type='checkbox']").forEach((cb) => { cb.checked = true; });
  });
}
const btnObsMasivoNingunoEl = document.getElementById("btn-obs-masivo-ninguno");
if (btnObsMasivoNingunoEl) {
  btnObsMasivoNingunoEl.addEventListener("click", () => {
    document.querySelectorAll("#obs-masivo-lista input[type='checkbox']").forEach((cb) => { cb.checked = false; });
  });
}
const btnObsMasivoAplicarEl = document.getElementById("btn-obs-masivo-aplicar");
if (btnObsMasivoAplicarEl) {
  btnObsMasivoAplicarEl.addEventListener("click", () => {
    const estEl = document.getElementById("obs-masivo-estado");
    const ids = Array.from(document.querySelectorAll("#obs-masivo-lista input[type='checkbox']:checked")).map((cb) => cb.value);
    if (ids.length === 0) {
      if (estEl) { estEl.textContent = "Selecciona al menos un alumno/a."; estEl.className = "estado-import error"; }
      return;
    }
    const niv = nivelesActuales();
    const tieneAlguno = Object.keys(niv).some((k) => niv[k] >= 0);
    if (!tieneAlguno) {
      if (estEl) { estEl.textContent = "Elige al menos un nivel en las secciones antes de aplicar."; estEl.className = "estado-import error"; }
      return;
    }
    const etiqueta = (estadoClase.evaluacion || "").trim() || "Genérica";
    let aplicados = 0;
    (estadoClase.alumnos || []).forEach((al) => {
      if (!ids.includes(al.id)) return;
      const obsLista = observacionesDeAlumno(al);
      const existente = obsLista.find((o) => (o.etiqueta || "").trim() === etiqueta);
      if (existente) {
        existente.niveles = sanearNiveles(niv);
      } else {
        obsLista.push({ id: nuevoId(), etiqueta, niveles: sanearNiveles(niv), terminado: false });
      }
      al.niveles = sanearNiveles(niv);
      aplicados++;
    });
    guardarEstado();
    if (typeof actualizar === "function") actualizar();
    if (estEl) {
      estEl.textContent = "Observación aplicada a " + aplicados + (aplicados === 1 ? " alumno/a." : " alumnos/as.");
      estEl.className = "estado-import ok";
    }
  });
}

const tabObsEl = document.getElementById("tab-observaciones");
if (tabObsEl) {
  tabObsEl.addEventListener("click", actualizarSelectoresObservaciones);
}
actualizarSelectoresObservaciones();

const inputEtiquetaCustom = document.getElementById("obs-etiqueta-custom");
if (inputEtiquetaCustom) {
  inputEtiquetaCustom.addEventListener("input", () => {
    const et = inputEtiquetaCustom.value.trim();
    estadoClase.evaluacion = et;
    const activo = typeof alumnoActivo === "function" ? alumnoActivo() : null;
    if (activo) {
      const obsLista = observacionesDeAlumno(activo);
      const obs = obsLista.find((o) => o.id === obsActivaId) || obsLista[0];
      if (obs) {
        obs.etiqueta = et;
        obsActivaId = obs.id;
      }
    }
    document.querySelectorAll("#obs-etiqueta-bar .etiqueta-pill").forEach((b) => b.classList.remove("activa"));
    if ($("f-evaluacion")) $("f-evaluacion").value = et;
    guardarEstado();
    if (typeof actualizar === "function") actualizar();
  });
}

// Modal emergente de edición de observaciones de un alumno
var modalObsAlumnoId = null;
function abrirModalObservacion(al) {
  const modal = document.getElementById("modal-observacion");
  const titulo = document.getElementById("modal-obs-titulo");
  const sub = document.getElementById("modal-obs-sub");
  const cont = document.getElementById("modal-obs-contenido");
  if (!modal || !al) return;
  modalObsAlumnoId = al.id;
  titulo.textContent = "Editar observaciones — " + (al.nombre || "Alumno/a sin nombre");
  sub.textContent = [al.clase || estadoClase.clase, estadoClase.materia].filter(Boolean).join(" · ") || "Sin grupo";
  cont.innerHTML = "";

  const obsLista = typeof observacionesDeAlumno === "function" ? observacionesDeAlumno(al) : [];
  if (!obsLista.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "Este alumno/a todavía no tiene observaciones.";
    cont.appendChild(p);
  } else {
    obsLista.forEach((obs, idx) => {
      const card = document.createElement("div");
      card.style.border = "1px solid var(--line)";
      card.style.borderRadius = "10px";
      card.style.padding = ".75rem .9rem";
      card.style.marginBottom = ".65rem";
      card.style.background = "var(--panel-2)";

      const cab = document.createElement("div");
      cab.style.display = "flex";
      cab.style.gap = ".5rem";
      cab.style.alignItems = "center";
      cab.style.marginBottom = ".45rem";

      const inpEt = document.createElement("input");
      inpEt.type = "text";
      inpEt.value = obs.etiqueta || ("Observación " + (idx + 1));
      inpEt.placeholder = "Etiqueta (ej. Primera, Segunda…)";
      inpEt.style.flex = "1";
      inpEt.addEventListener("input", () => {
        obs.etiqueta = inpEt.value.trim();
        if (obsActivaId === obs.id) {
          estadoClase.evaluacion = obs.etiqueta;
          if (typeof actualizarUIEtiqueta === "function") actualizarUIEtiqueta(obs.etiqueta);
        }
        guardarEstado();
      });

      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "btn small peligro";
      btnDel.textContent = "Eliminar";
      btnDel.addEventListener("click", () => {
        if (!confirm("¿Eliminar esta observación?")) return;
        obsLista.splice(idx, 1);
        if (obsActivaId === obs.id) {
          obsActivaId = obsLista.length ? obsLista[0].id : null;
          al.niveles = obsLista.length ? sanearNiveles(obsLista[0].niveles) : nivelesVacios();
        }
        guardarEstado();
        if (typeof actualizar === "function") actualizar();
        abrirModalObservacion(al);
      });

      const btnFull = document.createElement("button");
      btnFull.type = "button";
      btnFull.className = "btn small";
      btnFull.textContent = "Editar niveles";
      btnFull.addEventListener("click", () => {
        obsActivaId = obs.id;
        al.niveles = sanearNiveles(obs.niveles);
        al.terminado = !!obs.terminado;
        estadoClase.evaluacion = obs.etiqueta || "";
        if (typeof actualizarUIEtiqueta === "function") actualizarUIEtiqueta(obs.etiqueta || "");
        modal.hidden = true;
        if (typeof seleccionarAlumno === "function") seleccionarAlumno(al.id, true);
      });

      cab.appendChild(inpEt);
      cab.appendChild(btnFull);
      cab.appendChild(btnDel);

      const p = document.createElement("p");
      p.style.margin = "0";
      p.style.whiteSpace = "pre-line";
      p.style.fontSize = ".9rem";
      const tmp = { niveles: sanearNiveles(obs.niveles) };
      const texto = typeof comentarioDeAlumno === "function" ? comentarioDeAlumno(tmp) : "";
      p.textContent = texto || "Sin frases seleccionadas. Pulsa «Editar niveles» para elegirlas.";

      card.appendChild(cab);
      card.appendChild(p);
      cont.appendChild(card);
    });
  }

  const btnNueva = document.createElement("button");
  btnNueva.type = "button";
  btnNueva.className = "btn small";
  btnNueva.textContent = "+ Nueva observación";
  btnNueva.addEventListener("click", () => {
    const nueva = { id: nuevoId(), etiqueta: "Nueva", niveles: nivelesVacios(), terminado: false };
    obsLista.push(nueva);
    obsActivaId = nueva.id;
    guardarEstado();
    if (typeof actualizar === "function") actualizar();
    abrirModalObservacion(al);
  });
  cont.appendChild(btnNueva);

  modal.hidden = false;
}

const modalObsEl = document.getElementById("modal-observacion");
const btnModalObsCerrar = document.getElementById("btn-modal-obs-cerrar");
const btnModalObsEditar = document.getElementById("btn-modal-obs-editar");
if (btnModalObsCerrar && modalObsEl) {
  btnModalObsCerrar.addEventListener("click", () => { modalObsEl.hidden = true; });
}
if (modalObsEl) {
  modalObsEl.addEventListener("click", (e) => {
    if (e.target === modalObsEl) modalObsEl.hidden = true;
  });
}
if (btnModalObsEditar && modalObsEl) {
  btnModalObsEditar.addEventListener("click", () => {
    modalObsEl.hidden = true;
    if (modalObsAlumnoId && typeof seleccionarAlumno === "function") {
      seleccionarAlumno(modalObsAlumnoId, true);
    }
  });
}

if ('serviceWorker' in navigator) {
  const pedirVersionSW = (worker) => {
    if (!worker) return;
    const channel = new MessageChannel();
    channel.port1.onmessage = (e) => {
      if (e.data && e.data.version) {
        const chip = document.getElementById('sw-version-chip');
        if (chip) {
          chip.textContent = e.data.version;
          chip.hidden = false;
        }
      }
    };
    worker.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
  };

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .then((reg) => {
        if (reg.active) pedirVersionSW(reg.active);
        return navigator.serviceWorker.ready;
      })
      .then((reg) => {
        if (reg && reg.active) pedirVersionSW(reg.active);
      })
      .catch(() => {});
  });

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    pedirVersionSW(navigator.serviceWorker.controller);
  });
}
