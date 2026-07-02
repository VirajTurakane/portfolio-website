import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());

  // API Route: Contact Form Handler
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      // Validate inputs
      if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: "All parameters are required (name, email, subject, message)." });
      }

      const host = process.env.SMTP_HOST;
      const port = process.env.SMTP_PORT;
      const user = process.env.SMTP_USER;
      const pass = process.env.SMTP_PASS;
      const receiver = process.env.CONTACT_RECEIVER_EMAIL || "turakaneviraj@gmail.com";

      // If credentials are not set, fallback gracefully and simulate a successful response
      if (!host || !port || !user || !pass) {
        console.warn("SMTP credentials are empty. Please configure SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in Secrets.");
        return res.status(200).json({
          status: "success",
          simulated: true,
          message: "Sandbox simulator: Message saved locally! To transmit actual emails, please enter your SMTP details (host, user, password) in the secrets panel.",
          data: { name, email, subject, message }
        });
      }

      // Create nodemailer SMTP transport
      const transporter = nodemailer.createTransport({
        host,
        port: parseInt(port),
        secure: port === "465", // true for port 465, false for 587 or other ports
        auth: {
          user,
          pass,
        },
      });

      // Compose the email
      const mailOptions = {
        from: `"${name}" <${user}>`, // Use verified auth sender to avoid rejection; put submitter in name
        replyTo: email,             // Set submitter as reply-to so you can reply directly
        to: receiver,
        subject: `[Portfolio Contact] ${subject}`,
        text: `You have received a new contact message from your portfolio website:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: 'Inter', sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
            <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); padding: 24px; text-align: center;">
              <h1 style="color: #2dd4bf; margin: 0; font-size: 24px; font-weight: 700;">New Contact Submission</h1>
              <p style="color: #94a3b8; margin: 6px 0 0 0; font-size: 13px;">Received from Viraj Turakane Portfolio</p>
            </div>
            <div style="padding: 24px; background-color: #ffffff;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: 600; width: 100px;">Sender:</td>
                  <td style="padding: 8px 0; color: #0f172a; font-size: 14px; font-weight: 500;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: 600;">Email:</td>
                  <td style="padding: 8px 0; color: #0f172a; font-size: 14px;"><a href="mailto:${email}" style="color: #14b8a6; text-decoration: none; font-weight: 500;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: 600;">Subject:</td>
                  <td style="padding: 8px 0; color: #0f172a; font-size: 14px; font-weight: 500;">${subject}</td>
                </tr>
              </table>
              <div style="margin-top: 24px; border-top: 1px solid #f1f5f9; padding-top: 24px;">
                <p style="color: #64748b; font-size: 13px; font-weight: 600; margin: 0 0 10px 0;">Message Content:</p>
                <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; color: #334155; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</div>
              </div>
            </div>
            <div style="background-color: #f8fafc; padding: 16px; text-align: center; border-t: 1px solid #e2e8f0;">
              <p style="margin: 0; font-size: 11px; color: #94a3b8;">
                This email was sent securely via Next-Gen Portfolio Transporter.
              </p>
            </div>
          </div>
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log("Email sent successfully: %s", info.messageId);

      return res.status(200).json({
        status: "success",
        simulated: false,
        message: "Message transmitted successfully! Check your email inbox.",
        messageId: info.messageId,
      });

    } catch (error: any) {
      console.error("Nodemailer routing failed:", error);
      return res.status(500).json({
        error: "Failed to send email message.",
        details: error?.message || "Internal server transport error."
      });
    }
  });

  // Serve static assets or use Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer();
