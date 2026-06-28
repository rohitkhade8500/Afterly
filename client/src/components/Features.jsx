const features = [
  {
    icon: "📋",
    title: "Personalized checklist",
    text: "Answer a few gentle questions and get a step-by-step plan tailored to your loved one's accounts, assets, and situation.",
  },
  {
    icon: "✉️",
    title: "Ready-to-send letters",
    text: "We pre-fill the notification letters and forms each bank, agency, and provider needs — you just review and send.",
  },
  {
    icon: "🔔",
    title: "Smart reminders",
    text: "Time-sensitive steps (benefits, deadlines, probate) are flagged so nothing important slips through.",
  },
  {
    icon: "🗂️",
    title: "Document vault",
    text: "Store the death certificate, IDs, and policies once, then reuse them across every task without digging through folders.",
  },
  {
    icon: "👪",
    title: "Share with family",
    text: "Invite siblings or an executor to help. Everyone sees what's done and what's left, no duplicated effort.",
  },
  {
    icon: "🔒",
    title: "Private &amp; secure",
    text: "Encrypted in transit and at rest, never sold, and deletable on request. Built with India's DPDP and GDPR principles in mind — your data is used only for the steps you choose.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="eyebrow">What's included</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">AI that does the heavy lifting</h2>
          <p className="mt-3 text-slate2 text-lg">From the first phone call to the final account closed — guided, prepared, and kept on track by AI.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <article key={f.title} className="card p-6 reveal hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-sage-light grid place-items-center text-xl mb-3">{f.icon}</div>
              <h4 className="text-lg font-600" dangerouslySetInnerHTML={{ __html: f.title }} />
              <p className="mt-1.5 text-slate2 text-[0.93rem] leading-relaxed" dangerouslySetInnerHTML={{ __html: f.text }} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
