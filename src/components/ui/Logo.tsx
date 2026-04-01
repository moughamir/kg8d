import Link from "next/link";
import { siteConfig } from "@/lib/constants";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "dark" }: LogoProps) {
  const textColor = variant === "light" ? "text-zinc-100" : "text-zinc-100";

  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="w-8 h-8 bg-cyan-400 rounded flex items-center justify-center">
        <span className="text-zinc-950 font-bold text-sm font-mono">A</span>
      </div>
      <span className={`text-lg font-bold tracking-tight ${textColor} font-mono`}>
        {siteConfig.name}
      </span>
    </Link>
  );
}
