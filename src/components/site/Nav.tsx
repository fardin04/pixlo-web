import Logo from "@/components/ui/Logo";
import { waLink } from "@/lib/site";

export const pages = [
  ["/about/", "About"],
  ["/services/", "Services"],
  ["/work/", "Work"],
  ["/packages/", "Packages"],
  ["/contact/", "Contact"],
];

export default function Nav() {
  return (
    <header className="nav">
      <a href="/" aria-label="Pixlo home"><Logo /></a>
      <nav className="nav-links">
        {pages.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
      </nav>
      <div className="nav-r">
        <a className="btn btn-dark btn-sm" href={waLink("Assalamu alaikum! I want to know about Pixlo's services.")} target="_blank" rel="noopener">
          Message us
        </a>
        {/* phones: the links fold into this menu (no JavaScript needed) */}
        <details className="nav-menu">
          <summary aria-label="Menu"><i /><i /><i /></summary>
          <nav>{pages.map(([href, t]) => <a key={href} href={href}>{t}</a>)}</nav>
        </details>
      </div>
    </header>
  );
}
