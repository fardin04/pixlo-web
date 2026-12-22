import "./admin.css";

// Wraps the login page and the panel so admin styles load only here.
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return children;
}
