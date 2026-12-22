import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

let transporter: Transporter | null = null;

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: { user: string; pass: string };
}

/**
 * Reads the SMTP configuration from the environment.
 *
 * Works with any provider (Gmail with an app password, Brevo, Resend SMTP,
 * Mailtrap, a self-hosted server...). Returns null when incomplete, so callers
 * can answer with a clear configuration error instead of crashing.
 */
function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT ?? 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  return { host, port, secure, auth: { user, pass } };
}

export function isMailConfigured(): boolean {
  return getSmtpConfig() !== null;
}

export function getTransporter(): Transporter {
  const config = getSmtpConfig();

  if (!config) {
    throw new Error("SMTP_HOST / SMTP_USER / SMTP_PASS are not set.");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport(config);
  }

  return transporter;
}

/** Sender address: SMTP_FROM when set, otherwise the SMTP user. */
export function getFromEmail(): string {
  return process.env.SMTP_FROM ?? process.env.SMTP_USER ?? "";
}
