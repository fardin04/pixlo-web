import { site, steps } from "@/lib/site";

// "How it works": message → quote → advance → delivery.
export default function Steps() {
  return (
    <div className="steps-wrap" data-reveal>
      <h3 className="h3">How it <em>works</em></h3>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.t} style={{ "--d": `${i * 120}ms` }}>
            <span className="step-n">{i + 1}</span>
            <b>{s.t}</b>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
      <p className="fine">
        {site.advance} advance to start, the rest before final delivery. Pay by {site.payments.join(", ")}.
      </p>
    </div>
  );
}
