import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  const hoverStyles = hover
    ? "hover:border-zinc-600 hover:bg-zinc-800/80 transition-all duration-200"
    : "";

  return (
    <div
      className={`bg-zinc-900 border border-zinc-800 rounded-xl p-6 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
