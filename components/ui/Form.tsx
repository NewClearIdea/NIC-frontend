"use client";
import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { states } from "@/lib/content";
import { toServiceError } from "@/lib/services";
import type { Errors } from "@/lib/validation";
import { buttonClass } from "./Button";

type Values = Record<string, string>;

export const controlClass =
  "w-full rounded-xl border border-mute/50 bg-surface px-4 py-3 text-base text-fg placeholder:text-mute aria-invalid:border-accent";

/** Validates on submit, shows field errors and moves focus to the first one. */
export function useForm(check: (values: Values) => Errors, submit: (values: Values) => Promise<void>) {
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Values;
    const found = check(values);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await submit(values);
    } catch (e) {
      const error = toServiceError(e);
      setErrors(error.fields);
      setFormError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return { errors, formError, busy, formProps: { ref, onSubmit, noValidate: true } };
}

export function FieldError({ id, children }: { id?: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-2 text-sm text-fg">
      <span aria-hidden className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-ink">
        !
      </span>
      {children}
    </p>
  );
}

type FieldProps = { label: string; error?: string; hint?: string };

function useFieldIds(error?: string, hint?: string) {
  const id = useId();
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  return { id, control: { id, "aria-invalid": !!error, "aria-describedby": describedBy } };
}

function FieldShell({ id, label, error, hint, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-mute">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

export function Field({ label, error, hint, ...input }: FieldProps & ComponentProps<"input">) {
  const { id, control } = useFieldIds(error, hint);
  return (
    <FieldShell id={id} label={label} error={error} hint={hint}>
      <input {...input} {...control} className={controlClass} />
    </FieldShell>
  );
}

export function SelectField({ label, error, hint, ...select }: FieldProps & ComponentProps<"select">) {
  const { id, control } = useFieldIds(error, hint);
  return (
    <FieldShell id={id} label={label} error={error} hint={hint}>
      <select {...select} {...control} className={controlClass} />
    </FieldShell>
  );
}

export function StateField({ options = states, ...props }: Partial<FieldProps> & ComponentProps<"select"> & { options?: string[] }) {
  return (
    <SelectField label="State" name="state" {...props}>
      <option value="">Choose a state</option>
      {options.map((s) => (
        <option key={s}>{s}</option>
      ))}
    </SelectField>
  );
}

export function FormMessage({ children }: { children?: ReactNode }) {
  return (
    <div role="alert">
      {children && <div className="rounded-xl border border-accent bg-accent/10 px-4 py-3 text-sm">{children}</div>}
    </div>
  );
}

export function SubmitButton({ busy, children, disabled }: { busy: boolean; children: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      aria-disabled={busy}
      className={`${buttonClass()} w-full justify-center disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:opacity-60`}
    >
      {busy ? "Please wait…" : children}
    </button>
  );
}
