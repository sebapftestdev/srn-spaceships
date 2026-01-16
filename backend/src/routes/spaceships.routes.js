const express = require("express");
const spaceships = require("../data/spaceships.json");

const router = express.Router();

/**
 * GET /spaceships
 * Retorna el listado de 10 naves.
 */
router.get("/spaceships", (_req, res) => {
  res.json(spaceships);
});

module.exports = router;
