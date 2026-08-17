const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const serviceCentresRouter = require("./routes/serviceCentres");
const servicesRouter = require("./routes/services");
const bookingsRouter = require("./routes/bookings");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "EV Mitra API is running." });
});
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

app.use("/service-centres", serviceCentresRouter);
app.use("/services", servicesRouter);
app.use("/bookings", bookingsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// Central error handler - never leak stack traces to clients
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    error: "Something went wrong. Please try again.",
  });
});

app.listen(PORT, () => {
  console.log(`EV Mitra API listening on http://localhost:${PORT}`);
});
