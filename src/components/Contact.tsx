"use client";

import { FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const channels = [
  {
    icon: <FaEnvelope className="text-xl" />,
    label: "Email",
    value: "melvinsumardi21@gmail.com",
    href: "mailto:melvinsumardi21@gmail.com",
  },
  {
    icon: <FaWhatsapp className="text-xl" />,
    label: "WhatsApp",
    value: "+62 813-5002-1396",
    href: "https://wa.me/+6281350021396",
  },
  {
    icon: <FaLinkedin className="text-xl" />,
    label: "LinkedIn",
    value: "melvin-sumardi",
    href: "https://www.linkedin.com/in/melvin-sumardi-2b1a74206/",
  },
  {
    icon: <FaGithub className="text-xl" />,
    label: "GitHub",
    value: "LegendS21",
    href: "https://github.com/LegendS21",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-8 md:p-14 glass">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl" />

          <Reveal>
            <SectionHeading
              eyebrow="Get in touch"
              title="Let's build something that ships."
              description="Open to full-time, contract, and freelance opportunities — especially full-stack roles working on enterprise systems, internal tools, or product engineering."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl px-5 py-4 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-400/40 transition-all"
              >
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-200">
                  {c.icon}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                    {c.label}
                  </span>
                  <span className="block text-slate-100 font-medium truncate">
                    {c.value}
                  </span>
                </span>
                <span className="text-slate-400 group-hover:text-cyan-300 transition-colors">
                  →
                </span>
              </a>
            ))}
          </div>

          <div className="mt-8 text-center text-sm text-slate-400">
            Currently based in{" "}
            <span className="text-slate-200 font-medium">
              Tangerang, Indonesia
            </span>{" "}
            · Open to remote
          </div>
        </div>
      </div>
    </section>
  );
}
