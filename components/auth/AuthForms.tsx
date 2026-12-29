"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { services } from "@/lib/services";
import { normalisePhone, PASSWORD_MIN, safeNext, validate } from "@/lib/validation";
import { Button } from "../ui/Button";
import { Field, FieldError, FormMessage, StateField, SubmitButton, useForm } from "../ui/Form";
import { PageTitle } from "../ui/Page";
import { useAuth } from "./AuthProvider";

const linkClass = "font-medium text-fg underline decoration-accent decoration-2 underline-offset-4";

function AuthCard({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md">
      <PageTitle title={title}>{intro}</PageTitle>
      <div className="rounded-2xl border border-line bg-surface p-5 md:p-8">{children}</div>
    </div>
  );
}

/** Where to go after signing in. Also redirects people who are already signed in. */
function useNext() {
  const raw = useSearchParams().get("next");
  const { status } = useAuth();
  const router = useRouter();
  const next = safeNext(raw);

  useEffect(() => {
    if (status === "in") router.replace(next);
  }, [status, next, router]);

  return raw ? `?next=${encodeURIComponent(next)}` : "";
}

export function LoginForm() {
  const nextQuery = useNext();
  const { setUser } = useAuth();
  const { errors, formError, busy, formProps } = useForm(
    ({ email, password }) => ({
      ...validate({ email }),
      ...(password ? {} : { password: "Enter your password." }),
    }),
    async ({ email, password }) => setUser(await services.auth.login({ email: email.trim(), password })),
  );

  return (
    <AuthCard title="Log in" intro="Open your packs, orders and settings.">
      <form {...formProps} className="space-y-5">
        <FormMessage>{formError}</FormMessage>
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <Field label="Password" name="password" type="password" autoComplete="current-password" error={errors.password} />
        <SubmitButton busy={busy}>Log in</SubmitButton>
      </form>
      <div className="mt-6 space-y-3 text-sm text-mute">
        <p>
          <Link href="/forgot-password" className={linkClass}>
            Forgot your password?
          </Link>
        </p>
        <p>
          New here?{" "}
          <Link href={`/register${nextQuery}`} className={linkClass}>
            Create an account
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}

export function RegisterForm() {
  const nextQuery = useNext();
  const { setUser } = useAuth();
  const { errors, formError, busy, formProps } = useForm(
    ({ fullName, email, phone, state, password, terms }) => ({
      ...validate({ fullName, email, phone, state, password }),
      ...(terms ? {} : { terms: "Accept the terms to create an account." }),
    }),
    async ({ fullName, email, phone, state, password }) =>
      setUser(
        await services.auth.register({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: normalisePhone(phone)!,
          state,
          password,
          acceptedTerms: true,
        }),
      ),
  );

  return (
    <AuthCard title="Create an account" intro="Buy idea packs and read them whenever you need them.">
      <form {...formProps} className="space-y-5">
        <FormMessage>{formError}</FormMessage>
        <Field label="Full name" name="fullName" autoComplete="name" error={errors.fullName} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="0801 234 5678" error={errors.phone} />
        <StateField error={errors.state} />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          hint={`At least ${PASSWORD_MIN} characters.`}
          error={errors.password}
        />
        <div>
          <div className="flex items-start gap-3 text-sm">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              aria-invalid={!!errors.terms}
              aria-describedby={errors.terms ? "terms-error" : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
            />
            <label htmlFor="terms">
              I accept the{" "}
              <Link href="/terms" target="_blank" className={linkClass}>
                terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" className={linkClass}>
                privacy notice
              </Link>
              .
            </label>
          </div>
          <FieldError id="terms-error">{errors.terms}</FieldError>
        </div>
        <SubmitButton busy={busy}>Create account</SubmitButton>
      </form>
      <p className="mt-6 text-sm text-mute">
        Already have an account?{" "}
        <Link href={`/login${nextQuery}`} className={linkClass}>
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const { errors, formError, busy, formProps } = useForm(
    ({ email }) => validate({ email }),
    async ({ email }) => {
      await services.auth.requestPasswordReset(email.trim());
      setSent(true);
    },
  );

  return (
    <AuthCard title="Reset your password" intro="Enter your email and we will send you a reset link.">
      <div role="status">
        {sent && (
          <p>If an account uses that email, we have sent a reset link. Check your inbox and your spam folder.</p>
        )}
      </div>
      {!sent && (
        <form {...formProps} className="space-y-5">
          <FormMessage>{formError}</FormMessage>
          <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
          <SubmitButton busy={busy}>Send reset link</SubmitButton>
        </form>
      )}
      <p className="mt-6 text-sm">
        <Link href="/login" className={linkClass}>
          Back to log in
        </Link>
      </p>
    </AuthCard>
  );
}

export function ResetPasswordForm() {
  const token = useSearchParams().get("token");
  const [done, setDone] = useState(false);
  const { errors, formError, busy, formProps } = useForm(
    ({ password, confirm }) => ({
      ...validate({ password }),
      ...(password === confirm ? {} : { confirm: "The passwords do not match." }),
    }),
    async ({ password }) => {
      await services.auth.resetPassword({ token: token!, password });
      setDone(true);
    },
  );

  if (!token) {
    return (
      <AuthCard title="Set a new password">
        <p className="mb-6">This reset link is not complete. Ask for a new one.</p>
        <Button href="/forgot-password">Get a new link</Button>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Set a new password">
      <div role="status">
        {done && (
          <>
            <p className="mb-6">Your password has been changed.</p>
            <Button href="/login">Log in</Button>
          </>
        )}
      </div>
      {!done && (
        <>
          <form {...formProps} className="space-y-5">
            <FormMessage>{formError}</FormMessage>
            <Field
              label="New password"
              name="password"
              type="password"
              autoComplete="new-password"
              hint={`At least ${PASSWORD_MIN} characters.`}
              error={errors.password}
            />
            <Field label="Repeat new password" name="confirm" type="password" autoComplete="new-password" error={errors.confirm} />
            <SubmitButton busy={busy}>Save password</SubmitButton>
          </form>
          <p className="mt-6 text-sm">
            <Link href="/forgot-password" className={linkClass}>
              Get a new link
            </Link>
          </p>
        </>
      )}
    </AuthCard>
  );
}
