const steps = [
  {
    n: "01",
    title: "Tell us what happened",
    text: "Answer a few gentle questions about your loved one and their accounts — in plain language, with no rush.",
  },
  {
    n: "02",
    title: "AI builds your plan",
    text: "Our AI reads your answers and works out which of the many possible tasks actually apply to you, in a sensible order.",
    ai: true,
  },
  {
    n: "03",
    title: "AI prepares the paperwork",
    text: "Upload a document and AI helps pull out the details to pre-fill the right letters and forms for each bank and office.",
    ai: true,
  },
  {
    n: "04",
    title: "You stay in control",
    text: "You review every step and every letter before anything is sent. Afterly guides; the decisions are always yours.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 bg-sand/50 border-y border-ink/5">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">Thoughtful AI, with you in charge</h2>
          <p className="mt-3 text-slate2 text-lg">
            Afterly uses AI to do the heavy, confusing legwork — then hands every decision back to you.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div key={s.n} className="card p-6 reveal relative">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-serif text-sage font-700 text-sm tracking-widest">STEP {s.n}</span>
                {s.ai && (
                  <span className="text-[10px] font-bold uppercase tracking-wide text-sage-dark bg-sage-light px-2 py-0.5 rounded-full">
                    AI
                  </span>
                )}
              </div>
              <h4 className="text-lg font-600">{s.title}</h4>
              <p className="mt-1.5 text-slate2 text-[0.93rem] leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-slate2/70 mt-8 max-w-xl mx-auto">
          Afterly is an administrative assistant, not a law firm. AI suggestions are always reviewed by you,
          and we'll tell you when a professional is the right call.
        </p>
      </div>
    </section>
  );
}
