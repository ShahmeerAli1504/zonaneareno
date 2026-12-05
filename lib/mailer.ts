import nodemailer, { type Transporter } from "nodemailer";

/**
 * Gmail SMTP transport.
 *   GMAIL_USER          the Gmail / Google Workspace address that sends the mail
 *   GMAIL_APP_PASSWORD  a 16-character Google "App password" for that account
 *                       (Google Account → Security → 2-Step Verification → App passwords)
 */
let transporter: Transporter | null = null;

export function getMailer(): Transporter | null {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) return null;
  transporter ||= nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass }
  });
  return transporter;
}
