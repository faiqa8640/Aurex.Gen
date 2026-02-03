import transporter from "./email.js";

const sendTestEmail = async () => {
  try {
    await transporter.sendMail({
      from: '"Aurex Gen" <aurex.gen@gmail.com>',
      to: "your-personal-email@gmail.com",
      subject: "Test Email – Aurex Gen",
      text: "If you received this email, Nodemailer is working perfectly 🎉",
    });

    console.log("✅ Test email sent successfully");
  } catch (error) {
    console.error("❌ Email failed:", error);
  }
};

sendTestEmail();
