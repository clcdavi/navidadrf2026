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

- Cronograma: tarjetas en orden, con énfasis rotativo cada 3,5 s (sin estados "en vivo").
- `notice`: aviso destacado en Inicio (vacío = oculto).
- `items`: orden del cronograma (sin horarios).

## Hosting en VPS (Oracle)

- `Dockerfile` + `nginx.conf`: nginx sirve `public/index.html` y `data.json` en `/api/data`.
- `docker-compose.yml`: contenedor `navidad-rf` en la red Docker del túnel Cloudflare `enfoco` (variable `TUNNEL_NETWORK`).
- Túnel `enfoco` (remoto): `navidad.pedidosrf.com` → `http://navidad-rf:80`.
- `.github/workflows/deploy.yml`: cada push a `main` entra por SSH, actualiza el repo en `~/navidadrf2026` y reconstruye.
  Secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, opcional `VPS_PORT`.

Para cambiar contenido: editar `data.json`, commit y push.
