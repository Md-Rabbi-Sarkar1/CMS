"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { HardHat, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { login } from "@/lib/auth";
import { ApiError } from "@/lib/api-client";
import { Spinner } from "@/components/ui/feedback";

const DEMO_LOGINS = [
  { label: "Login as Admin", email: "admin@demo.local", password: "Password123!" },
  { label: "Login as Project Manager", email: "mdrabbisarkar70@gmail.com", password: "11111111" },
  { label: "Login as Engineer", email: "mdrabbisarkar71@gmail.com", password: "11111111" },
  { label: "Login as Worker", email: "mdrabbisarkar72@gmail.com", password: "11111111" },
] as const;

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect") ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      router.replace(redirect);
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(demoEmail: string, demoPassword: string) {
    setError(null);
    setLoading(true);
    try {
      await login(demoEmail, demoPassword);
      router.replace(redirect);
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Demo login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    void handleSubmit(e);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(320px,0.9fr)_minmax(480px,1.1fr)]">
      <section className="relative hidden overflow-hidden bg-[#20211e] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(90deg,#fff 1px,transparent 1px),linear-gradient(#fff 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
        <LinkMark />
        <div className="relative max-w-md">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#ef9a5f]">Field operations</p>
          <h1 className="text-5xl font-semibold leading-[1.05]">Keep every job moving.</h1>
          <p className="mt-5 max-w-sm text-base leading-7 text-white/65">Projects, crews, materials, reports, and costs in one clear operating view.</p>
        </div>
        <div className="relative flex items-center gap-2 text-xs text-white/45">
          <ShieldCheck className="h-4 w-4" />
          Secure workspace access
        </div>
      </section>

      <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <div className="w-full max-w-[420px] animate-arrive">
        <div className="mb-8 lg:hidden">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-[#e85d04] text-white"><HardHat className="h-6 w-6" /></div>
          <h1 className="text-2xl font-semibold">Construction Operations</h1>
        </div>
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e85d04]">Workspace sign in</p>
          <h2 className="mt-2 text-3xl font-semibold text-[#171816]">Welcome back</h2>
          <p className="mt-2 text-sm text-[#6f7067]">Enter your credentials to open the workspace.</p>
        </div>
        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-md border border-[#dcdad2] bg-white p-6 shadow-[0_12px_40px_rgba(23,24,22,0.08)]"
        >
          <Field label="Email" htmlFor="email">
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => { setEmail(e.target.value); }}
              placeholder="you@company.com"
            />
          </Field>
          <Field label="Password" htmlFor="password">
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => { setPassword(e.target.value); }}
              placeholder="••••••••"
            />
          </Field>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button type="submit" className="w-full" loading={loading}>
            Sign in
          </Button>
          {process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ENABLE_DEMO_LOGIN === "true" ? (
            <div className="border-t border-slate-200 pt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Development quick login</p>
              <div className="grid grid-cols-1 gap-2">
                {DEMO_LOGINS.map((demo) => (
                  <Button
                    key={demo.email}
                    type="button"
                    variant="secondary"
                    className="w-full"
                    loading={loading && email === demo.email}
                    disabled={loading}
                    onClick={() => { void handleDemoLogin(demo.email, demo.password); }}
                  >
                    {demo.label}
                  </Button>
                ))}
              </div>
            </div>
          ) : null}
        </form>
      </div>
      </main>
    </div>
  );
}

function LinkMark() {
  return (
    <div className="relative flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e85d04] text-white"><HardHat className="h-6 w-6" /></span>
      <span>
        <span className="block text-sm font-bold uppercase tracking-[0.12em]">Construction</span>
        <span className="block text-xs text-white/55">Operations</span>
      </span>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <Spinner />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
