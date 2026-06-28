import { useState } from "react";
import { sendWaitlistWelcome } from "../lib/email.js";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });

    // Auto-mail the user a welcome (EmailJS) and store the signup (backend).
    const emailed = await sendWaitlistWelcome(email);
    let stored = false;
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      stored = res.ok;
    } catch {
      stored = false;
    }

    if (emailed || stored) {
      setStatus({ state: "success", message: "You're on the list. Check your inbox — we've sent a little note to confirm." });
      setEmail("");
    } else {
      setStatus({ state: "error", message: "Something went wrong. Please try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div className="bg-sage-light border border-sage/30 text-sage-dark rounded-2xl px-5 py-4 font-medium animate-fade">
        🕊️ {status.message}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="email"
          required
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
          className="flex-1 rounded-full border border-ink/15 bg-white px-5 py-3 text-[0.98rem] outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
        />
        <button type="submit" disabled={status.state === "loading"} className="btn btn-primary whitespace-nowrap disabled:opacity-60">
          {status.state === "loading" ? "Joining…" : "Get early access"}
        </button>
      </div>
      {status.state === "error" && <p className="text-clay text-sm mt-2">{status.message}</p>}
    </form>
  );
}
