const express = require("express");

const patientRoutes = require("./routes/patients");
const appointmentRoutes = require("./routes/appointments");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Patient Management System API" });
});

app.use("/patients", patientRoutes);
app.use("/appointments", appointmentRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.use((err, _req, res, _next) => {
  res.status(500).json({ error: "Internal server error.", details: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
