"use client";
import { useRef, useState } from "react";
import { services } from "@/lib/services";
import { normalisePhone, PASSWORD_MIN, validate } from "@/lib/validation";
import { useAuth } from "../auth/AuthProvider";
import { Field, FormMessage, StateField, SubmitButton, useForm } from "../ui/Form";

const card = "min-w-0 rounded-2xl border border-line bg-surface p-5 md:p-8";

export function Settings() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <ProfileForm />
      <PasswordForm />
    </div>
  );
}

function ProfileForm() {
  const { user, setUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const { errors, formError, busy, formProps } = useForm(
    ({ fullName, phone, state }) => {
      setSaved(false);
      return validate({ fullName, phone, state });
    },
    async ({ fullName, phone, state }) => {
      setUser(await services.auth.updateProfile({ fullName: fullName.trim(), phone: normalisePhone(phone)!, state }));
      setSaved(true);
    },
  );
  if (!user) return null;

  return (
    <section className={card}>
      <h2 className="mb-1 text-lg font-semibold">Your details</h2>
      <p className="mb-5 break-all text-sm text-mute">Email: {user.email}</p>
      <form {...formProps} className="space-y-5">
        <FormMessage>{formError}</FormMessage>
        <Field label="Full name" name="fullName" autoComplete="name" defaultValue={user.fullName} error={errors.fullName} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" defaultValue={user.phone} error={errors.phone} />
        <StateField defaultValue={user.state} error={errors.state} />
        <SubmitButton busy={busy}>Save details</SubmitButton>
        <Saved show={saved}>Your details are saved.</Saved>
      </form>
    </section>
  );
}

function PasswordForm() {
  const [saved, setSaved] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const { errors, formError, busy, formProps } = useForm(
    ({ currentPassword, password, confirm }) => {
      setSaved(false);
      return {
        ...(currentPassword ? {} : { currentPassword: "Enter your current password." }),
        ...validate({ password }),
        ...(password === confirm ? {} : { confirm: "The passwords do not match." }),
      };
    },
    async ({ currentPassword, password }) => {
      await services.auth.changePassword({ currentPassword, newPassword: password });
      body.current?.closest("form")?.reset();
      setSaved(true);
    },
  );

  return (
    <section className={card}>
      <h2 className="mb-5 text-lg font-semibold">Change password</h2>
      <form {...formProps}>
        <div ref={body} className="space-y-5">
          <FormMessage>{formError && "We could not change your password. " + formError}</FormMessage>
          <Field label="Current password" name="currentPassword" type="password" autoComplete="current-password" error={errors.currentPassword} />
          <Field
            label="New password"
            name="password"
            type="password"
            autoComplete="new-password"
            hint={`At least ${PASSWORD_MIN} characters.`}
            error={errors.password}
          />
          <Field label="Repeat new password" name="confirm" type="password" autoComplete="new-password" error={errors.confirm} />
          <SubmitButton busy={busy}>Change password</SubmitButton>
          <Saved show={saved}>Your password has been changed.</Saved>
        </div>
      </form>
    </section>
  );
}

function Saved({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <p role="status" className="text-sm">
      {show && children}
    </p>
  );
}
