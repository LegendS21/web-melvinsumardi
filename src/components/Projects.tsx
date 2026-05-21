"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Project {
  title: string;
  company?: string;
  blurb: string;
  features: string[];
  stack: string[];
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "eValidation Master Plan",
    company: "PT LAPI Laboratories",
    featured: true,
    blurb:
      "Enterprise web application for managing pharmaceutical plant validation — supporting GMP-compliant qualification of equipment and processes.",
    features: [
      "Multi-level approval workflow",
      "Equipment qualification (IQ/OQ/PQ)",
      "Process validation tracking",
      "Audit trails & email notifications",
    ],
    stack: ["React", "Node.js", "Express", "Sequelize", "MSSQL", "PostgreSQL"],
  },
  {
    title: "ePelatihan",
    company: "PT LAPI Laboratories",
    featured: true,
    blurb:
      "Employee training management platform — from session scheduling and attendance to post-training evaluation and reporting.",
    features: [
      "Approval workflow & audit trail",
      "Attendance list management",
      "Evaluation module",
      "Automated email notifications",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "MSSQL", "Sequelize"],
  },
  {
    title: "NextKlinik",
    blurb:
      "Full-stack clinic management system built on the Next.js App Router with end-to-end TypeScript.",
    features: [
      "Patient & appointment management",
      "Server actions & route handlers",
      "Tailwind UI",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "MongoDB"],
  },
  {
    title: "EcoTravel",
    blurb:
      "Travel-planning platform (team project) integrating AI-generated itineraries and online payments.",
    features: ["AI itinerary suggestions", "PayPal checkout", "Auth & profiles"],
    stack: ["Next.js", "TypeScript", "MongoDB", "OpenAI", "PayPal"],
  },
  {
    title: "HackIg (Mobile)",
    blurb:
      "Instagram-style mobile app with social features and QR code scanning, built on Expo + Apollo + GraphQL.",
    features: ["Social feed", "QR scanner", "GraphQL API"],
    stack: ["React Native", "Apollo", "GraphQL", "MongoDB"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects that solve real business problems."
            description="A mix of production systems shipped at PT LAPI Laboratories and Hacktiv8 capstone projects. Every project below was scoped, built, and delivered end-to-end."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <article
                className={`group relative glass rounded-2xl p-6 h-full overflow-hidden transition-transform hover:-translate-y-1 ${
                  p.featured ? "md:col-span-1" : ""
                }`}
              >
                {p.featured && (
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/30 text-[10px] font-semibold tracking-wider uppercase text-cyan-200">
                    Production
                  </div>
                )}
                <div className="text-xs uppercase tracking-widest text-slate-500 mb-1">
                  {p.company ?? "Hacktiv8 Project"}
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-100 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {p.blurb}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-br from-cyan-400 to-violet-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div
                  className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(34,211,238,0.08), transparent 40%)",
                  }}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
