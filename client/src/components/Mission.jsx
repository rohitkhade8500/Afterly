const points = [
  {
    icon: "🤝",
    title: "Dignity over to-do lists",
    text: "Grief deserves more than a spreadsheet. Every step is written in plain, gentle language — never clinical, never cold.",
  },
  {
    icon: "🧭",
    title: "Clarity in the chaos",
    text: "One tailored path replaces dozens of confusing websites, hold queues, and conflicting instructions.",
  },
  {
    icon: "⏳",
    title: "At your own pace",
    text: "Nothing is urgent here unless it has to be. Afterly remembers where you left off, so you can step away and come back.",
  },
];

export default function Mission() {
  return (
    <section id="mission" className="py-20 bg-sand/50 border-y border-ink/5">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="eyebrow">Our mission</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">No one should face the after alone</h2>
          <p className="mt-3 text-slate2 text-lg">
            We believe the hours after a loss should be spent grieving and remembering — not on hold with a call centre.
          </p>
        </div>

        <div className="card p-7 sm:p-9 max-w-3xl mx-auto mb-8 reveal">
          <h3 className="text-2xl font-600">The invisible second loss</h3>
          <p className="mt-3 text-slate2 leading-relaxed">
            Families tell us the same thing: the paperwork after a death felt like a full-time job arriving
            at the worst possible moment. Accounts to close, benefits to claim, institutions that each
            demand the same certificate in a slightly different way — all while trying to grieve.
          </p>
          <p className="mt-3 text-slate2 leading-relaxed">
            Afterly exists to carry that weight. We turn an overwhelming maze into a calm, finite set of
            steps, and we stay with you until the last one is done.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {points.map((p) => (
            <article key={p.title} className="card p-6 reveal">
              <div className="w-12 h-12 rounded-xl bg-sage-light grid place-items-center text-xl mb-3">{p.icon}</div>
              <h4 className="text-lg font-600">{p.title}</h4>
              <p className="mt-1.5 text-slate2 text-[0.93rem] leading-relaxed">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
