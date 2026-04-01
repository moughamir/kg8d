import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants";

export function ContactCTA() {
  return (
    <section id="contact" className="py-24 border-t border-zinc-800/50 bg-zinc-900/20">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-cyan-400 font-mono text-sm uppercase tracking-widest">
            {`// Start`}
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-6">
            Ready to build something
            <br />
            <span className="text-cyan-400">worth keeping?</span>
          </h2>
          <p className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto leading-relaxed">
            We partner with a select number of clients each year. If you value
            precision over speed and sustainability over shortcuts, let&apos;s talk.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg">
              {siteConfig.cta.primary}
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              hello@anaqio.com
            </Button>
          </div>

          {/* Terminal-style note */}
          <div className="mt-10 inline-flex items-center gap-2 text-zinc-600 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            currently accepting new partnerships
          </div>
        </div>
      </Container>
    </section>
  );
}
