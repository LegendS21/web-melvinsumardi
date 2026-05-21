interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="mb-10 md:mb-14 max-w-3xl">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-300 mb-3">
        <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-transparent" />
        {eyebrow}
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-100">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-400 text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
