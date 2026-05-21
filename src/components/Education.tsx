"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const items = [
  {
    school: "Hacktiv8",
    location: "Tangerang, Indonesia",
    program: "Full Stack JavaScript Immersive Program",
    period: "22 July 2024 — 8 November 2024",
    note: "Graduated on-track without repeats. Capstone shipped to production.",
  },
  {
    school: "Universitas Widya Cipta Dharma",
    location: "Samarinda, Indonesia",
    program: "Bachelor of Information Technology",
    period: "2016 — October 2023",
    note: "GPA 3.36 / 4.00",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="How I learned to build."
          />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {items.map((e, i) => (
            <Reveal key={e.school} delay={i * 80}>
              <div className="glass rounded-2xl p-6 h-full">
                <div className="text-xs text-slate-400 mb-2">{e.period}</div>
                <h3 className="text-xl font-semibold text-slate-100">
                  {e.school}
                </h3>
                <div className="text-cyan-300 text-sm font-medium mb-3">
                  {e.location}
                </div>
                <p className="text-slate-300">{e.program}</p>
                <p className="text-sm text-slate-400 mt-2">{e.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
