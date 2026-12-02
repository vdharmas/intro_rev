"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { loginAction } from "@/actions/auth";
import { Button } from "@/coreui/button";
import { Field, Input } from "@/coreui/field";
import { Icon } from "@/coreui/icon";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await loginAction({ email, password });
    } catch (error) {
      if (
        error instanceof Error &&
        (error.message === "NEXT_REDIRECT" ||
          error.message.includes("NEXT_REDIRECT"))
      ) {
        throw error;
      }

      setErrorMessage(
        error instanceof Error ? error.message : "Sign in failed. Try again.",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <Field label="Email">
        <Input
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />
      </Field>
      <Field label="Password">
        <Input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />
      </Field>

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-xl border border-error/20 bg-error/5 px-4 py-3 text-xs font-semibold leading-5 text-error"
        >
          {errorMessage}
        </p>
      ) : null}

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        <Icon icon={isSubmitting ? LockKeyhole : ArrowRight} size={16} />
        {isSubmitting ? "Signing in…" : "Enter studio"}
      </Button>
    </form>
  );
}
