import WaitlistForm from "./WaitlistForm.jsx";

const previewTasks = [
  { label: "Order certified copies of the death certificate", done: true },
  { label: "Notify Social Security / pension provider", done: true },
  { label: "Contact banks & close or transfer accounts", done: false },
  { label: "Cancel subscriptions & recurring payments", done: false },
  { label: "Notify utilities and redirect mail", done: false },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sage-light/60 via-cream to-cream" />
      <div className="container-x grid lg:grid-cols-2 gap-12 items-center pt-16 pb-14 lg:pt-24 lg:pb-20">
        <div>
          <span className="eyebrow">AI-powered after-loss support</span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-600 text-ink">
            When someone you love dies, <span className="text-sage">our AI handles the paperwork</span>.
          </h1>
          <p className="mt-5 text-lg text-slate2 max-w-xl leading-relaxed">
            Losing someone is hard enough. Afterly's AI turns the overwhelming list of accounts to close,
            offices to notify, and forms to file into one clear, guided plan — and helps prepare the
            paperwork for you, at your own pace.
          </p>

          <div className="mt-7" id="waitlist">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-sage-dark bg-sage-light border border-sage/20 rounded-full px-3 py-1 mb-3">
              <span className="w-2 h-2 rounded-full bg-sage animate-pulse" /> Now in early access — onboarding our first families
            </p>
            <WaitlistForm />
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate2">
            <li>✓ An AI-built plan in minutes</li>
            <li>✓ Pre-filled letters &amp; forms</li>
            <li>✓ Private &amp; secure</li>
          </ul>
        </div>

        <div className="relative">
          <div className="card p-6 sm:p-7 max-w-md mx-auto animate-rise">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-serif text-lg font-600">Your guided checklist</p>
                <p className="text-sm text-slate2">Personalized · 12 steps remaining</p>
              </div>
              <span className="text-xs font-bold text-sage bg-sage-light px-3 py-1 rounded-full">In progress</span>
            </div>
            <div className="h-2 rounded-full bg-sand overflow-hidden mb-5">
              <div className="h-full w-[38%] bg-sage rounded-full" />
            </div>
            <ul className="space-y-3">
              {previewTasks.map((t) => (
                <li key={t.label} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-md grid place-items-center text-[11px] font-bold ${
                      t.done ? "bg-sage text-white" : "border border-ink/20 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className={`text-sm ${t.done ? "text-slate2 line-through" : "text-ink"}`}>{t.label}</span>
                </li>
              ))}
            </ul>
            <button className="mt-5 w-full btn btn-ghost">Continue where you left off →</button>
          </div>
          <div className="absolute -z-10 -inset-6 bg-sage/10 blur-2xl rounded-[2rem]" />
        </div>
      </div>
    </section>
  );
}
