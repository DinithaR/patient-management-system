const express = require("express");

const {
  appointments,
  findAppointmentById,
  isDoctorAvailable,
} = require("../data/appointments");
const { findPatientById } = require("../data/patients");

const router = express.Router();

router.post("/", (req, res) => {
  const { appointmentID, patientID, date, time, doctorName } = req.body;

  if (!appointmentID || !patientID || !date || !time || !doctorName) {
    return res.status(400).json({ error: "Missing required appointment fields." });
  }

  if (findAppointmentById(appointmentID)) {
    return res.status(409).json({ error: "Appointment already exists." });
  }

  if (!findPatientById(patientID)) {
    return res.status(404).json({ error: "Patient not found." });
  }

  if (!isDoctorAvailable({ doctorName, date, time })) {
    return res.status(409).json({ error: "Doctor is not available." });
  }

  const appointment = {
    appointmentID,
    patientID,
    date,
    time,
    doctorName,
  };

  appointments.push(appointment);

  return res
    .status(201)
    .json({ message: "Appointment booked.", appointment });
});

router.get("/availability", (req, res) => {
  const { doctorName, date, time } = req.query;

  if (!doctorName || !date || !time) {
    return res.status(400).json({ error: "doctorName, date, time required." });
  }

  const available = isDoctorAvailable({
    doctorName,
    date,
    time,
  });

  return res.json({ available });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const appointmentIndex = appointments.findIndex(
    (appointment) => appointment.appointmentID === id
  );

  if (appointmentIndex === -1) {
    return res.status(404).json({ error: "Appointment not found." });
  }

  const [appointment] = appointments.splice(appointmentIndex, 1);

  return res.json({ message: "Appointment canceled.", appointment });
});

module.exports = router;
