const express = require("express");

function healthRoutes() {
  const router = express.Router();

  router.get("/health", (req, res) => {
    res.json({ ok: true, ts: new Date().toISOString() });
  });

  router.get("/ready", (req, res) => {
    res.json({ ready: true });
  });

  return router;
}

module.exports = { healthRoutes };
