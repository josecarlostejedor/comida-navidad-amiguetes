# 🎄 Comida de Navidad · Amiguetes de Benavente

Web para confirmar la asistencia a la comida de Navidad en **Las Cubas Grill (La Bañeza)**, elegir el menú
y obtener un **informe individual en PDF** y un **informe del grupo** que se va llenando solo.

- 📅 Domingo 27 de diciembre de 2026 · 15:00 h
- 📍 Las Cubas Grill · Calle Portugal 51-53, 24750 La Bañeza (León) · Tel. 987 354 908

---

## 1. Subir el proyecto a GitHub (sin instalar nada)

1. Entra en <https://github.com> e inicia sesión (o créate una cuenta).
2. Pulsa **New repository** → ponle un nombre (por ejemplo `comida-navidad-amiguetes`) → **Create repository**.
3. En la página del repositorio vacío pulsa **uploading an existing file**.
4. Descomprime el ZIP en tu ordenador y **arrastra todo el contenido de la carpeta** (las carpetas `api` y `public`
   y los ficheros `package.json`, `vercel.json`, `README.md`, etc.) a la ventana de GitHub.
5. Pulsa **Commit changes**.

## 2. Publicarlo en Vercel

1. Entra en <https://vercel.com> e inicia sesión **con tu cuenta de GitHub**.
2. Pulsa **Add New… → Project**, elige el repositorio `comida-navidad-amiguetes` y pulsa **Import**.
3. No cambies nada (Framework: *Other*) y pulsa **Deploy**.
4. En un minuto tendrás una dirección del tipo `https://comida-navidad-amiguetes.vercel.app`.

## 3. Base de datos (IMPRESCINDIBLE para el informe del grupo)

Sin este paso la web funciona, pero las respuestas **no se guardan de forma permanente** (verás un aviso rojo
en el informe del grupo).

1. En Vercel, dentro del proyecto, ve a la pestaña **Storage**.
2. Pulsa **Create Database** → elige **Upstash for Redis** (plan gratuito) → **Continue / Create**.
3. Cuando te pregunte, **conéctala a este proyecto** (Connect Project). Vercel añadirá solo las variables
   `KV_REST_API_URL` y `KV_REST_API_TOKEN`.
4. Ve a **Deployments**, en el último despliegue pulsa **⋯ → Redeploy**.

Listo: abre el **Informe del grupo** y el aviso rojo habrá desaparecido.

## 4. Enviar la web a los amiguetes

Comparte el enlace de Vercel por WhatsApp. Cada uno:

1. Lee la invitación y pulsa **Confirmar asistencia**.
2. Escribe nombre y apellidos y marca si viene o no.
3. Si **no** viene → mensaje de despedida y queda apuntado.
4. Si **sí** viene → ve las recomendaciones de la casa → vota hasta 3 entrantes para compartir →
   elige segundo u hamburguesa → guarnición, pan y postre → confirma → descarga su **PDF individual**
   → información del restaurante → despedida.

El botón **📋 Informe del grupo** (arriba a la derecha) está siempre disponible y permite descargar el
**PDF del grupo** con los entrantes más votados, qué ha pedido cada uno, quién no viene y el presupuesto aproximado.

> Si alguien vuelve a rellenarlo con el mismo nombre y apellidos, se **sustituye** su respuesta anterior.

---

## ⚙️ Cambiar datos (administrador)

Todo se edita desde GitHub (abre el fichero → icono del lápiz ✏️ → **Commit changes**). Vercel se actualiza solo.

| Qué quieres cambiar | Fichero |
|---|---|
| Fecha, hora, dirección, teléfono, nº máximo de entrantes | `public/config.js` |
| Platos y precios de la carta | `public/menu.js` |
| Textos de las pantallas | `public/index.html` |
| Fotos | carpeta `public/img/` (mismo nombre de fichero) |

### Cómo se calcula el precio aproximado

- **Entrantes**: se comparten. Se estima la parte de cada persona como la media del precio de los entrantes que
  ha votado × 0,75 (≈ 3 platos repartidos entre 4). Se cambia en `config.js` (`platosEntrantePorPersona`).
- **Croquetas** (2,20 €/ud): se estima una ración de 8 uds = 17,60 €.
- **Chuleta** (65 €/kg): se estima una ración de unos 500 g = 32,50 €.
- Segundo + extras de hamburguesa (+1 €) + guarnición + salsa extra + pan + postre.
- **No incluye bebida ni café.** Los importes son orientativos.

### Borrar respuestas de prueba (opcional)

1. En Vercel → **Settings → Environment Variables** añade `ADMIN_KEY` con una clave secreta y haz *Redeploy*.
2. Para borrar a una persona abre en el navegador la consola (F12) en tu web y ejecuta:
   ```js
   fetch('/api/respuestas?clave=TU_CLAVE&id=nombre-apellidos', { method: 'DELETE' })
   ```
   (el `id` es el nombre y apellidos en minúsculas, sin acentos y con guiones; aparece en `/api/respuestas`).
   Sin `&id=...` se borran **todas** las respuestas.

### Usarla otro año

Cambia la fecha en `config.js` y, para empezar con el informe vacío, añade en Vercel la variable
`EVENTO_ID` (por ejemplo `navidad-2027`) y haz *Redeploy*.

---

## Probar en tu ordenador (opcional)

Con Node.js 18 o superior:

```bash
npm run dev
```

y abre <http://localhost:3000>. En local las respuestas se guardan en un fichero temporal.

## Estructura

```
api/respuestas.js        API (guardar / listar / borrar respuestas)
public/index.html        Pantallas
public/styles.css        Estilos
public/app.js            Lógica, cálculo de precios y PDF
public/config.js         ⚙️ Fecha, hora y datos del restaurante
public/menu.js           🍽 Carta con precios
public/img/              Fotos
public/vendor/           Librerías de PDF (jsPDF)
dev-server.mjs           Servidor para pruebas locales
```
