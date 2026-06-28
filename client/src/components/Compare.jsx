const rows = [
  { feature: "One tailored checklist for your situation", afterly: "yes", lawyer: "partial", alone: "no" },
  { feature: "Pre-filled notification letters & forms", afterly: "yes", lawyer: "partial", alone: "no" },
  { feature: "Tracks progress across every institution", afterly: "yes", lawyer: "no", alone: "no" },
  { feature: "Available 24/7, at your own pace", afterly: "yes", lawyer: "no", alone: "yes" },
  { feature: "Affordable for every family", afterly: "yes", lawyer: "no", alone: "yes" },
  { feature: "Emotional, plain-language guidance", afterly: "yes", lawyer: "partial", alone: "no" },
];

function Cell({ v }) {
  const base = "inline-grid place-items-center w-7 h-7 rounded-full text-sm font-bold";
  if (v === "yes") return <span className={`${base} bg-sage/15 text-sage-dark`}>✓</span>;
  if (v === "no") return <span className={`${base} bg-clay/15 text-clay`}>✕</span>;
  return <span className={`${base} bg-gold/20 text-gold`}>~</span>;
}

export default function Compare() {
  return (
    <section id="compare" className="py-20 bg-sand/50 border-y border-ink/5">
      <div className="container-x max-w-4xl">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal">
          <span className="eyebrow">Why Afterly</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-600">Support that meets you in the middle</h2>
          <p className="mt-3 text-slate2 text-lg">
            A lawyer is costly and handles only part of it. Going it alone is lonely and easy to get wrong.
            Afterly sits in between — guiding and doing the legwork, for a fraction of the cost.
          </p>
        </div>

        <div className="card overflow-x-auto reveal">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-ink/8">
                <th className="text-left p-4"></th>
                <th className="p-4 font-serif text-sage-dark bg-sage-light/60 rounded-t-xl">Afterly</th>
                <th className="p-4 font-serif">Hiring a lawyer</th>
                <th className="p-4 font-serif">Going it alone</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature} className="border-b border-ink/5 last:border-0">
                  <td className="text-left p-4 text-ink">{r.feature}</td>
                  <td className="p-4 text-center bg-sage-light/40"><Cell v={r.afterly} /></td>
                  <td className="p-4 text-center"><Cell v={r.lawyer} /></td>
                  <td className="p-4 text-center"><Cell v={r.alone} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-xs text-slate2/70 mt-4">✓ Full · ~ Partial · ✕ None</p>
      </div>
    </section>
  );
}
