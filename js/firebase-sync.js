import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getDatabase, ref, get, set, update, remove, onValue } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsJ3PnUTp7SOizYQgoKbnMBJoaRKNIbMM",
  authDomain: "tecdea.firebaseapp.com",
  databaseURL: "https://tecdea-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tecdea",
  storageBucket: "tecdea.firebasestorage.app",
  messagingSenderId: "53877853663",
  appId: "1:53877853663:web:fb361b3fed19522a13886a"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const RAIZ = "observaciones";
const SESION_KEY = "obs_fb_sesion_v1";

function cursoActualPorFecha() {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = hoy.getMonth(); // 0-indexed: 8 = septiembre
  const inicio = mes >= 8 ? anio : anio - 1;
  return inicio + "-" + (inicio + 1);
}

function poblarCursos() {
  const sel = document.getElementById("fb-curso");
  const actual = cursoActualPorFecha();
  const inicioActual = parseInt(actual.split("-")[0], 10);
  sel.innerHTML = "";
  for (let a = inicioActual - 2; a <= inicioActual + 1; a++) {
    const val = a + "-" + (a + 1);
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = val;
    if (val === actual) opt.selected = true;
    sel.appendChild(opt);
  }
}
function limpiarCursoId(c) {
  return String(c || "").trim().replace(/[.#$\[\]/]/g, "-");
}

let editandoCursoId = null;

async function cargarCursosDesdeFirebase(seleccionarId) {
  const sel = document.getElementById("fb-curso");
  const prev = seleccionarId || sel.value;
  let cursos = {};
  try {
    const snap = await get(ref(db, `${RAIZ}/cursos_meta`));
    if (snap.exists()) {
      cursos = snap.val() || {};
    }
  } catch (e) {
    console.error("Error cargando cursos:", e);
  }
  const keys = Object.keys(cursos).sort();
  if (keys.length === 0) {
    const actual = cursoActualPorFecha();
    cursos[actual] = { id: actual, nombre: actual, desc: "Curso actual" };
    try {
      await set(ref(db, `${RAIZ}/cursos_meta/${actual}`), cursos[actual]);
    } catch (e) {}
    keys.push(actual);
  }
  sel.innerHTML = "";
  keys.forEach((k) => {
    const c = cursos[k];
    const opt = document.createElement("option");
    opt.value = k;
    opt.textContent = c.desc ? `${c.nombre || k} (${c.desc})` : (c.nombre || k);
    sel.appendChild(opt);
  });
  if (prev && keys.includes(prev)) {
    sel.value = prev;
  } else {
    const actual = cursoActualPorFecha();
    sel.value = keys.includes(actual) ? actual : keys[0];
  }
  return cursos;
}
poblarCursos();

async function hashPass(texto) {
  const buf = new TextEncoder().encode(String(texto));
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function limpiarUsuario(u) {
  return String(u || "").trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
}

let sesion = null; // { usuario, nombre, rol }
let timerGuardado = null;
let editandoUsuario = null;
let unsubscribeEstado = null;
let cursoSuscrito = null;
let ultimoTimestampRemoto = 0;
const DEVICE_ID_KEY = "obs_fb_device_id_v1";
const DEVICE_ID = (() => {
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = "dev-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch (e) {
    return "dev-" + Math.random().toString(36).slice(2, 8);
  }
})();

function actualizarIndicadorSync(texto, esError) {
  let el = document.getElementById("sync-status-chip");
  if (!el) {
    const badge = document.getElementById("sesion-usuario");
    if (!badge || !badge.parentNode) return;
    el = document.createElement("span");
    el.id = "sync-status-chip";
    el.className = "chip";
    el.style.marginLeft = ".4rem";
    el.style.fontSize = ".78rem";
    badge.parentNode.insertBefore(el, badge.nextSibling);
  }
  el.textContent = texto;
  el.style.color = esError ? "var(--danger, #b42318)" : "";
}

async function asegurarAdminInicial() {
  const adminRef = ref(db, `${RAIZ}/usuarios/admin`);
  const snap = await get(adminRef);
  if (!snap.exists()) {
    const passHash = await hashPass("admin");
    await set(adminRef, {
      usuario: "admin",
      nombre: "Administrador",
      rol: "admin",
      activo: true,
      passHash
    });
  }
}

function aplicarEstadoRemotoEnUI(datos) {
  const vacio = { clase: "", materia: "", evaluacion: "", activoId: null, clasesExtra: [], alumnos: [] };
  const d = datos && Array.isArray(datos.alumnos) ? datos : vacio;
  if (typeof d.updatedAt === "number") {
    ultimoTimestampRemoto = Math.max(ultimoTimestampRemoto, d.updatedAt);
  }
  const copiaLocal = Object.assign({}, d, {
    clasesExtra: Array.isArray(d.clasesExtra) ? d.clasesExtra.slice() : []
  });
  try {
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(copiaLocal));
  } catch (e) {}
  estadoClase.clase = String(d.clase || "");
  estadoClase.materia = String(d.materia || "");
  estadoClase.evaluacion = String(d.evaluacion || "");
  estadoClase.clasesExtra = Array.isArray(d.clasesExtra) ? d.clasesExtra.slice() : [];
  estadoClase.activoId = d.activoId || null;
  estadoClase.alumnos = d.alumnos.map(al => {
    const item = {
      id: String(al.id || nuevoId()),
      nombre: String(al.nombre || ""),
      clase: String(al.clase || ""),
      nota: String(al.nota == null ? "" : al.nota),
      terminado: !!al.terminado,
      niveles: sanearNiveles(al.niveles),
      textoExtra: String(al.textoExtra || "")
    };
    if (Array.isArray(al.observaciones)) {
      item.observaciones = al.observaciones;
    }
    return item;
  });
  if ($("f-materia")) $("f-materia").value = estadoClase.materia;
  if ($("f-evaluacion")) $("f-evaluacion").value = estadoClase.evaluacion;
  const activo = alumnoActivo();
  if (activo) poblarEditor(activo);
  else {
    estadoClase.activoId = null;
    if ($("f-nombre")) $("f-nombre").value = "";
    if ($("f-grupo")) $("f-grupo").value = "";
  }
  // Evitar eco: aplicar un estado remoto NO debe volver a enviarlo a Firebase
  suprimirGuardado = true;
  actualizar();
  suprimirGuardado = false;
  if (typeof renderClase === "function") renderClase();
  if (typeof actualizarSelectoresObservaciones === "function") {
    actualizarSelectoresObservaciones();
  }
}

function detenerSuscripcionEstado() {
  if (typeof unsubscribeEstado === "function") {
    unsubscribeEstado();
    unsubscribeEstado = null;
  }
  cursoSuscrito = null;
}

function suscribirEstadoRemoto(curso) {
  if (!curso) return;
  if (cursoSuscrito === curso && typeof unsubscribeEstado === "function") return;
  detenerSuscripcionEstado();
  cursoSuscrito = curso;
  const ruta = `${RAIZ}/cursos/${curso}/estado`;
  unsubscribeEstado = onValue(ref(db, ruta), (snap) => {
    const val = snap.exists() ? snap.val() : null;
    // Ignorar el eco de un guardado propio reciente
    if (val && val.updatedBy === DEVICE_ID && typeof val.updatedAt === "number" && val.updatedAt <= ultimoTimestampRemoto) {
      actualizarIndicadorSync("Sincronizado", false);
      return;
    }
    // Si hay un guardado local pendiente en vuelo, no pisar lo que el usuario está escribiendo
    if (pendienteGuardado && pendienteGuardado.curso === curso) {
      return;
    }
    aplicarEstadoRemotoEnUI(val);
    actualizarIndicadorSync("Sincronizado", false);
  }, (err) => {
    console.error("Error en suscripción en tiempo real a Firebase:", err);
    actualizarIndicadorSync("Sin conexión", true);
  });
}

async function cargarEstadoRemoto() {
  const curso = document.getElementById("fb-curso").value;
  if (!curso) return;
  const ruta = `${RAIZ}/cursos/${curso}/estado`;
  try {
    const snap = await get(ref(db, ruta));
    aplicarEstadoRemotoEnUI(snap.exists() ? snap.val() : null);
    avisarImport(`Curso ${curso} cargado (${estadoClase.alumnos.length} alumnos/as).`, "ok");
    actualizarIndicadorSync("Sincronizado", false);
    suscribirEstadoRemoto(curso);
  } catch (e) {
    console.error("Error cargando estado remoto:", e);
    actualizarIndicadorSync("Error al cargar", true);
    avisarImport("No se pudo sincronizar con Firebase: " + (e && e.message ? e.message : e), "error");
  }
}

let pendienteGuardado = null;

async function ejecutarGuardadoRemoto(curso, copia) {
  if (!curso) return;
  try {
    actualizarIndicadorSync("Guardando…", false);
    await set(ref(db, `${RAIZ}/cursos/${curso}/estado`), copia);
    actualizarIndicadorSync("Sincronizado", false);
  } catch (e) {
    console.error("Error guardando en Firebase:", e);
    actualizarIndicadorSync("Error al guardar", true);
    avisarImport("No se pudieron sincronizar los cambios en la nube. Revisa la conexión.", "error");
  }
}

function guardarEstadoRemoto(datos) {
  if (!sesion) return;
  const curso = document.getElementById("fb-curso").value;
  if (!curso) return;
  const copia = JSON.parse(JSON.stringify(datos));
  const ahora = Date.now();
  copia.updatedAt = ahora;
  copia.updatedBy = DEVICE_ID;
  ultimoTimestampRemoto = ahora;
  pendienteGuardado = { curso, copia };
  actualizarIndicadorSync("Pendiente…", false);
  clearTimeout(timerGuardado);
  timerGuardado = setTimeout(async () => {
    const tarea = pendienteGuardado;
    pendienteGuardado = null;
    if (tarea) await ejecutarGuardadoRemoto(tarea.curso, tarea.copia);
  }, 60);
}

function flushGuardadoRemoto() {
  if (!sesion || !pendienteGuardado) return;
  clearTimeout(timerGuardado);
  const tarea = pendienteGuardado;
  pendienteGuardado = null;
  ejecutarGuardadoRemoto(tarea.curso, tarea.copia);
}

window.addEventListener("pagehide", flushGuardadoRemoto);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") flushGuardadoRemoto();
});

