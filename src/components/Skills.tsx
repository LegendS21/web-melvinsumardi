"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "Languages",
    icon: "🧠",
    items: ["JavaScript", "TypeScript", "Go", "SQL"],
  },
  {
    title: "Frontend",
    icon: "🎨",
    items: [
      "React",
      "Next.js",
      "Vue",
      "React Native",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "Apollo Client",
      "HTML & CSS",
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    items: [
      "Node.js",
      "Express",
      "Sequelize",
      "GraphQL",
      "Apollo Server",
      "REST API",
      "Golang (Gin, Echo, Gorm)",
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    items: ["PostgreSQL", "MSSQL", "MongoDB", "Redis"],
  },
  {
    title: "Testing",
    icon: "🧪",
    items: ["Jest", "SuperTest"],
  },
  {
    title: "DevOps & Cloud",
    icon: "☁️",
    items: ["Google Cloud Platform", "NiagaHoster", "Cloudflare", "Git"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Tech Stack"
            title="Tools I reach for to ship great software."
            description="A pragmatic toolkit spanning both the JavaScript and Go ecosystems — chosen to balance developer velocity with production reliability."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 60}>
              <div className="glass rounded-2xl p-5 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{g.icon}</span>
                  <h3 className="text-slate-100 font-semibold">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 overflow-hidden border-y border-white/5 py-4">
          <div className="flex whitespace-nowrap marquee-track gap-12 text-sm text-slate-400">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12 shrink-0">
                {[
                  "React",
                  "Next.js",
                  "Node.js",
                  "Express",
                  "Sequelize",
                  "PostgreSQL",
                  "MSSQL",
                  "MongoDB",
                  "Redis",
                  "GraphQL",
                  "Apollo",
                  "Golang",
                  "Gin",
                  "Echo",
                  "Gorm",
                  "Tailwind",
                  "Vite",
                  "MUI",
                  "Jest",
                  "GCP",
                  "Cloudflare",
                ].map((t) => (
                  <span key={t} className="tracking-wider">
                    ✦ {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
