import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";

type LoginProps = {
  onPasswordLogin: (email: string, password: string) => Promise<void>;
};

export default function Login({ onPasswordLogin }: LoginProps) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handlePasswordSubmit(event: any) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onPasswordLogin(email.trim(), password);
      navigate("/overview", { replace: true });
    } catch {
      setError("Sign-in failed. Check your credentials and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-page text-ink">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 content-start items-start gap-6 px-6 py-6 sm:gap-8 sm:py-8 lg:grid-cols-2 lg:content-center lg:items-center lg:gap-10 lg:py-10">
        <section aria-labelledby="product-title" className="mt-[40px]">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            IT Radiant
          </p>

          <h1 id="product-title" className="text-3xl font-bold sm:text-4xl">
            Card Access Management
          </h1>

          <p className="mt-4 text-muted-foreground">
            Manage access cards, people, doors, and device activity in one
            place.
          </p>

          <ul className="mt-8 mb-20 space-y-4">
            <li className="flex items-start gap-3">
              <i
                className="pi pi-check-circle mt-1 text-primary"
                aria-hidden="true"
              />
              <span>Connect and sync with biometric devices.</span>
            </li>
            <li className="flex items-start gap-3">
              <i
                className="pi pi-check-circle mt-1 text-primary"
                aria-hidden="true"
              />
              <span>Review device logs and access activity.</span>
            </li>
            <li className="flex items-start gap-3">
              <i
                className="pi pi-check-circle mt-1 text-primary"
                aria-hidden="true"
              />
              <span>Manage users and synchronize access permissions.</span>
            </li>
          </ul>
        </section>

        <section
          aria-labelledby="login-title"
          className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <h2 id="login-title" className="text-2xl font-semibold">
            Sign in
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Use your account to access the management portal.
          </p>

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <InputText
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@company.com"
                autoComplete="username"
                required
                disabled={isSubmitting}
                className="w-full"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium"
              >
                Password
              </label>
              <InputText
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                disabled={isSubmitting}
                className="w-full"
              />
            </div>

            <Button
              type="submit"
              label={isSubmitting ? "Signing in..." : "Sign in"}
              icon={isSubmitting ? "pi pi-spin pi-spinner" : "pi pi-sign-in"}
              disabled={isSubmitting}
              className="w-full"
            />
          </form>
        </section>
      </div>
    </main>
  );
}
