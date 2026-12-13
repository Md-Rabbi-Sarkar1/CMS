import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md";

const variantClasses: Record<Variant, string> = {
  primary: "bg-[#e85d04] text-white hover:bg-[#cf5000] focus-visible:ring-[#e85d04]",
  secondary: "bg-white text-[#34352f] border border-[#d1d0c8] hover:border-[#aaa99f] hover:bg-[#fafaf7] focus-visible:ring-[#aaa99f]",
  danger: "bg-[#b42318] text-white hover:bg-[#912018] focus-visible:ring-[#b42318]",
  ghost: "bg-transparent text-[#5d5e56] hover:bg-[#ebeae4] focus-visible:ring-[#aaa99f]",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={Boolean(disabled) || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {loading ? (
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
