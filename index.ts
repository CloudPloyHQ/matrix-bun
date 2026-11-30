const port = Number(process.env.PORT ?? 3000);
Bun.serve({
  port,
  hostname: "0.0.0.0",
  fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/health") return new Response("ok");
    return new Response("<h1>cloudploy-matrix-bun</h1>", { headers: { "content-type": "text/html" } });
  },
});
console.log(`listening on ${port}`);
