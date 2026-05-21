"use client";

import Reveal from "./Reveal";

const stats = [
  {
    value: "60%",
    label: "Approval backlog reduced",
    sub: "via multi-level approval workflow launch",
  },
  {
    value: "10,000+",
    label: "Records handled per endpoint",
    sub: "without performance degradation",
  },
  {
    value: "2+",
    label: "Production apps shipped",
    sub: "ePelatihan & eValidation Master Plan",
  },
  {
    value: "6+",
    label: "Languages & frameworks",
    sub: "JS · TS · Go · React · Next · Node",
  },
];

export default function Stats() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="glass rounded-2xl p-5 md:p-6 h-full transition-transform hover:-translate-y-1">
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  {s.value}
                </div>
                <div className="mt-2 text-sm md:text-base text-slate-200 font-medium">
                  {s.label}
                </div>
                <div className="mt-1 text-xs text-slate-400">{s.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