window.fbObservaciones = {
  guardarEstadoRemoto,
  cargarEstadoRemoto
};

function actualizarUISesion() {
  const overlay = document.getElementById("auth-overlay");
  const badge = document.getElementById("sesion-usuario");
  const btnAdmin = document.getElementById("btn-admin-usuarios");
  const btnCursos = document.getElementById("btn-gestion-cursos");
  const panelAdmin = document.getElementById("panel-admin");
  const panelCursos = document.getElementById("panel-cursos");
  if (!sesion) {
    overlay.hidden = false;
    badge.textContent = "Sin sesión";
    btnAdmin.hidden = true;
    if (btnCursos) btnCursos.hidden = true;
    panelAdmin.hidden = true;
    if (panelCursos) panelCursos.hidden = true;
    return;
  }
  overlay.hidden = true;
  badge.textContent = `${sesion.nombre || sesion.usuario} (${sesion.rol})`;
  btnAdmin.hidden = sesion.rol !== "admin";
  if (btnCursos) btnCursos.hidden = false;
  if (sesion.rol !== "admin") panelAdmin.hidden = true;
}

document.getElementById("form-login").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = document.getElementById("login-error");
  err.textContent = "";
  const u = limpiarUsuario(document.getElementById("login-usuario").value);
  const p = document.getElementById("login-pass").value;
  if (!u || !p) { err.textContent = "Introduce usuario y contraseña."; return; }
  try {
    await asegurarAdminInicial();
    const snap = await get(ref(db, `${RAIZ}/usuarios/${u}`));
    if (!snap.exists()) { err.textContent = "Usuario o contraseña incorrectos."; return; }
    const data = snap.val();
    if (data.activo === false) { err.textContent = "Este usuario está desactivado."; return; }
    const h = await hashPass(p);
    if (h !== data.passHash) { err.textContent = "Usuario o contraseña incorrectos."; return; }
    sesion = { usuario: u, nombre: data.nombre || u, rol: data.rol || "docente" };
    sessionStorage.setItem(SESION_KEY, JSON.stringify(sesion));
    document.getElementById("login-pass").value = "";
    actualizarUISesion();
    await cargarCursosDesdeFirebase();
    await cargarEstadoRemoto();
  } catch (ex) {
    err.textContent = "No se pudo conectar con Firebase: " + (ex && (ex.code || ex.message) ? (ex.code || ex.message) : ex);
    console.error(ex);
  }
});

