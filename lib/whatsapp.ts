import type { ShareableApplication } from "@/lib/application";
import { displayNote } from "@/lib/application";

/**
 * Destination for a later WhatsApp handoff.
 * Set NEXT_PUBLIC_WHATSAPP_PHONE to digits with the country code, without a plus sign.
 * When it is empty, the app stays fully local and no message is sent.
 */
export function getWhatsAppPhone(): string {
  return (process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "").replace(/[^\d]/g, "");
}

/** Builds the text that a future send action can drop into WhatsApp. */
export function buildInvitationMessage(answers: ShareableApplication): string {
  return [
    "Official Date Application 💌",
    "",
    `Status: ${answers.relationshipStatus}`,
    `Interest: ${answers.interest}`,
    `Date idea: ${answers.dateType}`,
    `Excitement: ${answers.excitement}/10`,
    `Preferred date: ${answers.preferredDate}`,
    `Special requests: ${displayNote(answers.specialRequests)}`,
    "",
    "Invitation accepted.",
  ].join("\n");
}

/**
 * Returns a wa.me link when a phone number is configured.
 * Wire this to a button, or open it after acceptance, without adding a backend.
 */
export function buildWhatsAppUrl(answers: ShareableApplication): string | null {
  const phone = getWhatsAppPhone();
  if (!phone) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(buildInvitationMessage(answers))}`;
}
