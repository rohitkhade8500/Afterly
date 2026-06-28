import { useMemo, useState } from "react";

// Each question maps to a set of tasks it adds to the personalized checklist.
const QUESTIONS = [
  { id: "will", label: "Did they leave a will?" },
  { id: "property", label: "Did they own a home or property?" },
  { id: "bank", label: "Did they have bank accounts?" },
  { id: "benefits", label: "Were they receiving a pension or benefits?" },
  { id: "subs", label: "Did they have subscriptions or memberships?" },
  { id: "pets", label: "Did they have pets?" },
  { id: "vehicle", label: "Did they own a vehicle?" },
  { id: "digital", label: "Did they have social media or online accounts?" },
];

const BASE_TASKS = [
  { t: "Obtain the medical certificate of cause of death", tag: "First steps" },
  { t: "Register the death with the local authority", tag: "First steps" },
  { t: "Order several certified copies of the death certificate", tag: "First steps" },
];

const MAP = {
  will: [{ t: "Locate the will and identify the executor", tag: "Legal" }, { t: "Begin probate / estate process if required", tag: "Legal" }],
  property: [{ t: "Notify the mortgage lender or landlord", tag: "Property" }, { t: "Update home insurance and secure the property", tag: "Property" }],
  bank: [{ t: "Notify banks and freeze or transfer accounts", tag: "Finance" }, { t: "Cancel debit/credit cards and standing orders", tag: "Finance" }],
  benefits: [{ t: "Notify the pension provider / Social Security", tag: "Benefits" }, { t: "Check eligibility for bereavement benefits", tag: "Benefits" }],
  subs: [{ t: "Cancel subscriptions and recurring memberships", tag: "Admin" }, { t: "Redirect or stop regular deliveries", tag: "Admin" }],
  pets: [{ t: "Arrange care for any pets", tag: "Personal" }],
  vehicle: [{ t: "Transfer or cancel vehicle registration and insurance", tag: "Property" }],
  digital: [{ t: "Memorialize or close social media accounts", tag: "Digital" }, { t: "Close or transfer email and cloud accounts", tag: "Digital" }],
};

const TAG_COLORS = {
  "First steps": "bg-clay/15 text-clay",
  Legal: "bg-sage/15 text-sage-dark",
  Property: "bg-gold/20 text-gold",
  Finance: "bg-sage/15 text-sage-dark",
  Benefits: "bg-clay/15 text-clay",
  Admin: "bg-slate2/15 text-slate2",
  Personal: "bg-gold/20 text-gold",
  Digital: "bg-sage/15 text-sage-dark",
};

export default function ChecklistDemo() {
  const [answers, setAnswers] = useState({});
  const toggle = (id) => setAnswers((a) => ({ ...a, [id]: !a[id] }));

  const tasks = useMemo(() => {
    const list = [...BASE_TASKS];
    for (const q of QUESTIONS) if (answers[q.id]) list.push(...MAP[q.id]);
    return list;
  }, [answers]);

  // Group tasks under category headers for a richer, more realistic plan view.
  const grouped = useMemo(() => {
    const order = ["First steps", "Legal", "Finance", "Benefits", "Property", "Admin", "Digital", "Personal"];
    const map = {};
    for (const t of tasks) (map[t.tag] ||= []).push(t.t);
    return order.filter((k) => map[k]).map((k) => ({ tag: k, items: map[k] }));
  }, [tasks]);

  return (
    <section id="checklist" className="py-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="eyebrow">Try it</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">See your personalized checklist</h2>
          <p className="mt-3 text-slate2 text-lg">
            Tap the cards that apply. This is a gentle preview — the real Afterly goes much deeper and
            prepares the paperwork for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-7 items-start">
          {/* Questions */}
          <div className="reveal">
            <p className="font-serif text-lg font-600 mb-4">A few questions</p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {QUESTIONS.map((q) => (
                <button
                  key={q.id}
                  onClick={() => toggle(q.id)}
                  aria-pressed={!!answers[q.id]}
                  className={`text-left rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                    answers[q.id]
                      ? "border-sage bg-sage-light text-sage-dark shadow-card"
                      : "border-ink/10 bg-white text-ink hover:border-sage/40"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={`w-4 h-4 rounded grid place-items-center text-[10px] font-bold ${
                        answers[q.id] ? "bg-sage text-white" : "border border-ink/25 text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    {q.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Generated checklist, grouped by category */}
          <div className="card p-6 sm:p-7 reveal">
            <div className="flex items-center justify-between mb-4">
              <p className="font-serif text-lg font-600">Your checklist</p>
              <span className="text-xs font-bold text-sage bg-sage-light px-3 py-1 rounded-full">
                {tasks.length} steps · {grouped.length} {grouped.length === 1 ? "area" : "areas"}
              </span>
            </div>

            <div className="space-y-4 max-h-[24rem] overflow-y-auto pr-1">
              {grouped.map((group) => (
                <div key={group.tag} className="animate-fade">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TAG_COLORS[group.tag]}`}>
                      {group.tag}
                    </span>
                    <span className="h-px flex-1 bg-ink/5" />
                  </div>
                  <ul className="space-y-2">
                    {group.items.map((item, i) => (
                      <li key={`${item}-${i}`} className="flex items-start gap-3">
                        <span className="mt-0.5 w-5 h-5 rounded-md border border-ink/20 flex-shrink-0" />
                        <span className="flex-1 text-sm text-ink">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-sand/70 px-4 py-3 text-sm text-slate2">
              This is <strong className="text-ink">{tasks.length}</strong> of the{" "}
              <strong className="text-ink">100+ steps</strong> a family can face. Afterly builds your
              full plan and prepares the paperwork for each one.
            </div>
            <a href="#waitlist" className="mt-4 w-full btn btn-primary">Get my full plan →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
