import { Resend } from "resend";
import type { ContactFields } from "@/lib/contact";

export type DeliveryResult =
  { status: "sent" } | { status: "not_configured" } | { status: "failed" };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Sends a contact submission via Resend. Reads credentials solely on the server.
 */
export async function sendContactEmail(fields: ContactFields): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    return { status: "not_configured" };
  }

  try {
    const resend = new Resend(apiKey);
    const safeName = escapeHtml(fields.name);
    const safeEmail = escapeHtml(fields.email);
    const safeMessage = escapeHtml(fields.message).replaceAll("\n", "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: fields.email,
      subject: `Portfolio contact from ${fields.name}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p>${safeMessage}</p>`,
    });

    if (error) {
      console.error("[contact:mail] Resend rejected email delivery.");
      return { status: "failed" };
    }

    return { status: "sent" };
  } catch {
    console.error("[contact:mail] Email delivery threw an error.");
    return { status: "failed" };
  }
}
