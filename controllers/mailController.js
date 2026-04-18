const nodemailer = require("nodemailer");
const User = require("../models/User");

exports.sendBulkMail = async (req, res) => {
  try {
    const users = await User.find();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    for (let user of users) {
      console.log("Sending mail to:", user.email);

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Employee Details",
        text: `Hello ${user.name},\nYour Employee ID is ${user.employeeId}`
      });
    }

    res.json({ message: "All mails sent successfully" });

  } catch (error) {
    res.status(500).json({ message:"unable to send mails"});
  }
};