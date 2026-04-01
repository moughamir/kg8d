interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-16">
      <span className="text-cyan-400 font-mono text-sm uppercase tracking-widest">
        {`// ${eyebrow}`}
      </span>
      <h2 className="mt-4 text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight">
        {title}
      </h2>
      <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}
