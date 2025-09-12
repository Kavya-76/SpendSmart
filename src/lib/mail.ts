import nodemailer from "nodemailer";
const domain = process.env.NEXT_PUBLIC_APP_URL;
const send_email = process.env.NEXT_SEND_EMAIL;
const email_pass = process.env.NEXT_EMAIL_PASS;

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetLink = `${domain}/auth/new-password?token=${token}`;
  const resetPassHtml = `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f9f9f9;
        color: #333;
        padding: 20px;
      }
      .container {
        max-width: 600px;
        margin: auto;
        background-color: #ffffff;
        border-radius: 8px;
        padding: 30px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      }
      .button {
        display: inline-block;
        padding: 12px 20px;
        background-color: #0077cc;
        color: #fff;
        text-decoration: none;
        border-radius: 5px;
        margin-top: 20px;
      }
      .footer {
        font-size: 12px;
        color: #777;
        margin-top: 30px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Password Reset Request</h2>
      <p>Hi there,</p>
      <p>We received a request to reset your password for your <strong>SpendSmart</strong> account. If you didn’t make this request, you can safely ignore this email.</p>
      <p>Otherwise, click the button below to reset your password:</p>
      <a href="${resetLink}" class="button">Reset Password</a>
      <p>If the button doesn’t work, copy and paste this link into your browser:</p>
      <p><a href="${resetLink}">${resetLink}</a></p>
      <div class="footer">
        Sent by Kavya Bansal on behalf of SpendSmart<br>
        © SpendSmart 2025
      </div>
    </div>
  </body>
</html>`;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: send_email,
        pass: email_pass, // Use an App Password for Gmail
      },
    });

    const mailOptions = {
      from: `"SpendSmart" ${send_email}`,
      to: email,
      subject: "Reset your password",
      html: resetPassHtml,
      // text: `<p>Click <a href="${resetLink}">here</a> to reset password.</p>`
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return { success: true, response: info.response };
  } catch (error: unknown) {
    const err = error as Error
    console.error("Error sending email:", error);
    return { success: false, error: err.message };
  }
};

export const sendVerificationEmail = async (email: string, token: string) => {
  const confirmLink = `${domain}/auth/verify-email?token=${token}`;
  const verifyEmailHtml = `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f9f9f9;
        color: #333;
        padding: 20px;
      }
      .container {
        max-width: 600px;
        margin: auto;
        background-color: #ffffff;
        border-radius: 8px;
        padding: 30px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      }
      .button {
        display: inline-block;
        padding: 12px 20px;
        background-color: #28a745;
        color: #fff;
        text-decoration: none;
        border-radius: 5px;
        margin-top: 20px;
      }
      .footer {
        font-size: 12px;
        color: #777;
        margin-top: 30px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Confirm Your Email Address</h2>
      <p>Hi there,</p>
      <p>Thanks for signing up with <strong>SpendSmart</strong>! To complete your registration, please verify your email address by clicking the button below:</p>
      <a href="${confirmLink}" class="button">Verify Email</a>
      <p>If the button doesn’t work, copy and paste this link into your browser:</p>
      <p><a href="${confirmLink}">${confirmLink}</a></p>
      <div class="footer">
        Sent by Kavya Bansal on behalf of SpendSmart<br>
        © SpendSmart 2025
      </div>
    </div>
  </body>
</html>`;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: send_email,
        pass: email_pass, // Use an App Password for Gmail
      },
    });

    const mailOptions = {
      from: `"SpendSmart" ${send_email}`,
      to: email,
      subject: "Confirm your email",
      html: verifyEmailHtml,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return { success: true, response: info.response };
  } catch (error: unknown) {
    const err = error as Error
    console.error("Error sending email:", err);
    return { success: false, error: err.message };
  }
};
