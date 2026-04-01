import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { stack } from "@/lib/constants";

export function TheStack() {
  return (
    <section id="stack" className="py-24 border-t border-zinc-800/50 bg-zinc-900/20">
      <Container>
        <SectionHeader
          eyebrow={stack.eyebrow}
          title={stack.title}
          subtitle={stack.description}
        />

        <div className="max-w-4xl mx-auto space-y-4">
          {stack.layers.map((layer, index) => (
            <div
              key={layer.label}
              className="group relative border border-zinc-800 rounded-xl p-6 bg-zinc-900/40 hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                {/* Layer number + label */}
                <div className="flex items-center gap-3 md:w-48 shrink-0">
                  <span className="font-mono text-xs text-zinc-600">
                    [{String(index + 1).padStart(2, "0")}]
                  </span>
                  <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
                    {layer.label}
                  </span>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 flex-1">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-md font-mono text-sm text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-zinc-500 md:w-64 md:text-right">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Terminal-style note */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border-b border-zinc-800">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="font-mono text-xs text-zinc-600 ml-2">
                anaqio@engine ~
              </span>
            </div>
            {/* Terminal body */}
            <div className="p-4 font-mono text-sm space-y-1">
              <p className="text-zinc-500">
                <span className="text-cyan-400">$</span> cat experience.log
              </p>
              <p className="text-zinc-400">
                <span className="text-zinc-600">&gt;</span> 10+ years of founding experience
              </p>
              <p className="text-zinc-400">
                <span className="text-zinc-600">&gt;</span> Transition from Andiro AE Hub to ANAQIO
              </p>
              <p className="text-zinc-400">
                <span className="text-zinc-600">&gt;</span> A new paradigm: sustainable digital transformation
              </p>
              <p className="text-zinc-500 mt-2">
                <span className="text-cyan-400">$</span>{" "}
                <span className="animate-pulse">_</span>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
