// Conversion tracking for Meta Pixel + Google Analytics.
// Call trackContact whenever a visitor takes a contact action
// (WhatsApp click, phone call, form submit) so Meta can optimize
// ad delivery toward people who convert.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export type ContactMethod = "whatsapp" | "phone" | "email" | "form";

export const trackContact = (method: ContactMethod, source: string) => {
  try {
    // One standard event per action. `Lead` is the campaign optimization
    // target; firing `Contact` alongside it would count every conversion
    // twice and halve the reported cost-per-lead.
    window.fbq?.("track", "Lead", { method, source });
    window.gtag?.("event", "contact_click", {
      event_category: "conversion",
      event_label: `${method}:${source}`,
    });
  } catch {
    // tracking must never break the user action
  }
};
