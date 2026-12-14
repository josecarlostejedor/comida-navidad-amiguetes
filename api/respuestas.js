// API de respuestas: guarda y lista lo que elige cada amiguete.
// - En Vercel usa Upstash Redis (variables KV_REST_API_URL / KV_REST_API_TOKEN
//   o UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).
// - Sin esas variables guarda en un fichero temporal (solo para pruebas en local).
import { promises as fs } from "fs";

const CLAVE = "amiguetes:" + (process.env.EVENTO_ID || "navidad-2026");
const RURL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const RTOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const FICHERO = process.env.FICHERO_LOCAL || "/tmp/amiguetes-respuestas.json";
const persistente = Boolean(RURL && RTOKEN);

async function redis(cmd) {
  const r = await fetch(RURL, {
    method: "POST",
    headers: { Authorization: `Bearer ${RTOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

async function leerFichero() {
  try { return JSON.parse(await fs.readFile(FICHERO, "utf8")); } catch { return {}; }
}

async function listar() {
  if (persistente) {
    const plano = (await redis(["HGETALL", CLAVE])) || [];
    const out = [];
    for (let i = 0; i < plano.length; i += 2) {
      try { out.push(JSON.parse(plano[i + 1])); } catch {}
    }
    return out;
  }
  return Object.values(await leerFichero());
}

async function guardar(reg) {
  if (persistente) return redis(["HSET", CLAVE, reg.id, JSON.stringify(reg)]);
  const datos = await leerFichero();
  datos[reg.id] = reg;
  await fs.writeFile(FICHERO, JSON.stringify(datos, null, 2));
}

async function borrar(id) {
  if (persistente) return id ? redis(["HDEL", CLAVE, id]) : redis(["DEL", CLAVE]);
  const datos = await leerFichero();
  if (id) delete datos[id]; else for (const k of Object.keys(datos)) delete datos[k];
  await fs.writeFile(FICHERO, JSON.stringify(datos, null, 2));
}

const texto = (v, max = 80) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);
const ident = v => (typeof v === "string" && /^[a-z0-9-]{1,40}$/.test(v) ? v : null);
const idPersona = (n, a) =>
  (n + " " + a).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

function limpiar(b) {
  const nombre = texto(b.nombre, 40);
  const apellidos = texto(b.apellidos, 60);
  if (!nombre || !apellidos) throw new Error("Faltan el nombre o los apellidos");
  const reg = {
    id: idPersona(nombre, apellidos),
    nombre, apellidos,
    asiste: b.asiste === true,
    fecha: new Date().toISOString(),
  };
  if (reg.asiste) {
    const ent = Array.isArray(b.entrantes) ? b.entrantes.map(ident).filter(Boolean).slice(0, 5) : [];
    reg.entrantes = [...new Set(ent)];
    reg.segundo = ident(b.segundo);
    reg.sinGluten = b.sinGluten === true;
    reg.ingredienteExtra = texto(b.ingredienteExtra, 60);
    reg.guarnicion = ident(b.guarnicion);
    reg.salsaExtra = b.salsaExtra === true;
    reg.pan = ident(b.pan);
    reg.postre = ident(b.postre);
    reg.comentario = texto(b.comentario, 200);
    const t = Number(b.total);
    reg.total = Number.isFinite(t) && t >= 0 && t < 1000 ? Math.round(t * 100) / 100 : 0;
  }
  return reg;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") {
      const lista = (await listar()).sort((a, b) => a.fecha.localeCompare(b.fecha));
      return res.status(200).json({ persistente, respuestas: lista });
    }
    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const reg = limpiar(body);
      await guardar(reg);
      return res.status(200).json({ ok: true, persistente, registro: reg });
    }
    if (req.method === "DELETE") {
      const clave = process.env.ADMIN_KEY;
      const q = req.query || {};
      if (!clave || q.clave !== clave) return res.status(403).json({ error: "Clave de administrador incorrecta" });
      await borrar(q.id ? String(q.id) : null);
      return res.status(200).json({ ok: true });
    }
    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ error: "Método no permitido" });
  } catch (e) {
    return res.status(400).json({ error: e.message || "Error" });
  }
}
