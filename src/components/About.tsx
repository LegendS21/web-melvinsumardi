"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const highlights = [
  {
    icon: "⚡",
    title: "Performance-minded",
    body: "Optimize database queries, pagination, and caching to keep large datasets responsive in production.",
  },
  {
    icon: "🧩",
    title: "Full lifecycle",
    body: "From requirement gathering with stakeholders to API design, UI build, deployment, and post-launch iteration.",
  },
  {
    icon: "🤝",
    title: "Cross-functional",
    body: "Work closely with Product Owners, QA, and operational teams to ship stable, scalable features.",
  },
  {
    icon: "🚀",
    title: "Constant learner",
    body: "Hacktiv8 immersive grad — pivoted into engineering and ship to production every sprint.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="A developer who turns business problems into working software."
            description="Hacktiv8 Full Stack JavaScript Immersive graduate, now a Full Stack Developer at PT LAPI Laboratories. I design RESTful APIs with Node/Express/Sequelize, build modern React + Vite + Tailwind UIs, and integrate them with MSSQL & PostgreSQL — implementing multi-level approval workflows, audit trails, and email notifications that real teams rely on every day."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 80}>
              <div className="glass rounded-2xl p-5 h-full transition-transform hover:-translate-y-1">
                <div className="text-3xl mb-3">{h.icon}</div>
                <div className="text-slate-100 font-semibold mb-1">
                  {h.title}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {h.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
