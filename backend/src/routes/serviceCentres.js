const express = require("express");
const router = express.Router();
const serviceCentres = require("../data/serviceCentres");

// GET /service-centres?city=&q=&category=&status=
router.get("/", (req, res) => {
  const { city, q, category, status } = req.query;
  let results = [...serviceCentres];

  if (city) {
    results = results.filter((c) => c.city.toLowerCase() === String(city).toLowerCase());
  }
  if (q) {
    const term = String(q).toLowerCase();
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.area.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term)
    );
  }
  if (category) {
    results = results.filter((c) => c.serviceCategories.includes(String(category)));
  }
  if (status) {
    results = results.filter((c) => c.status === status);
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results.map(({ reviews, ...summary }) => summary), // keep list payload light
  });
});

// GET /service-centres/:id
router.get("/:id", (req, res) => {
  const centre = serviceCentres.find((c) => c.id === req.params.id);
  if (!centre) {
    return res.status(404).json({ success: false, error: "Service centre not found" });
  }
  res.status(200).json({ success: true, data: centre });
});

module.exports = router;
