import { useState } from "react";
import { sendContactAck } from "../lib/email.js";

// NOTE: founder name as provided.
const FOUNDER_NAME = "Rutuja Rajesh Khade";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });

    // Auto-mail the user an acknowledgement (EmailJS) and store the message (backend).
    const emailed = await sendContactAck(form);
    let stored = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      stored = res.ok;
    } catch {
      stored = false;
    }

    if (emailed || stored) {
      setStatus({ state: "success", message: "Thank you for reaching out. We've emailed you a confirmation and will reply within 24 hours." });
      setForm({ name: "", email: "", message: "" });
    } else {
      setStatus({ state: "error", message: "Something went wrong. Please try again." });
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* A note from the founder — warmer, less templated than stacked info blocks */}
          <div className="card p-8 sm:p-9 reveal flex flex-col bg-sage text-white">
            <span className="eyebrow text-sage-light">A note from our founder</span>
            <p className="mt-4 font-serif text-2xl leading-snug">
              "If you're here because you've lost someone, I'm so sorry. We built Afterly so you don't
              have to face the paperwork on your own. Reach out any time — a real person will read it."
            </p>
            <p className="mt-5 font-600">— {FOUNDER_NAME}</p>
            <p className="text-white/70 text-sm">Founder, Afterly</p>

            <div className="mt-auto pt-8 grid gap-3">
              <a href="mailto:founder@afterly.in" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-colors rounded-xl px-4 py-3">
                <span className="text-lg">✉️</span>
                <span>
                  <span className="block text-xs text-white/70">Founder &amp; partnerships</span>
                  <span className="font-medium">founder@afterly.in</span>
                </span>
              </a>
              <a href="mailto:customer.support@afterly.in" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-colors rounded-xl px-4 py-3">
                <span className="text-lg">💬</span>
                <span>
                  <span className="block text-xs text-white/70">Customer support · replies within 24h</span>
                  <span className="font-medium">customer.support@afterly.in</span>
                </span>
              </a>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="card p-8 sm:p-9 reveal space-y-4">
            <div>
              <span className="eyebrow">Get in touch</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-600">We're here, and we're listening</h2>
            </div>
            {status.state === "success" ? (
              <div className="bg-sage-light border border-sage/30 text-sage-dark rounded-2xl px-5 py-4 font-medium">
                🕊️ {status.message}
              </div>
            ) : (
              <>
                <label className="block text-sm font-600">
                  Name
                  <input required value={form.name} onChange={update("name")} placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 outline-none focus:border-sage focus:ring-2 focus:ring-sage/20" />
                </label>
                <label className="block text-sm font-600">
                  Email
                  <input type="email" required value={form.email} onChange={update("email")} placeholder="you@email.com"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 outline-none focus:border-sage focus:ring-2 focus:ring-sage/20" />
                </label>
                <label className="block text-sm font-600">
                  Message
                  <textarea required rows={4} value={form.message} onChange={update("message")} placeholder="How can we help?"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 resize-y" />
                </label>
                {status.state === "error" && <p className="text-clay text-sm">{status.message}</p>}
                <button type="submit" disabled={status.state === "loading"} className="btn btn-primary w-full disabled:opacity-60">
                  {status.state === "loading" ? "Sending…" : "Send message"}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
