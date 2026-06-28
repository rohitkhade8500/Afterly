const items = [
  "Banks & building societies",
  "Social Security / pensions",
  "Insurance providers",
  "Utilities & telecoms",
  "Subscriptions",
  "Government offices",
  "Employers & payroll",
  "Credit agencies",
];

export default function TrustStrip() {
  return (
    <section className="py-7 bg-sand/60 border-y border-ink/5">
      <div className="container-x">
        <p className="text-center text-sm text-slate2 mb-4">
          Guidance for every office, account, and provider you'll need to contact
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {items.map((i) => (
            <span key={i} className="text-slate2/80 font-semibold text-sm">{i}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
