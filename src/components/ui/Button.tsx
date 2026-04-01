import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer font-mono tracking-tight";

  const variants = {
    primary:
      "bg-cyan-400 text-zinc-950 hover:bg-cyan-300 focus:ring-cyan-400 focus:ring-offset-zinc-950",
    secondary:
      "bg-zinc-800 text-zinc-100 border border-zinc-700 hover:bg-zinc-700 focus:ring-zinc-600 focus:ring-offset-zinc-950",
    outline:
      "border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 focus:ring-zinc-600 focus:ring-offset-zinc-950",
    ghost:
      "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 focus:ring-zinc-600 focus:ring-offset-zinc-950",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
