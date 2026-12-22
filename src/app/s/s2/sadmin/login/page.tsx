import Logo from "@/components/ui/Logo";
import AdminForm from "@/components/admin/AdminForm";
import { login } from "../actions";

export const metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default function Login() {
  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <Logo />
        <h1 className="h3">Admin</h1>
        <AdminForm action={login} submit="Log in">
          <label className="adm-field"><span>Email</span><input name="email" type="email" autoComplete="username" required autoFocus /></label>
          <label className="adm-field"><span>Password</span><input name="password" type="password" autoComplete="current-password" required /></label>
        </AdminForm>
      </div>
    </main>
  );
}
