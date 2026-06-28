# Afterly — EmailJS setup

Afterly's waitlist and contact forms send real emails from the browser using [EmailJS](https://www.emailjs.com) — no backend mail server required.

## What gets sent
- **Waitlist welcome** (`waitlist-welcome.html`) → emailed to the person who just joined the waitlist.
- **Contact acknowledgement** (`contact-message.html`) → emailed to the person who used the contact form, echoing their message back to them.

The Express backend still stores signups/messages (best-effort), so EmailJS handles the user-facing email while your data stays captured.

## One-time setup (about 5 minutes)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. **Add an email service** (e.g., connect Gmail or your afterly.in mailbox). Note the **Service ID**.
3. **Create two templates** and paste in the HTML from this folder:
   - Waitlist template → paste `waitlist-welcome.html`.
     - In the template's settings, set **To Email** to `{{to_email}}`.
     - Suggested subject: `You're on the Afterly waitlist 🤍`
   - Contact template → paste `contact-message.html`.
     - Set **To Email** to `{{to_email}}` and **Reply To** to `founder@afterly.in`.
     - Suggested subject: `We've received your message · Afterly`
   - Note each **Template ID**.
4. Copy your **Public Key** from EmailJS (Account → General).
5. In `client/`, copy `.env.example` to `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_PUBLIC_KEY=...
   VITE_EMAILJS_WAITLIST_TEMPLATE_ID=...
   VITE_EMAILJS_CONTACT_TEMPLATE_ID=...
   ```
6. Restart the dev server (`npm run dev`). Done — submissions now auto-email the user.

## Template variables used
| Variable | Used in | Meaning |
| --- | --- | --- |
| `{{to_email}}` | both | recipient (the user) |
| `{{to_name}}` | both | the user's name (or email prefix) |
| `{{message}}` | contact | the message the user typed |
| `{{from_name}}` / `{{from_email}}` / `{{reply_to}}` | contact | sender details for replies |

## Notes
- If the EmailJS env vars are not set, the forms gracefully fall back to the backend API, so the site still works in development without keys.
- The EmailJS public key is designed to be exposed in the browser; it is not a secret.
- To also notify your team of new contact messages, add a second EmailJS template (To Email = `founder@afterly.in`) or use EmailJS Auto-Reply.
