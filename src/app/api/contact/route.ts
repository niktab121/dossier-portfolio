import { NextResponse } from "next/server";
import { getTransporter, getFromEmail, isMailConfigured } from "@/lib/mailer";
import { renderShell } from "@/lib/emails";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { sanitizeHeaderValue, validateContactPayload } from "@/lib/contact";
import { siteConfig } from "@/config";

const HOUR_MS = 60 * 60 * 1000;

// Two complementary limits: per sender (anti-flood) and per recipient (the
// auto-reply goes to an address provided by the client, so it must not be
// usable to mail-bomb a third party).
const MAX_PER_IP_PER_HOUR = 5;
const MAX_PER_RECIPIENT_PER_HOUR = 2;

export async function POST(request: Request) {
  if (!siteConfig.features.contact) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const validation = validateContactPayload(payload);

  // Honeypot: hidden field only bots fill. Answer 200 so they learn nothing.
  if (validation.status === "honeypot") {
    return NextResponse.json({ ok: true });
  }

  if (validation.status === "malformed") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (validation.status === "missing") {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (validation.status === "invalid") {
    return NextResponse.json({ error: "Invalid fields." }, { status: 400 });
  }

  const { name: cleanName, email: cleanEmail, message: cleanMessage } =
    validation.values;

  const ipLimit = await rateLimit(
    `ip:${getClientIp(request)}`,
    MAX_PER_IP_PER_HOUR,
    HOUR_MS
  );
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Try again later." },
      { status: 429, headers: { "Retry-After": String(ipLimit.retryAfterSeconds) } }
    );
  }

  const recipientLimit = await rateLimit(
    `to:${cleanEmail}`,
    MAX_PER_RECIPIENT_PER_HOUR,
    HOUR_MS
  );
  if (!recipientLimit.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(recipientLimit.retryAfterSeconds) },
      }
    );
  }

  const toEmail = siteConfig.contact.toEmail ?? process.env.CONTACT_TO_EMAIL;

  if (!toEmail || !isMailConfigured()) {
    console.error(
      "Contact form misconfigured: set SMTP_HOST/SMTP_USER/SMTP_PASS and CONTACT_TO_EMAIL (or contact.toEmail)."
    );
    return NextResponse.json(
      { error: "Server configuration error." },
      { status: 500 }
    );
  }

  const fromEmail = getFromEmail();
  const transporter = getTransporter();

  try {
    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: cleanEmail,
      subject: `[Contact] New message from ${sanitizeHeaderValue(cleanName)}`,
      text: `Name / Alias: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
      html: renderShell(siteConfig.name, cleanEmail, [
        { type: "title", content: "New message from your portfolio" },
        { type: "text", content: `Name / Alias: ${cleanName}` },
        { type: "text", content: `Email:        ${cleanEmail}` },
        { type: "divider", content: "" },
        { type: "text", content: cleanMessage },
      ]),
    });

    try {
      await transporter.sendMail({
        from: fromEmail,
        to: cleanEmail,
        replyTo: toEmail,
        subject: `Message received: ${siteConfig.name}`,
        text: `Hello ${cleanName},\n\nI received your message and will answer as soon as possible.\n\nBest regards,\n${siteConfig.author.name}`,
        html: renderShell(siteConfig.name, "Message received", [
          { type: "title", content: "Your message was received" },
          { type: "text", content: `Hello ${cleanName},` },
          { type: "divider", content: "" },
          {
            type: "text",
            content:
              "I received your message and will answer as soon as possible.",
          },
          { type: "divider", content: "" },
          { type: "text", content: "Best regards," },
          { type: "text", content: siteConfig.author.name },
        ]),
      });
    } catch (autoReplyErr) {
      console.error("Auto-reply failed:", autoReplyErr);
    }
  } catch (err) {
    console.error("E-mail send failed:", err);
    return NextResponse.json(
      { error: "Failed to send the message." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
