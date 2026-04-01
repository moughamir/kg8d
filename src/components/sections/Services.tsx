import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icons";
import { services } from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="py-24 border-t border-zinc-800/50">
      <Container>
        <SectionHeader
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.description}
        />

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.items.map((service) => {
            const Icon = getIcon(service.icon);
            return (
              <div
                key={service.title}
                className="group border border-zinc-800 rounded-xl p-6 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all duration-200"
              >
                {/* Icon */}
                <div className="w-10 h-10 border border-zinc-700 rounded-lg flex items-center justify-center mb-5 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/5 transition-colors">
                  <Icon className="w-5 h-5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-zinc-100 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Details list */}
                <ul className="space-y-2.5">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2 text-sm text-zinc-500"
                    >
                      <span className="text-cyan-400 mt-0.5 shrink-0 font-mono text-xs">
                        →
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
