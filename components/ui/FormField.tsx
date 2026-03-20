import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export default function FormField({ id, label, error, hint, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-[11px] uppercase tracking-[0.17em] text-[var(--color-ash-grey)]">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-[#d98181]" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--color-ash-grey)]/80">{hint}</p>
      ) : null}
    </div>
  );
}
