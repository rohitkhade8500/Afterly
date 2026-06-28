const plans = [
  {
    name: "Guide",
    price: "Free",
    period: "always",
    blurb: "For families who want a clear path to follow themselves.",
    features: ["Personalized checklist", "Step-by-step guidance", "Document vault (basic)", "Email reminders"],
    cta: "Start free",
    href: "#waitlist",
    featured: false,
  },
  {
    name: "Plus",
    price: "$19",
    period: "/ month",
    blurb: "For those who want the paperwork prepared for them.",
    features: ["Everything in Guide", "Pre-filled letters & forms", "Share with family & executor", "Priority reminders & deadlines", "Email support"],
    cta: "Get early access",
    href: "#waitlist",
    featured: true,
  },
  {
    name: "Concierge",
    price: "Custom",
    period: "one-time",
    blurb: "For complex estates that need a human in your corner.",
    features: ["Everything in Plus", "A dedicated specialist", "Calls handled on your behalf", "Estate & probate coordination"],
    cta: "Talk to us",
    href: "#contact",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="eyebrow">Pricing</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">Gentle on you, and on your budget</h2>
          <p className="mt-3 text-slate2 text-lg">Start free. Upgrade only if you'd like us to carry more of the weight.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`card p-7 flex flex-col reveal relative ${p.featured ? "ring-2 ring-sage shadow-soft" : ""}`}
            >
              {p.featured && (
                <span className="absolute -top-3 right-6 bg-sage text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most chosen
                </span>
              )}
              <h3 className="text-xl font-600">{p.name}</h3>
              <div className="mt-2 mb-1 flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-700">{p.price}</span>
                <span className="text-slate2 text-sm">{p.period}</span>
              </div>
              <p className="text-slate2 text-sm min-h-[2.8rem]">{p.blurb}</p>
              <ul className="mt-4 mb-6 space-y-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate2">
                    <span className="text-sage font-bold mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href={p.href} className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} w-full`}>{p.cta}</a>
            </article>
          ))}
        </div>
        <p className="text-center text-xs text-slate2/70 mt-6">Pricing is indicative for launch and may change.</p>
      </div>
    </section>
  );
}
