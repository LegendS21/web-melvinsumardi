"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Role {
  company: string;
  location: string;
  title: string;
  period: string;
  current?: boolean;
  bullets: string[];
  stack?: string[];
}

const roles: Role[] = [
  {
    company: "PT LAPI Laboratories",
    location: "Jakarta, Indonesia",
    title: "Full Stack Developer (Officer)",
    period: "April 2025 — April 2026",
    current: true,
    bullets: [
      "Designed and implemented RESTful APIs with Node.js, Express, and Sequelize for plant validation & employee training systems.",
      "Built modern UIs with React, Vite, Tailwind CSS, and Material UI; integrated with MSSQL and PostgreSQL.",
      "Implemented multi-level approval workflows, audit trails, and automated email notifications.",
      "Launched the multi-level approval module that reduced approval backlog by 60%.",
      "Built an endpoint capable of handling 10,000+ records without performance degradation.",
      "Optimized database queries, pagination, and caching to maintain performance on large datasets.",
      "Collaborated closely with Product Owners, QA, and operational teams to deliver stable, scalable features.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "Sequelize",
      "MSSQL",
      "PostgreSQL",
      "Tailwind",
      "MUI",
      "Git",
    ],
  },
  {
    company: "Toko Bahan Kue Any",
    location: "Samarinda, Indonesia",
    title: "Owner",
    period: "Nov 2018 — Oct 2020 · Apr 2021 — Jul 2024",
    bullets: [
      "Managed product procurement and supplier relationships to ensure consistent stock availability.",
      "Operated and maintained the Rene POS system for inventory tracking and sales management.",
      "Oversaw daily operations: supplier coordination, order management, and customer service.",
      "Designed workflow improvements that increased profitability and operational efficiency.",
    ],
  },
  {
    company: "CV. Sentosa Teknik",
    location: "Samarinda, Indonesia",
    title: "Logistics",
    period: "Oct 2020 — Mar 2021",
    bullets: [
      "Supported logistics operations including loading, unloading, and inventory organization.",
      "Assisted sales activities by preparing goods for shipment and maintaining accurate stock levels.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Where I've worked & what I've shipped."
            description="From shop-floor logistics to running a retail business to engineering enterprise applications — I bring operator-level empathy to every codebase."
          />
        </Reveal>

        <div className="relative">
          <div
            className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/40 via-violet-500/40 to-transparent"
            aria-hidden
          />

          <ul className="space-y-10">
            {roles.map((role, idx) => {
              const sideLeft = idx % 2 === 0;
              return (
                <Reveal key={role.company + role.period}>
                  <li className="relative md:grid md:grid-cols-2 md:gap-10">
                    <div className="hidden md:block" />
                    <span
                      className={`absolute left-4 md:left-1/2 -translate-x-1/2 mt-3 w-3 h-3 rounded-full ${
                        role.current
                          ? "bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]"
                          : "bg-cyan-400"
                      }`}
                    />
                    <div
                      className={`pl-10 md:pl-0 ${
                        sideLeft
                          ? "md:pr-10 md:text-right md:col-start-1"
                          : "md:pl-10 md:col-start-2"
                      }`}
                    >
                      <div className="glass rounded-2xl p-5 md:p-6 text-left">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {role.current && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 text-[10px] font-semibold tracking-wider uppercase">
                              Current
                            </span>
                          )}
                          <span className="text-xs text-slate-400">
                            {role.period}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-semibold text-slate-100">
                          {role.title}
                        </h3>
                        <div className="text-cyan-300 text-sm font-medium mb-3">
                          {role.company} · {role.location}
                        </div>
                        <ul className="space-y-1.5 text-sm text-slate-300 leading-relaxed">
                          {role.bullets.map((b) => (
                            <li key={b} className="flex gap-2">
                              <span className="text-cyan-400 mt-1.5 shrink-0">
                                ▸
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        {role.stack && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {role.stack.map((s) => (
                              <span
                                key={s}
                                className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
