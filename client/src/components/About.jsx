const pillars = [
  { icon: "🤍", title: "Compassion first", text: "Every word is written for someone having a hard day, not a power user." },
  { icon: "🔐", title: "Private by design", text: "Your information is used only to help you, never sold, and yours to delete." },
  { icon: "🧭", title: "Always clear", text: "One path, plain language, and a human to turn to when you need one." },
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 reveal">
            <span className="eyebrow">About Afterly</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-600 leading-tight">
              Built for the week no one feels ready for
            </h2>
            <p className="mt-4 text-slate2 leading-relaxed">
              Afterly began with a simple, painful observation: when a family loses someone, they're
              handed a second burden on top of their grief — a tangle of accounts to close, offices to
              notify, and forms to file, with no map and no one to ask.
            </p>
          </div>

          <div className="lg:col-span-7 reveal">
            <p className="text-slate2 leading-relaxed">
              We're a small team that has lived this, and we kept asking the same question: why is the
              hardest week of someone's life made harder by paperwork? So we built an AI-powered
              companion we wished our own families had — one that uses AI to figure out exactly what
              needs doing, prepares what can be prepared, and stays beside you until the last item is done.
            </p>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {pillars.map((p) => (
                <div key={p.title} className="rounded-2xl bg-sage-light/60 border border-sage/15 p-5">
                  <div className="text-2xl mb-2">{p.icon}</div>
                  <h3 className="font-600 text-[1.02rem]">{p.title}</h3>
                  <p className="mt-1 text-slate2 text-sm leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
