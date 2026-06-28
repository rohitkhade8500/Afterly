const points = [
  {
    title: "Everything in one place",
    text: "No more scattered tabs, call queues, and sticky notes — your whole list lives in one calm view.",
  },
  {
    title: "Nothing important missed",
    text: "Your plan is built around your situation, so the steps that matter for you are the ones you see.",
  },
  {
    title: "At your own pace",
    text: "Pause whenever you need to. Afterly remembers exactly where you left off.",
  },
];

export default function Stats() {
  return (
    <section className="py-16">
      <div className="container-x">
        <div className="rounded-3xl bg-sage text-white p-8 sm:p-10 shadow-soft reveal">
          <p className="font-serif text-2xl sm:text-3xl font-600 max-w-2xl">
            The admin after a loss can feel endless. It shouldn't have to be carried alone.
          </p>
          <div className="mt-8 grid sm:grid-cols-3 gap-6">
            {points.map((p) => (
              <div key={p.title}>
                <h3 className="font-600 text-lg">{p.title}</h3>
                <p className="mt-1.5 text-white/80 text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
