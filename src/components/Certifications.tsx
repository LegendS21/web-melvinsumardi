"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const certs = [
  {
    issuer: "Hacktiv8",
    title: "Full Stack JavaScript Immersive Program",
    detail:
      "React, Redux, Vue, React Native, Node.js, Express, Sequelize, PostgreSQL, GraphQL, Apollo, MongoDB, Redis, REST API.",
    date: "November 2024",
  },
  {
    issuer: "Udemy",
    title: "Go: The Complete Developer's Guide (Golang)",
    detail: "Backend development with Go.",
    date: "November 2024",
  },
  {
    issuer: "HackerRank",
    title: "Problem Solving (Basic)",
    detail: "Algorithmic problem solving fundamentals.",
    date: "November 2024",
  },
  {
    issuer: "HackerRank",
    title: "JavaScript (Basic)",
    detail: "Core JavaScript proficiency.",
    date: "November 2024",
  },
  {
    issuer: "HackerRank",
    title: "SQL (Basic)",
    detail: "Relational database querying.",
    date: "November 2024",
  },
  {
    issuer: "HackerRank",
    title: "React (Basic)",
    detail: "Component-based UI development.",
    date: "November 2024",
  },
  {
    issuer: "HackerRank",
    title: "CSS (Basic)",
    detail: "Layouts, selectors, responsive design.",
    date: "November 2024",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Verified credentials."
            description="A combination of immersive bootcamp completion and independent skill verifications — all earned in 2024."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c, i) => (
            <Reveal key={c.title + c.issuer} delay={i * 40}>
              <div className="glass rounded-2xl p-5 h-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    {c.issuer}
                  </span>
                  <span className="text-[11px] text-slate-500">{c.date}</span>
                </div>
                <h3 className="text-slate-100 font-semibold mb-1">{c.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {c.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
