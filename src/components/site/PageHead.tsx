import type { ReactNode } from "react";

// Top of an inner page: eyebrow, the page's h1, one lead line.
export default function PageHead({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="wrap page-head" data-reveal>
      <p className="eyebrow"><span className="dot" /> {eyebrow}</p>
      <h1 className="h2">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
      {children}
    </header>
  );
}
