"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig, navigation } from "@/lib/constants";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
      <Container>
        <nav className="flex items-center justify-between py-4">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-zinc-400 hover:text-zinc-100 transition-colors text-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400 text-zinc-950 rounded-lg text-sm font-semibold font-mono tracking-tight hover:bg-cyan-300 transition-colors"
            >
              {siteConfig.cta.primary}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-zinc-400 hover:text-zinc-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-zinc-800">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-zinc-400 hover:text-zinc-100 transition-colors text-sm font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <hr className="border-zinc-800" />
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-4 py-2 bg-cyan-400 text-zinc-950 rounded-lg text-sm font-semibold font-mono tracking-tight hover:bg-cyan-300 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteConfig.cta.primary}
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
