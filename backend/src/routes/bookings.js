const express = require("express");
const router = express.Router();
const { nanoid } = require("nanoid");
const bookings = require("../data/bookings");
const serviceCentres = require("../data/serviceCentres");

const PHONE_RE = /^[6-9]\d{9}$/; // Indian mobile format, adjust for other locales
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateBookingPayload(body) {
  const errors = {};
  const {
    customerName,
    phone,
    email,
    vehicleModel,
    serviceCentreId,
    serviceId,
    preferredDate,
    preferredTime,
  } = body;

  if (!customerName || String(customerName).trim().length < 2) {
    errors.customerName = "Enter a valid full name.";
  }
  if (!phone || !PHONE_RE.test(String(phone).trim())) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (email && !EMAIL_RE.test(String(email).trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!vehicleModel || String(vehicleModel).trim().length < 2) {
    errors.vehicleModel = "Enter your vehicle model.";
  }
  if (!serviceCentreId) {
    errors.serviceCentreId = "Select a service centre.";
  } else if (!serviceCentres.find((c) => c.id === serviceCentreId)) {
    errors.serviceCentreId = "Selected service centre does not exist.";
  }
  if (!serviceId) {
    errors.serviceId = "Select a service.";
  }
  if (!preferredDate) {
    errors.preferredDate = "Select a preferred date.";
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(preferredDate);
    if (Number.isNaN(chosen.getTime()) || chosen < today) {
      errors.preferredDate = "Preferred date must be today or later.";
    }
  }
  if (!preferredTime) {
    errors.preferredTime = "Select a preferred time slot.";
  }

  return errors;
}

// GET /bookings - list all (admin/demo use)
router.get("/", (req, res) => {
  res.status(200).json({ success: true, count: bookings.length, data: bookings });
});

// POST /bookings
router.post("/", (req, res) => {
  const errors = validateBookingPayload(req.body || {});
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const centre = serviceCentres.find((c) => c.id === req.body.serviceCentreId);
  const service = centre.services.find((s) => s.id === req.body.serviceId);
  if (!service) {
    return res.status(400).json({
      success: false,
      errors: { serviceId: "Selected service is not offered at this centre." },
    });
  }

  const booking = {
    id: `bk_${nanoid(8)}`,
    status: "pending_confirmation",
    createdAt: new Date().toISOString(),
    customerName: req.body.customerName.trim(),
    phone: req.body.phone.trim(),
    email: req.body.email ? req.body.email.trim() : null,
    vehicleModel: req.body.vehicleModel.trim(),
    serviceCentreId: centre.id,
    serviceCentreName: centre.name,
    serviceId: service.id,
    serviceName: service.name,
    preferredDate: req.body.preferredDate,
    preferredTime: req.body.preferredTime,
    notes: req.body.notes ? String(req.body.notes).trim().slice(0, 500) : null,
  };

  bookings.push(booking);
  res.status(201).json({ success: true, data: booking });
});

// GET /bookings/:id
router.get("/:id", (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, error: "Booking not found" });
  }
  res.status(200).json({ success: true, data: booking });
});

module.exports = router;
