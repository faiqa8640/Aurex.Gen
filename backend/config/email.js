
import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";




const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
console.log("EMAIL:", process.env.EMAIL_USER);
console.log("PASS EXISTS:", !!process.env.EMAIL_PASS);

export default transporter;
