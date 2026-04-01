import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icons";
import { philosophy } from "@/lib/constants";

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 border-t border-zinc-800/50">
      <Container>
        <SectionHeader
          eyebrow={philosophy.eyebrow}
          title={philosophy.title}
          subtitle={philosophy.description}
        />

        {/* Principles Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {philosophy.principles.map((principle) => {
            const Icon = getIcon(principle.icon);
            return (
              <div
                key={principle.title}
                className="group p-6 border border-zinc-800 rounded-xl bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all duration-200"
              >
                <div className="w-10 h-10 border border-zinc-700 rounded-lg flex items-center justify-center mb-4 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/5 transition-colors">
                  <Icon className="w-5 h-5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                  {principle.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Green Engineering highlight */}
        <div className="mt-12 max-w-5xl mx-auto p-6 border border-zinc-800 rounded-xl bg-zinc-900/20">
          <div className="flex items-start gap-4">
            <div className="font-mono text-cyan-400 text-sm mt-1">$</div>
            <div>
              <p className="text-zinc-300 font-mono text-sm leading-relaxed">
                <span className="text-zinc-500"># Green Engineering</span>
                <br />
                <span className="text-zinc-400">
                  We minimize CPU cycles, optimize energy consumption, and use efficient runtimes like{" "}
                </span>
                <span className="text-cyan-400">Bun</span>
                <span className="text-zinc-400">
                  {" "}to reduce environmental impact. Every watt saved is a watt preserved.
                </span>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
