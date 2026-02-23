const express = require("express");

const { patients, findPatientById, updateAllAges } = require("../data/patients");

const router = express.Router();

router.post("/", (req, res) => {
  const { patientID, name, NIC, age, address, previousHistory } = req.body;

  if (!patientID || !name || !NIC || age === undefined || !address) {
    return res.status(400).json({ error: "Missing required patient fields." });
  }

  if (findPatientById(patientID)) {
    return res.status(409).json({ error: "Patient already exists." });
  }

  const patient = {
    patientID,
    name,
    NIC,
    age: Number(age),
    address,
    previousHistory: previousHistory || "",
  };

  patients.push(patient);

  return res.status(201).json({ message: "Patient created.", patient });
});

router.post("/age/simulate", (_req, res) => {
  updateAllAges();
  return res.json({ message: "Patient ages updated.", patients });
});

router.put("/:id/address", (req, res) => {
  const { id } = req.params;
  const { address } = req.body;

  if (!address) {
    return res.status(400).json({ error: "Address is required." });
  }

  const patient = findPatientById(id);

  if (!patient) {
    return res.status(404).json({ error: "Patient not found." });
  }

  patient.address = address;

  return res.json({ message: "Patient address updated.", patient });
});

module.exports = router;
