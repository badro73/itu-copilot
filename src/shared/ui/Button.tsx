import type { ButtonHTMLAttributes } from "react";

const VARIANTS = {
  primary: "min-h-11 rounded-xl bg-brand-900 px-5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-40",
  secondary: "rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50",
  small: "rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50",
  stop: "rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-300",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof VARIANTS };

export function Button({ variant = "primary", className = "", type = "button", ...props }: Props) {
  return <button type={type} className={`${VARIANTS[variant]} ${className}`} {...props} />;
}
