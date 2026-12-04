import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendAppointmentEmail(
  to: string,
  patientName: string,
  doctorName: string,
  specialty: string,
  date: string,
  time: string,
  status: string
) {
  let subject = "";
  let title = "";
  let message = "";

  if (status === "confirmed") {
    subject = "Your Appointment is Confirmed - MedCare";
    title = "Appointment Confirmed";
    message = `Good news ${patientName}, your appointment with ${doctorName} has been accepted.`;
  } else if (status === "cancelled") {
    subject = "Your Appointment was not Approved - MedCare";
    title = "Appointment Not Approved";
    message = `Hi ${patientName}, sorry your appointment with ${doctorName} was not approved. Please try another date or doctor.`;
  } else if (status === "completed") {
    subject = "Your Appointment is Completed - MedCare";
    title = "Appointment Completed";
    message = `Thank you ${patientName}, your appointment with ${doctorName} is now completed.`;
  } else {
    subject = "Appointment Update - MedCare";
    title = "Appointment Update";
    message = `Hi ${patientName}, your appointment with ${doctorName} has been updated.`;
  }

  try {
    await transporter.sendMail({
      from: `"MedCare" <${process.env.EMAIL_USER}>`,
      to: to,
      subject: subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
          <h2 style="color: #0f766e;">${title}</h2>
          <p style="font-size: 15px; color: #333;">${message}</p>
          <p><b>Doctor:</b> ${doctorName} - ${specialty}</p>
          <p><b>Date:</b> ${date} at ${time}</p>
          <p><b>Status:</b> ${status}</p>
          <br/>
          <a href="https://medcare-app-blush.vercel.app/" style="background: #2dd4bf; color: #000; padding: 12px 20px; text-decoration: none; border-radius: 8px; font-weight: bold;">View My Appointments</a>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">MedCare - Book. Meet. Heal.</p>
        </div>
      `,
    });
    console.log("Email sent to", to);
  } catch (e) {
    console.log("Email failed", e);
  }
}