document.getElementById("btn-cerrar-sesion").addEventListener("click", () => {
  flushGuardadoRemoto();
  detenerSuscripcionEstado();
  sesion = null;
  sessionStorage.removeItem(SESION_KEY);
  actualizarUISesion();
});

document.getElementById("fb-curso").addEventListener("change", () => {
  cargarEstadoRemoto();
});

/* ---------- Administración de usuarios (solo admin) ---------- */
async function cargarListaUsuarios() {
  const lista = document.getElementById("adm-lista-usuarios");
  lista.innerHTML = "";
  const snap = await get(ref(db, `${RAIZ}/usuarios`));
  if (!snap.exists()) return;
  const usuarios = snap.val();
  Object.keys(usuarios).sort().forEach((k) => {
    const u = usuarios[k];
    const row = document.createElement("div");
    row.className = "admin-user-row";
    const info = document.createElement("div");
    info.innerHTML = `<strong>${u.usuario}</strong> — ${u.nombre || ""} <span class="admin-user-meta">(${u.rol || "docente"} · ${u.activo === false ? "Desactivado" : "Activo"})</span>`;
    const acc = document.createElement("div");
    acc.className = "admin-acciones";
    acc.style.marginBottom = "0";

    const btnEdit = document.createElement("button");
    btnEdit.type = "button";
    btnEdit.className = "btn small";
    btnEdit.textContent = "Editar";
    btnEdit.addEventListener("click", () => {
      editandoUsuario = u.usuario;
      document.getElementById("adm-usuario").value = u.usuario;
      document.getElementById("adm-usuario").disabled = true;
      document.getElementById("adm-nombre").value = u.nombre || "";
      document.getElementById("adm-rol").value = u.rol || "docente";
      document.getElementById("adm-activo").value = u.activo === false ? "0" : "1";
      document.getElementById("adm-pass").value = "";
      document.getElementById("adm-pass-confirm").value = "";
      document.getElementById("adm-pass-hint").textContent = "(dejar vacía para mantener)";
      document.getElementById("btn-adm-cancelar").hidden = false;
    });
    acc.appendChild(btnEdit);

    if (u.usuario !== "admin") {
      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "btn small peligro";
      btnDel.textContent = "Eliminar";
      btnDel.addEventListener("click", async () => {
        await remove(ref(db, `${RAIZ}/usuarios/${u.usuario}`));
        await cargarListaUsuarios();
      });
      acc.appendChild(btnDel);
    }

    row.appendChild(info);
    row.appendChild(acc);
    lista.appendChild(row);
  });
}

