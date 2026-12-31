// Used only in isolated, loopback UI regression tests (no serverless runtime).
export function sessionFixture(req, res, next) {
  if (req.url !== "/api/access") return next();
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ until: Date.now() + 3600000 }));
}
export const fixture = {
  name: "test-session",
  configurePreviewServer(server) {
    server.middlewares.use(sessionFixture);
  },
};
