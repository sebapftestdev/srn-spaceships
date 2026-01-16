const express = require("express");
const cors = require("cors");

const spaceshipsRouter = require("./routes/spaceships.routes");

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/", spaceshipsRouter);

  // 404
  app.use((_req, res) => res.status(404).json({ error: "Not Found" }));

  return app;
}

module.exports = { createApp };
