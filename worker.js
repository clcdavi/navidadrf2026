// Cloudflare Worker "navidad-rf-2026" (navidad.pedidosrf.com)
// Sirve el HTML desde KV (clave "html") y los datos del evento desde KV (clave "data").
// Binding KV requerido: EVENT
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/api/data") {
      const d = await env.EVENT.get("data");
      return new Response(d || "{}", {headers: {"content-type":"application/json; charset=utf-8","cache-control":"no-store","access-control-allow-origin":"*"}});
    }
    if (u.pathname !== "/" && u.pathname !== "/index.html") return Response.redirect(u.origin + "/", 302);
    const h = await env.EVENT.get("html");
    return new Response(h || "Cargando...", {headers: {"content-type":"text/html; charset=utf-8","cache-control":"no-cache"}});
  }
};