function resetFormAdmin() {
  editandoUsuario = null;
  document.getElementById("form-admin-usuario").reset();
  document.getElementById("adm-usuario").disabled = false;
  document.getElementById("adm-pass-hint").textContent = "(obligatoria)";
  document.getElementById("btn-adm-cancelar").hidden = true;
}

document.getElementById("btn-admin-usuarios").addEventListener("click", async () => {
  const panel = document.getElementById("panel-admin");
  panel.hidden = !panel.hidden;
  if (!panel.hidden) {
    resetFormAdmin();
    await cargarListaUsuarios();
  }
});

document.getElementById("btn-cerrar-admin").addEventListener("click", () => {
  document.getElementById("panel-admin").hidden = true;
});

document.getElementById("btn-adm-cancelar").addEventListener("click", resetFormAdmin);

document.getElementById("form-admin-usuario").addEventListener("submit", async (e) => {
  e.preventDefault();
  const est = document.getElementById("adm-estado");
  est.textContent = "";
  const u = editandoUsuario || limpiarUsuario(document.getElementById("adm-usuario").value);
  const nombre = document.getElementById("adm-nombre").value.trim() || u;
  const rol = document.getElementById("adm-rol").value;
  const activo = document.getElementById("adm-activo").value === "1";
  const pass = document.getElementById("adm-pass").value;
  const passConfirm = document.getElementById("adm-pass-confirm").value;

  if (!u) { est.textContent = "Nombre de usuario no válido."; return; }
  if (!editandoUsuario && !pass) { est.textContent = "La contraseña es obligatoria para nuevos usuarios."; return; }
  if (pass && pass !== passConfirm) { est.textContent = "Las contraseñas no coinciden."; return; }

  const payload = { usuario: u, nombre, rol, activo };
  if (pass) payload.passHash = await hashPass(pass);

  if (editandoUsuario) {
    await update(ref(db, `${RAIZ}/usuarios/${u}`), payload);
    est.textContent = `Usuario ${u} actualizado.`;
  } else {
    const existe = await get(ref(db, `${RAIZ}/usuarios/${u}`));
    if (existe.exists()) { est.textContent = "Ese usuario ya existe."; return; }
    await set(ref(db, `${RAIZ}/usuarios/${u}`), payload);
    est.textContent = `Usuario ${u} creado.`;
  }
  resetFormAdmin();
  await cargarListaUsuarios();
});

