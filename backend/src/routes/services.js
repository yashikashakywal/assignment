const express = require("express");
const router = express.Router();
const serviceCentres = require("../data/serviceCentres");

// GET /services - unique service catalog, derived from centres
router.get("/", (req, res) => {
  const map = new Map();
  serviceCentres.forEach((centre) => {
    centre.services.forEach((svc) => {
      if (!map.has(svc.id)) {
        map.set(svc.id, { id: svc.id, name: svc.name, durationMins: svc.durationMins });
      }
    });
  });
  res.status(200).json({ success: true, count: map.size, data: Array.from(map.values()) });
});

module.exports = router;
