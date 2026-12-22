import Logo from "@/components/ui/Logo";
import { waLink } from "@/lib/site";

export default function Nav() {
  return (
    <header className="nav">
      <a href="/#top" aria-label="Pixlo home"><Logo /></a>
      <nav className="nav-links">
        <a href="/#about">About</a>
        <a href="/#services">Services</a>
        <a href="/#work">Work</a>
        <a href="/#contact">Contact</a>
      </nav>
      <a className="btn btn-dark btn-sm" href={waLink("Assalamu alaikum! I want to know about Pixlo's services.")} target="_blank" rel="noopener">
        Message us
      </a>
    </header>
  );
}
