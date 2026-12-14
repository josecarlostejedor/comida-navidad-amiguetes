/* Comida de Navidad · Amiguetes de Benavente */
(function () {
  "use strict";
  const C = window.CONFIG, M = window.MENU, IDX = window.MENU_INDEX;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const eur = n => (Math.round(n * 100) / 100).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------------- Estado ----------------
  const VACIO = { nombre: "", apellidos: "", asiste: null, menu: null, comentario: "", confirmado: false };
  let estado = Object.assign({}, VACIO);
  try {
    const g = JSON.parse(localStorage.getItem("amiguetes-estado") || "null");
    if (g) { estado = Object.assign({}, VACIO); Object.keys(VACIO).forEach(k => { if (k in g) estado[k] = g[k]; }); }
  } catch (e) {}
  const guardarLocal = () => { try { localStorage.setItem("amiguetes-estado", JSON.stringify(estado)); } catch (e) {} };

  // ---------------- Config en pantalla ----------------
  const fechaCorta = (() => { const d = new Date(C.evento.fechaISO + "T12:00:00"); return d.toLocaleDateString("es-ES", { day: "numeric", month: "long" }); })();
  const valoresCfg = {
    grupo: C.grupo, fecha: C.evento.fechaTexto, hora: C.evento.hora + " h", restaurante: C.restaurante.nombre,
    fechaCorta, titulo: C.evento.titulo, fechaLimite: C.reserva.fechaLimiteTexto, anticipo: C.reserva.anticipo + " %",
    direccion: C.restaurante.direccion + ", " + C.restaurante.cp, localidad: C.restaurante.localidad,
  };
  $$("[data-cfg]").forEach(el => { el.textContent = valoresCfg[el.dataset.cfg] ?? ""; });
  $("#enlace-mapa").href = C.restaurante.mapa;
  $("#enlace-tel").href = "tel:" + C.restaurante.telefonoLink;
  $("#enlace-tel").textContent = C.restaurante.telefono;

  // ---------------- Nieve ----------------
  (function nieve() {
    const caja = $(".nieve"), n = window.innerWidth < 600 ? 22 : 40;
    for (let i = 0; i < n; i++) {
      const c = document.createElement("span");
      c.className = "copo"; c.textContent = Math.random() > .5 ? "❄" : "•";
      c.style.left = Math.random() * 100 + "vw";
      c.style.fontSize = (6 + Math.random() * 12) + "px";
      c.style.animationDuration = (9 + Math.random() * 14) + "s";
      c.style.animationDelay = (-Math.random() * 20) + "s";
      c.style.setProperty("--deriva", (Math.random() * 80 - 40) + "px");
      caja.appendChild(c);
    }
  })();

  // ---------------- Navegación ----------------
  const PASOS = ["menu", "resumen"];
  const REQUIERE_SI = PASOS;
  function ir(id) {
    if (REQUIERE_SI.includes(id) && !(estado.nombre && estado.asiste === true)) id = "registro";
    if (id === "resumen" && !IDX[estado.menu]) id = "menu";
    $$(".pantalla").forEach(s => s.classList.toggle("activa", s.id === id));
    const i = PASOS.indexOf(id);
    $("#pasos").hidden = i < 0;
    $$("#pasos li").forEach((li, k) => { li.classList.toggle("actual", k === i); li.classList.toggle("hecho", k < i); });
    $$(".nombre-usuario").forEach(e => { e.textContent = estado.nombre || "amiguete"; });
    if (id === "registro") prepararRegistro();
    if (id === "resumen") pintarResumen();
    if (id === "informe") cargarInforme();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-ir]");
    if (b) { e.preventDefault(); ir(b.dataset.ir); }
  });

  // ---------------- Registro ----------------
  function prepararRegistro() {
    $("#nombre").value = estado.nombre; $("#apellidos").value = estado.apellidos;
    $$("input[name=asiste]").forEach(r => { r.checked = (r.value === "si" && estado.asiste === true) || (r.value === "no" && estado.asiste === false); });
    $("#error-registro").textContent = "";
  }
  $("#form-registro").addEventListener("submit", async e => {
    e.preventDefault();
    const nombre = $("#nombre").value.trim(), apellidos = $("#apellidos").value.trim();
    const r = $("input[name=asiste]:checked");
    if (!nombre || !apellidos) return ($("#error-registro").textContent = "Escribe tu nombre y tus apellidos.");
    if (!r) return ($("#error-registro").textContent = "Indica si podrás venir.");
    const cambioPersona = nombre !== estado.nombre || apellidos !== estado.apellidos;
    if (cambioPersona) estado = Object.assign({}, VACIO);
    Object.assign(estado, { nombre, apellidos, asiste: r.value === "si", confirmado: false });
    guardarLocal();
    if (estado.asiste) return ir("menu");
    // No asiste: se guarda directamente
    ir("noasiste");
    $("#estado-no").textContent = "Guardando tu respuesta…";
    try { await enviar({ nombre, apellidos, asiste: false }); $("#estado-no").textContent = "✔ Hemos apuntado que este año no puedes venir."; }
    catch (err) { $("#estado-no").textContent = "No se pudo guardar tu respuesta (" + err.message + "). Inténtalo de nuevo más tarde."; }
  });

  // ---------------- Pintar menús ----------------
  const precioCorto = n => (Number.isInteger(n) ? n : n.toFixed(2).replace(".", ",")) + " €";
  $("#carta-menus").innerHTML = M.menus.map(m => `
    <label class="menu-op"><input type="radio" name="menu" value="${m.id}" />
      <span class="menu-caja">
        <span class="menu-cab"><span class="menu-num">Menú ${m.numero}</span><span class="menu-precio">${precioCorto(m.precio)}<small>por persona</small></span></span>
        <span class="menu-orn" aria-hidden="true">✦ ❄ ✦</span>
        <span class="menu-platos">${m.platos.map(p => `<span class="menu-plato">${esc(p)}</span>`).join("")}</span>
        <span class="menu-postre"><b>Postre</b> ${esc(M.incluye.postre)}</span>
        <span class="menu-marca">✔ Elegido</span>
      </span></label>`).join("");
  $("#incluye").innerHTML = `<b>🍷 Todos los menús incluyen:</b> ${esc(M.incluye.postre.toLowerCase().replace(/^./, c => c.toUpperCase()))} · ${M.incluye.bebida.map(esc).join(" · ")}`;

  function restaurar() {
    $$("input[name=menu]").forEach(i => { i.checked = i.value === estado.menu; });
    $("#comentario").value = estado.comentario;
    actualizarMenu();
  }
  function actualizarMenu() {
    const m = IDX[estado.menu];
    $("#sel-menu").textContent = m ? `✔ ${m.nombre} · ${eur(m.precio)}` : "Ningún menú elegido";
    $("#btn-a-resumen").disabled = !m;
  }
  $("#carta-menus").addEventListener("change", () => {
    const s = $("input[name=menu]:checked"); estado.menu = s ? s.value : null;
    estado.confirmado = false; guardarLocal(); actualizarMenu();
  });
  $("#comentario").addEventListener("input", e => { estado.comentario = e.target.value; estado.confirmado = false; guardarLocal(); });
  $("#btn-a-resumen").addEventListener("click", () => ir("resumen"));

  // ---------------- Cálculo ----------------
  function calcular(s) {
    const m = IDX[s.menu];
    if (!m) return { menu: null, lineas: [], total: 0 };
    return { menu: m, lineas: [{ tipo: m.nombre, concepto: m.platos.join(" · "), importe: m.precio }], total: m.precio };
  }

  // ---------------- Resumen y confirmación ----------------
  function pintarResumen() {
    const { menu: m, total } = calcular(estado);
    $("#tabla-resumen").innerHTML = (m ? `
      <tr><td class="tipo">Tu menú</td><td><strong>${esc(m.nombre)}</strong><ul class="lista-resumen">${m.platos.map(p => `<li>${esc(p)}</li>`).join("")}</ul></td><td class="imp">${eur(m.precio)}</td></tr>
      <tr><td class="tipo">Postre</td><td colspan="2">${esc(M.incluye.postre)}</td></tr>
      <tr><td class="tipo">Incluye</td><td colspan="2">${M.incluye.bebida.map(esc).join(" · ")}</td></tr>` : "")
      + (estado.comentario ? `<tr><td class="tipo">Comentario</td><td colspan="2">${esc(estado.comentario)}</td></tr>` : "")
      + `<tr class="total"><td colspan="2">Total por persona</td><td class="imp">${eur(total)}</td></tr>`;
    $("#anticipo-importe").innerHTML = m ? `: <strong>${eur(m.precio * C.reserva.anticipo / 100)}</strong> en tu caso` : "";
    $("#confirmado").hidden = !estado.confirmado;
    $("#btn-confirmar").hidden = estado.confirmado;
    $("#error-resumen").textContent = "";
  }
  $("#btn-confirmar").addEventListener("click", async () => {
    const b = $("#btn-confirmar"); b.disabled = true; b.textContent = "Guardando…";
    try {
      const { total } = calcular(estado);
      await enviar(Object.assign({}, estado, { asiste: true, total }));
      estado.confirmado = true; guardarLocal(); pintarResumen();
      $("#confirmado").scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      $("#error-resumen").textContent = "No se pudo guardar: " + err.message + ". Inténtalo otra vez.";
    } finally { b.disabled = false; b.textContent = "✔ Confirmar mi menú"; }
  });

  // Modo demostración (vista previa sin servidor): guarda en este navegador
  const DEMO = window.MODO_DEMO === true;
  const leerDemo = () => { try { return JSON.parse(localStorage.getItem("amiguetes-demo-respuestas") || "{}"); } catch (e) { return {}; } };
  async function enviar(datos) {
    if (DEMO) {
      const d = leerDemo();
      const id = (datos.nombre + " " + datos.apellidos).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
      d[id] = Object.assign({}, datos, { id, fecha: new Date().toISOString() });
      try { localStorage.setItem("amiguetes-demo-respuestas", JSON.stringify(d)); } catch (e) {}
      return { ok: true };
    }
    const r = await fetch("/api/respuestas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) throw new Error(j.error || "error " + r.status);
    return j;
  }

  // ---------------- Informe del grupo ----------------
  let ultimoInforme = null;
  async function cargarInforme() {
    const cont = $("#contenido-informe");
    cont.innerHTML = '<p class="sub">Cargando…</p>';
    try {
      let j;
      if (DEMO) j = { persistente: true, respuestas: Object.values(leerDemo()).sort((a, b) => a.fecha.localeCompare(b.fecha)) };
      else {
        const r = await fetch("/api/respuestas", { cache: "no-store" });
        j = await r.json();
        if (!r.ok) throw new Error(j.error || "error " + r.status);
      }
      $("#aviso-persistencia").hidden = j.persistente !== false;
      ultimoInforme = analizar(j.respuestas || []);
      cont.innerHTML = informeHTML(ultimoInforme);
    } catch (err) {
      cont.innerHTML = `<p class="error">No se pudo cargar el informe: ${esc(err.message)}</p>`;
    }
  }
  $("#btn-recargar").addEventListener("click", cargarInforme);

  function analizar(resp) {
    const si = resp.filter(r => r.asiste).map(r => Object.assign({}, r, { calc: calcular(r) }));
    const no = resp.filter(r => !r.asiste);
    const menus = M.menus.map(m => {
      const n = si.filter(r => r.menu === m.id).length;
      return { id: m.id, nombre: "Menú " + m.numero, precio: m.precio, n, subtotal: n * m.precio };
    });
    return { si, no, menus, sinMenu: si.filter(r => !IDX[r.menu]).length, total: si.reduce((a, r) => a + r.calc.total, 0), generado: new Date() };
  }
  const nombreDe = r => r.nombre + " " + r.apellidos;
  function menusHTML(lista) {
    const max = Math.max(1, ...lista.map(v => v.n));
    return `<ul class="votos">${lista.map(v => `<li><span class="nom-v">${esc(v.nombre)} <small>(${eur(v.precio)})</small></span><span class="barra-v"><i style="width:${(v.n / max) * 100}%"></i></span><span class="n">${v.n}</span></li>`).join("")}</ul>`;
  }
  const papelera = r => `<button type="button" class="btn-papelera" data-borrar="${esc(r.id)}" data-nombre="${esc(nombreDe(r))}" title="Borrar este registro" aria-label="Borrar a ${esc(nombreDe(r))}" style="background:none;border:0;cursor:pointer;font-size:1rem;padding:2px 6px 2px 0">🗑</button>`;

  // ---- Borrar un registro (pide el código de administrador) ----
  function pedirCodigo(nombre, error) {
    return new Promise(resolve => {
      const fondo = document.createElement("div");
      fondo.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:50;display:flex;align-items:center;justify-content:center;padding:16px";
      fondo.innerHTML = `<form style="background:#fffaf0;border-radius:16px;padding:22px;max-width:360px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.4);font-family:Montserrat,sans-serif">
        <h3 style="margin:0 0 8px;font-family:'Playfair Display',serif;color:#8b1e2d">Borrar registro</h3>
        <p style="margin:0 0 12px">¿Borrar a <strong>${esc(nombre)}</strong>? Escribe el código de administrador:</p>
        ${error ? `<p style="margin:0 0 10px;padding:8px 10px;border-radius:8px;background:#fde8e8;color:#7a1d1d;font-weight:600">${esc(error)}</p>` : ""}
        <input type="password" inputmode="numeric" autocomplete="off" style="display:block;width:100%;padding:12px;border:1.5px solid #e8dcc0;border-radius:10px;font-size:16px" />
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px">
          <button type="button" class="btn btn-linea" data-x="no">Cancelar</button>
          <button type="submit" class="btn btn-oro">Borrar</button>
        </div></form>`;
      document.body.appendChild(fondo);
      const inp = fondo.querySelector("input"); inp.focus();
      const cerrar = v => { fondo.remove(); resolve(v); };
      fondo.querySelector("[data-x=no]").onclick = () => cerrar(null);
      fondo.addEventListener("click", e => { if (e.target === fondo) cerrar(null); });
      fondo.querySelector("form").onsubmit = e => { e.preventDefault(); cerrar(inp.value.trim()); };
    });
  }
  async function borrarRegistro(id, nombre) {
    let error = "";
    for (;;) {
      const codigo = await pedirCodigo(nombre, error);
      if (!codigo) return;
      try {
        if (DEMO) {
          // En la vista previa vale cualquier código (el de verdad solo lo comprueba el servidor)
          const d = leerDemo(); delete d[id];
          try { localStorage.setItem("amiguetes-demo-respuestas", JSON.stringify(d)); } catch (e) {}
        } else {
          const r = await fetch(`/api/respuestas?clave=${encodeURIComponent(codigo)}&id=${encodeURIComponent(id)}`, { method: "DELETE", cache: "no-store" });
          if (r.status === 403) throw new Error("Código incorrecto, o falta la variable ADMIN_KEY en Vercel (revisa que hiciste Redeploy después de crearla).");
          if (!r.ok) throw new Error("El servidor respondió con error " + r.status + ".");
        }
        await cargarInforme();
        return;
      } catch (err) {
        error = err.message || "No se ha podido borrar.";
      }
    }
  }
  $("#contenido-informe").addEventListener("click", e => {
    const b = e.target.closest("[data-borrar]");
    if (b) borrarRegistro(b.dataset.borrar, b.dataset.nombre);
  });

  function informeHTML(I) {
    const media = I.si.length ? I.total / I.si.length : 0;
    return `
      <div class="kpis">
        <div class="kpi"><b>${I.si.length}</b><span>vienen</span></div>
        <div class="kpi"><b>${I.no.length}</b><span>no pueden venir</span></div>
        <div class="kpi"><b>${eur(media)}</b><span>media por persona</span></div>
        <div class="kpi"><b>${eur(I.total)}</b><span>total del grupo</span></div>
      </div>
      <p class="nota">Menús de precio cerrado por persona: incluyen postre, café, vino, agua y gaseosa.</p>
      <p class="aviso-reserva corto">🔔 Confirmaciones hasta el <strong>${esc(C.reserva.fechaLimiteTexto)}</strong> · anticipo del <strong>${C.reserva.anticipo} %</strong> al reservar: <strong>${eur(I.total * C.reserva.anticipo / 100)}</strong> para todo el grupo.</p>
      ${I.sinMenu ? `<p class="aviso">⚠ ${I.sinMenu} ${I.sinMenu === 1 ? "persona confirmó" : "personas confirmaron"} con la carta antigua y no ${I.sinMenu === 1 ? "tiene" : "tienen"} menú: ${I.sinMenu === 1 ? "tiene" : "tienen"} que volver a elegir.</p>` : ""}
      <h3 class="cat">Cuántos hay de cada menú</h3>${menusHTML(I.menus)}
      <h3 class="cat">Quién viene y qué ha elegido</h3>
      ${I.si.length ? `<div class="tabla-wrap"><table class="tabla-grupo"><thead><tr><th>#</th><th>Nombre</th><th>Menú</th><th>Precio</th></tr></thead><tbody>
        ${I.si.map((r, i) => `<tr><td>${i + 1}</td><td>${papelera(r)}<strong>${esc(nombreDe(r))}</strong>${r.comentario ? `<br><small>💬 ${esc(r.comentario)}</small>` : ""}</td>
          <td>${esc((IDX[r.menu] || {}).nombre || "Sin menú")}</td><td class="imp">${eur(r.calc.total)}</td></tr>`).join("")}
      </tbody></table></div>` : '<p class="sub">Aún no ha confirmado nadie.</p>'}
      <h3 class="cat">No pueden venir</h3>
      ${I.no.length ? `<div class="chips">${I.no.map(r => `<span class="chip">${esc(nombreDe(r))} ${papelera(r)}</span>`).join("")}</div>` : '<p class="sub">Nadie, ¡de momento!</p>'}
      <p class="sub" style="margin-top:16px">Actualizado: ${I.generado.toLocaleString("es-ES")}</p>`;
  }

  // ---------------- PDF ----------------
  const ORO = [201, 162, 39], VERDE = [15, 46, 37], GRANATE = [139, 30, 45];
  async function imagenDataURL(src) {
    try {
      const b = await (await fetch(src)).blob();
      return await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => res(null); fr.readAsDataURL(b); });
    } catch (e) { return null; }
  }
  function cabecera(doc, titulo, sub) {
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(...VERDE); doc.rect(0, 0, W, 34, "F");
    doc.setDrawColor(...ORO); doc.setLineWidth(0.8); doc.line(0, 34, W, 34);
    doc.setTextColor(243, 227, 163); doc.setFont("times", "bold"); doc.setFontSize(19);
    doc.text(titulo, 14, 15);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(255, 255, 255);
    doc.text(sub, 14, 24);
  }
  function piePaginas(doc) {
    const n = doc.getNumberOfPages(), W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i); doc.setFontSize(8); doc.setTextColor(120);
      doc.text(`${C.grupo} · ${C.evento.titulo} · ${C.restaurante.nombre}, ${C.restaurante.localidad}`, 14, H - 8);
      doc.text(`Página ${i} de ${n}`, W - 14, H - 8, { align: "right" });
    }
  }
  const nombreFichero = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");

  async function pdfIndividual() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = doc.internal.pageSize.getWidth();
    cabecera(doc, "Comida de Navidad · " + C.grupo, `${C.evento.fechaTexto} · ${C.evento.hora} h · ${C.restaurante.nombre} (${C.restaurante.localidad})`);
    const img = await imagenDataURL("img/gatoamiguetes.jpg");
    if (img) doc.addImage(img, "JPEG", W - 54, 40, 40, 39);
    doc.setTextColor(...GRANATE); doc.setFont("times", "bold"); doc.setFontSize(17);
    doc.text("Informe individual de menú", 14, 48);
    doc.setFont("helvetica", "normal"); doc.setFontSize(11); doc.setTextColor(40);
    doc.text(`Comensal: ${estado.nombre} ${estado.apellidos}`, 14, 58);
    doc.text(`Fecha del informe: ${new Date().toLocaleString("es-ES")}`, 14, 65);
    doc.text(`Dirección: ${C.restaurante.direccion}, ${C.restaurante.cp} ${C.restaurante.localidad}`, 14, 72);
    doc.text(`Teléfono del restaurante: ${C.restaurante.telefono}`, 14, 79);
    const { menu: m, total } = calcular(estado);
    doc.autoTable({
      startY: 88,
      head: [["Menú elegido", "Platos", "Precio"]],
      body: [
        [m ? m.nombre : "-", m ? m.platos.join("\n") : "-", m ? eur(m.precio) : "-"],
        ["Postre", M.incluye.postre, "Incluido"],
        ["Bebida", M.incluye.bebida.join("\n"), "Incluido"],
      ],
      foot: [["", "TOTAL POR PERSONA", eur(total)]],
      theme: "grid",
      headStyles: { fillColor: VERDE, textColor: [243, 227, 163] },
      footStyles: { fillColor: [247, 239, 220], textColor: GRANATE, fontStyle: "bold", fontSize: 12 },
      columnStyles: { 0: { cellWidth: 32, fontStyle: "bold" }, 2: { halign: "right", cellWidth: 30 } },
      styles: { fontSize: 10, cellPadding: 3 },
    });
    let y = doc.lastAutoTable.finalY + 10;
    if (estado.comentario) { doc.setFontSize(10); doc.setTextColor(40); doc.text(doc.splitTextToSize("Comentario / alergias: " + estado.comentario, W - 28), 14, y); y += 12; }
    doc.setFillColor(247, 239, 220); doc.roundedRect(14, y, W - 28, 16, 3, 3, "F");
    doc.setFontSize(9); doc.setTextColor(90);
    doc.text(doc.splitTextToSize("Menú de grupo con precio cerrado por persona. Incluye postre, café, vino Castelo Nouveau, agua y gaseosa.", W - 36), 18, y + 7);
    y += 22;
    const anticipo = m ? m.precio * C.reserva.anticipo / 100 : 0;
    doc.setFillColor(...GRANATE); doc.roundedRect(14, y, W - 28, 30, 3, 3, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(12);
    doc.text("IMPORTANTE · NO TE OLVIDES, POR FAVOR", W / 2, y + 8, { align: "center" });
    doc.setFont("helvetica", "normal"); doc.setFontSize(10.5);
    doc.text(`Confirma tu menú como muy tarde el ${C.reserva.fechaLimiteTexto}.`, W / 2, y + 16, { align: "center" });
    doc.text(`Al hacer la reserva se paga por adelantado el ${C.reserva.anticipo} % del menú` + (m ? `: ${eur(anticipo)}.` : "."), W / 2, y + 23, { align: "center" });
    doc.setFont("helvetica", "normal");
    y += 26;
    doc.setTextColor(...GRANATE); doc.setFont("times", "italic"); doc.setFontSize(15);
    doc.text("¡Feliz Navidad y Próspero Año Nuevo!", W / 2, y + 42, { align: "center" });
    piePaginas(doc);
    doc.save(`Menu-${nombreFichero(estado.nombre + " " + estado.apellidos)}.pdf`);
  }

  async function pdfGrupo() {
    if (!ultimoInforme) await cargarInforme();
    const I = ultimoInforme; if (!I) return;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "landscape" });
    cabecera(doc, "Informe del grupo · " + C.grupo, `${C.evento.titulo} · ${C.evento.fechaTexto} · ${C.evento.hora} h · ${C.restaurante.nombre} · Tel. ${C.restaurante.telefono}`);
    doc.setTextColor(40); doc.setFontSize(11);
    const media = I.si.length ? I.total / I.si.length : 0;
    doc.text(`Vienen: ${I.si.length}   ·   No pueden venir: ${I.no.length}   ·   Media por persona: ${eur(media)}   ·   Total del grupo: ${eur(I.total)}`, 14, 44);
    doc.setFontSize(8.5); doc.setTextColor(110);
    doc.text(`Generado el ${I.generado.toLocaleString("es-ES")}. Menús de precio cerrado por persona: incluyen postre, café, vino, agua y gaseosa.`, 14, 50);
    doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(...GRANATE);
    doc.text(`Confirmaciones hasta el ${C.reserva.fechaLimiteTexto} · Anticipo del ${C.reserva.anticipo} % al reservar: ${eur(I.total * C.reserva.anticipo / 100)} para todo el grupo.`, 14, 55);
    doc.setFont("helvetica", "normal");
    const est = { theme: "grid", headStyles: { fillColor: VERDE, textColor: [243, 227, 163] }, styles: { fontSize: 9, cellPadding: 2.2 } };
    doc.autoTable(Object.assign({}, est, {
      startY: 59,
      head: [["Menú", "Platos", "Precio", "Comensales", "Subtotal"]],
      body: I.menus.map(v => [v.nombre, IDX[v.id].platos.join("\n"), eur(v.precio), v.n, eur(v.subtotal)]),
      foot: [["", "", "", I.si.length, eur(I.total)]],
      footStyles: { fillColor: [247, 239, 220], textColor: GRANATE, fontStyle: "bold" },
      columnStyles: { 0: { cellWidth: 24, fontStyle: "bold" }, 2: { halign: "right", cellWidth: 24 }, 3: { halign: "center", cellWidth: 28 }, 4: { halign: "right", cellWidth: 28 } },
    }));
    doc.addPage();
    doc.setFont("times", "bold"); doc.setFontSize(15); doc.setTextColor(...GRANATE);
    doc.text("Detalle por comensal", 14, 18);
    doc.autoTable(Object.assign({}, est, {
      startY: 23,
      head: [["#", "Nombre", "Menú", "Comentario / alergias", "Precio"]],
      body: I.si.length ? I.si.map((r, i) => [i + 1, nombreDe(r), (IDX[r.menu] || {}).nombre || "Sin menú", r.comentario || "", eur(r.calc.total)]) : [["", "Aún no ha confirmado nadie", "", "", ""]],
      foot: [["", "", "", "TOTAL", eur(I.total)]],
      footStyles: { fillColor: [247, 239, 220], textColor: GRANATE, fontStyle: "bold" },
      columnStyles: { 0: { cellWidth: 10 }, 2: { cellWidth: 28 }, 4: { halign: "right", cellWidth: 26 } },
    }));
    doc.autoTable(Object.assign({}, est, {
      startY: doc.lastAutoTable.finalY + 8,
      head: [["No pueden venir (" + I.no.length + ")"]],
      body: I.no.length ? I.no.map(r => [nombreDe(r)]) : [["Nadie, de momento"]],
      headStyles: { fillColor: GRANATE, textColor: [255, 255, 255] },
      tableWidth: 110,
    }));
    piePaginas(doc);
    doc.save("Informe-grupo-Amiguetes-de-Benavente.pdf");
  }

  const conPdf = fn => async e => {
    if (DEMO) {
      let n = e.currentTarget.parentElement.querySelector(".aviso-demo");
      if (!n) { n = document.createElement("p"); n.className = "nota aviso-demo"; e.currentTarget.parentElement.appendChild(n); }
      n.textContent = "En esta vista previa no se pueden descargar archivos. En la web publicada en Vercel este botón descarga el PDF.";
      return;
    }
    if (!window.jspdf) return alert("No se ha podido cargar el generador de PDF. Recarga la página.");
    try { await fn(); } catch (e) { console.error(e); alert("No se pudo generar el PDF: " + e.message); }
  };
  $("#btn-pdf-individual").addEventListener("click", conPdf(pdfIndividual));
  $("#btn-pdf-grupo").addEventListener("click", conPdf(pdfGrupo));

  // ---------------- Arranque ----------------
  restaurar();
  const inicial = (location.hash || "").slice(1);
  ir(document.getElementById(inicial) ? inicial : "inicio");
})();
