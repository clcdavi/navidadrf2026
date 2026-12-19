# Navidad Roca Fuerte 2026

App web del evento navideño (domingo 20 de diciembre de 2026, inicio 19:30 hs).

**URL:** https://navidad.pedidosrf.com

## Estructura

- `public/index.html` — app completa (HTML + CSS + JS, sin build). Pantallas: Inicio, Cronograma, Info.
- `data.json` — contenido del evento: datos generales, orden del cronograma, aviso.
- `worker.js` — Cloudflare Worker que sirve la app.
- `qr/` — código QR y cartel imprimible.

## Despliegue

Cloudflare Worker `navidad-rf-2026` con dominio personalizado `navidad.pedidosrf.com`.
El Worker lee de un namespace KV (`navidad-rf-2026`, binding `EVENT`):

- clave `html` → contenido de `public/index.html`
- clave `data` → contenido de `data.json`

La app consulta `/api/data` cada 20 s, así que los cambios en KV se ven en ~1 min sin redeploy.

## Control en vivo (`data.json`)

- `currentId`: id del número en escenario. `null` = automático (antes de `event.start` muestra cuenta regresiva; después, el primer número). `"__end__"` = evento finalizado.
- `notice`: aviso destacado en Inicio (vacío = oculto).
- `items`: orden del cronograma (sin horarios).
