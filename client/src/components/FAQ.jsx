import { useState } from "react";

const faqs = [
  {
    q: "What exactly does Afterly do?",
    a: "When someone passes away, there are often more than a hundred administrative tasks to handle — closing accounts, notifying agencies, claiming benefits, cancelling services. Afterly builds a personalized checklist for your situation, prepares the letters and forms each institution needs, and guides you through every step so nothing is missed.",
  },
  {
    q: "Is this a replacement for a lawyer?",
    a: "No. Afterly handles the administrative legwork — notifications, account closures, cancellations, and organization. For legal matters like contesting a will or complex estate disputes, we'll help you understand when a solicitor is needed and can point you in the right direction.",
  },
  {
    q: "Do I have to do everything at once?",
    a: "Never. Afterly is designed for grief, not deadlines. You can do one step, close the app for a week, and pick up exactly where you left off. We only flag things that are genuinely time-sensitive, like benefit claims.",
  },
  {
    q: "Is my information private and secure?",
    a: "Yes. Your data is encrypted and used only to help you complete the steps you choose. We never sell personal information. You can export or delete your data at any time.",
  },
  {
    q: "Can my family help too?",
    a: "Absolutely. You can invite siblings, an executor, or other family members so everyone can see what's done and what's left — without repeating phone calls or duplicating effort.",
  },
  {
    q: "How much does it cost?",
    a: "There's a free Guide plan that gives you a personalized checklist and step-by-step guidance. Paid plans add pre-filled paperwork, family sharing, and concierge help for complex estates.",
  },
  {
    q: "When are you launching?",
    a: "We're onboarding early families now and refining the experience with their feedback. Join the waitlist for early access and to help shape Afterly.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-20 bg-sand/50 border-y border-ink/5">
      <div className="container-x max-w-3xl">
        <div className="text-center mb-12 reveal">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">Questions, answered gently</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className={`card overflow-hidden ${open === i ? "ring-1 ring-sage/30" : ""}`}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-600 text-ink"
              >
                <span>{f.q}</span>
                <span className="text-sage text-2xl leading-none flex-shrink-0">{open === i ? "–" : "+"}</span>
              </button>
              {open === i && <p className="px-5 pb-5 text-slate2 text-[0.95rem] leading-relaxed animate-fade">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
