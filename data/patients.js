const patients = [];

const findPatientById = (patientId) =>
  patients.find((patient) => patient.patientID === patientId);

const updateAllAges = () => {
  for (const patient of patients) {
    patient.age += 1;
  }
};

module.exports = {
  patients,
  findPatientById,
  updateAllAges,
};
