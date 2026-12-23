import Logo from "@/components/ui/Logo";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";
import { ADMIN } from "@/lib/routes";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

const links = [
  [`${ADMIN}/`, "Dashboard"],
  [`${ADMIN}/works/`, "Works"],
  [`${ADMIN}/invoices/`, "Invoices"],
  [`${ADMIN}/services/`, "Services"],
  [`${ADMIN}/packages/`, "Packages"],
  [`${ADMIN}/rate-card/`, "Rate card"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="adm">
      <header className="adm-top no-print">
        <a href={`${ADMIN}/`} aria-label="Admin home"><Logo /></a>
        <nav className="adm-nav">{links.map(([href, t]) => <a key={href} href={href}>{t}</a>)}</nav>
        <div className="adm-top-r">
          <a href="/" target="_blank" rel="noopener">View site ↗</a>
          <form action={logout}><button className="adm-link">Log out</button></form>
        </div>
      </header>
      <main className="adm-main">{children}</main>
    </div>
  );
}
