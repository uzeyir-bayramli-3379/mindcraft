import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  className?: string;
  isLogin?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:from-indigo-500 hover:to-indigo-400 active:from-indigo-700 active:to-indigo-600",
  secondary:
    "bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200/80 shadow-sm hover:bg-white hover:border-slate-300 hover:shadow-md active:bg-slate-50",
  ghost:
    "text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 active:bg-indigo-100/50",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  isLogin = false,
}: ButtonProps) {
  const loginUrl = process.env.NEXT_PUBLIC_LOGIN_URL || "#";
  const resolvedHref = isLogin ? loginUrl : href;

  const classes = `
    inline-flex items-center justify-center gap-2 rounded-xl font-medium
    transition-all duration-200 ease-out cursor-pointer
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
    ${variantStyles[variant]} ${sizeStyles[size]} ${className}
  `.trim();

  if (resolvedHref) {
    return (
      <Link href={resolvedHref} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
