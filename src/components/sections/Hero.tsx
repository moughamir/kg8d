import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Gradient orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-400/5 rounded-full blur-[120px]" />

      <Container className="relative z-10">
        <div className="max-w-4xl">
          {/* Terminal-style badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-zinc-800 rounded-md bg-zinc-900/50 mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-zinc-500 font-mono text-xs">
              accepting partnerships for 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-100 tracking-tight mb-6 leading-[1.1]">
            Fewer Clients.
            <br />
            <span className="text-cyan-400">More Profit.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            {siteConfig.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Button size="lg">
              {siteConfig.cta.primary}
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              {siteConfig.cta.secondary}
            </Button>
          </div>

          {/* Stats bar */}
          <div className="mt-16 pt-8 border-t border-zinc-800 grid grid-cols-3 gap-8 max-w-lg">
            <div>
              <div className="text-2xl font-bold text-zinc-100 font-mono">10+</div>
              <div className="text-sm text-zinc-500 mt-1">Years founding</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-100 font-mono">100%</div>
              <div className="text-sm text-zinc-500 mt-1">Focus on craft</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-100 font-mono">0</div>
              <div className="text-sm text-zinc-500 mt-1">Wasted cycles</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
