import type { ContactFields } from "@/lib/contact";
import type { DeliveryResult } from "@/lib/mail";

const TELEGRAM_TIMEOUT_MS = 8_000;

/**
 * Forwards a contact submission via the Telegram Bot API using plain text
 * to avoid formatting-injection issues. Never logs the bot token.
 */
export async function sendTelegramMessage(
  fields: ContactFields,
): Promise<DeliveryResult> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return { status: "not_configured" };
  }

  const text = [
    "New portfolio contact message",
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    "",
    fields.message,
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
      },
    );

    if (!response.ok) {
      console.error(
        `[contact:telegram] Bot API responded with HTTP ${response.status}.`,
      );
      return { status: "failed" };
    }

    const body = (await response.json()) as { ok?: unknown };
    if (body.ok !== true) {
      console.error("[contact:telegram] Bot API returned ok=false.");
      return { status: "failed" };
    }

    return { status: "sent" };
  } catch {
    console.error("[contact:telegram] Telegram delivery failed.");
    return { status: "failed" };
  }
}
