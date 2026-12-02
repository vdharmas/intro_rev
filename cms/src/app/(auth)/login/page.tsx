import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-12">
      <div
        aria-hidden="true"
        className="spectrum-fill absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full opacity-30 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-28 h-[28rem] w-[28rem] rounded-full bg-secondary/10 blur-[80px]"
      />

      <section className="studio-panel relative z-10 grid w-full max-w-4xl overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden min-h-[34rem] flex-col justify-between overflow-hidden bg-ink p-10 text-canvas lg:flex">
          <div
            aria-hidden="true"
            className="spectrum-fill absolute -right-24 top-24 h-72 w-72 rounded-full opacity-80 blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -left-14 h-56 w-56 rounded-full border border-canvas/20"
          />
          <div className="relative z-10 flex items-center gap-3">
            <span className="spectrum-orb h-9 w-9 rounded-full" />
            <span className="text-sm font-extrabold tracking-[-0.04em]">
              VINCE® STUDIO
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-canvas/55">
              Editorial control room
            </p>
            <h1 className="mt-5 text-5xl font-medium leading-[0.92] tracking-[-0.06em]">
              Make the quiet work{" "}
              <span className="editorial-serif text-canvas/70">visible.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-canvas/60">
              Shape every page, publication, and image from one considered
              workspace.
            </p>
          </div>
          <p className="relative z-10 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-canvas/40">
            Portfolio authoring / 2026
          </p>
        </div>

        <div className="p-7 sm:p-10 lg:p-11">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <span className="spectrum-orb h-9 w-9 rounded-full" />
            <span className="text-sm font-extrabold tracking-[-0.04em]">
              VINCE® STUDIO
            </span>
          </div>
          <p className="studio-eyebrow">Welcome back</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em]">
            Sign in to the studio.
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Author the portfolio, save drafts, and preview changes before they
            reach the public site.
          </p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
