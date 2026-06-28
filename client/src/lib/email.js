import emailjs from "@emailjs/browser";

// Config is read from Vite env vars (see client/.env.example).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const WAITLIST_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_WAITLIST_TEMPLATE_ID;
const CONTACT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;

export function waitlistEmailReady() {
  return Boolean(SERVICE_ID && PUBLIC_KEY && WAITLIST_TEMPLATE_ID);
}
export function contactEmailReady() {
  return Boolean(SERVICE_ID && PUBLIC_KEY && CONTACT_TEMPLATE_ID);
}

// Sends the gentle welcome email to the person who just joined the waitlist.
export async function sendWaitlistWelcome(email) {
  if (!waitlistEmailReady()) return false;
  try {
    await emailjs.send(
      SERVICE_ID,
      WAITLIST_TEMPLATE_ID,
      {
        email,
        to_email: email,
        to_name: email.split("@")[0],
        from_name: "Afterly",
      },
      { publicKey: PUBLIC_KEY }
    );
    return true;
  } catch (err) {
    console.warn("Waitlist email failed:", err?.text || err?.message || err);
    return false;
  }
}

// Sends a warm acknowledgement back to the person who used the contact form.
export async function sendContactAck({ name, email, message }) {
  if (!contactEmailReady()) return false;
  try {
    await emailjs.send(
      SERVICE_ID,
      CONTACT_TEMPLATE_ID,
      {
        to_email: email,
        to_name: name,
        from_name: name,
        from_email: email,
        reply_to: email,
        message,
      },
      { publicKey: PUBLIC_KEY }
    );
    return true;
  } catch (err) {
    console.warn("Contact email failed:", err?.text || err?.message || err);
    return false;
  }
}