/* ---------- Gestión de cursos escolares ---------- */
async function cargarListaCursos() {
  const lista = document.getElementById("cur-lista-cursos");
  if (!lista) return;
  lista.innerHTML = "";
  const cursos = await cargarCursosDesdeFirebase();
  const keys = Object.keys(cursos).sort();
  keys.forEach((k) => {
    const c = cursos[k];
    const row = document.createElement("div");
    row.className = "admin-user-row";
    const info = document.createElement("div");
    info.innerHTML = `<strong>${c.nombre || k}</strong>${c.desc ? ` <span class="admin-user-meta">— ${c.desc}</span>` : ""}`;
    const acc = document.createElement("div");
    acc.className = "admin-acciones";
    acc.style.marginBottom = "0";

    const btnSel = document.createElement("button");
    btnSel.type = "button";
    btnSel.className = "btn small";
    btnSel.textContent = "Seleccionar";
    btnSel.addEventListener("click", async () => {
      document.getElementById("fb-curso").value = k;
      await cargarEstadoRemoto();
    });
    acc.appendChild(btnSel);

    const btnEdit = document.createElement("button");
    btnEdit.type = "button";
    btnEdit.className = "btn small";
    btnEdit.textContent = "Editar";
    btnEdit.addEventListener("click", () => {
      editandoCursoId = k;
      document.getElementById("cur-nombre").value = c.nombre || k;
      document.getElementById("cur-desc").value = c.desc || "";
      document.getElementById("btn-cur-cancelar").hidden = false;
    });
    acc.appendChild(btnEdit);

    if (keys.length > 1) {
      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "btn small peligro";
      btnDel.textContent = "Eliminar";
      btnDel.addEventListener("click", async () => {
        if (!confirm(`¿Eliminar el curso "${c.nombre || k}" y todos sus datos?`)) return;
        await remove(ref(db, `${RAIZ}/cursos_meta/${k}`));
        await remove(ref(db, `${RAIZ}/cursos/${k}`));
        await cargarListaCursos();
        await cargarEstadoRemoto();
      });
      acc.appendChild(btnDel);
    }

    row.appendChild(info);
    row.appendChild(acc);
    lista.appendChild(row);
  });
}

function resetFormCurso() {
  editandoCursoId = null;
  document.getElementById("form-gestion-curso").reset();
  document.getElementById("btn-cur-cancelar").hidden = true;
}

document.getElementById("btn-gestion-cursos").addEventListener("click", async () => {
  const panel = document.getElementById("panel-cursos");
  panel.hidden = !panel.hidden;
  if (!panel.hidden) {
    resetFormCurso();
    await cargarListaCursos();
  }
});

document.getElementById("btn-cerrar-cursos").addEventListener("click", () => {
  document.getElementById("panel-cursos").hidden = true;
});

document.getElementById("btn-cur-cancelar").addEventListener("click", resetFormCurso);

document.getElementById("form-gestion-curso").addEventListener("submit", async (e) => {
  e.preventDefault();
  const est = document.getElementById("cur-estado");
  est.textContent = "";
  const nombre = document.getElementById("cur-nombre").value.trim();
  const desc = document.getElementById("cur-desc").value.trim();
  if (!nombre) { est.textContent = "Introduce un nombre para el curso."; return; }
  const id = editandoCursoId || limpiarCursoId(nombre);
  if (!id) { est.textContent = "Nombre de curso no válido."; return; }

  const payload = { id, nombre, desc };
  if (editandoCursoId) {
    await update(ref(db, `${RAIZ}/cursos_meta/${id}`), payload);
    est.textContent = `Curso ${nombre} actualizado.`;
  } else {
    const existe = await get(ref(db, `${RAIZ}/cursos_meta/${id}`));
    if (existe.exists()) { est.textContent = "Ese curso ya existe."; return; }
    await set(ref(db, `${RAIZ}/cursos_meta/${id}`), payload);
    est.textContent = `Curso ${nombre} creado.`;
  }
  resetFormCurso();
  await cargarListaCursos();
  document.getElementById("fb-curso").value = id;
  await cargarEstadoRemoto();
});

// Restaurar sesión si existe en sessionStorage y cargar siempre datos de Firebase al arrancar
try {
  const guardada = sessionStorage.getItem(SESION_KEY);
  if (guardada) {
    sesion = JSON.parse(guardada);
  }
} catch (e) {
  sesion = null;
}
actualizarUISesion();
cargarCursosDesdeFirebase()
  .then(() => cargarEstadoRemoto())
  .catch((e) => console.error("Error cargando estado inicial de Firebase:", e));
