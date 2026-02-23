const appointments = [];

const findAppointmentById = (appointmentId) =>
  appointments.find((appointment) => appointment.appointmentID === appointmentId);

const isDoctorAvailable = ({ doctorName, date, time }) =>
  !appointments.some(
    (appointment) =>
      appointment.doctorName === doctorName &&
      appointment.date === date &&
      appointment.time === time
  );

module.exports = {
  appointments,
  findAppointmentById,
  isDoctorAvailable,
};
