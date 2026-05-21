"use client";

import Image from "next/image";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import photoprofile from "@/components/foto_lulus_hacktiv (1).jpg";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      <div className="aurora" aria-hidden />
      <div className="absolute inset-0 grid-bg" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Available for full-time & freelance opportunities
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5">
              Hi, I&apos;m{" "}
              <span className="gradient-text">Melvin Sumardi</span>
            </h1>

            <h2 className="text-xl md:text-2xl text-slate-300 font-medium mb-6">
              Full Stack Developer building enterprise-grade systems with{" "}
              <span className="text-cyan-400">React</span>,{" "}
              <span className="text-violet-400">Node.js</span> &{" "}
              <span className="text-pink-400">Go</span>
            </h2>

            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              Currently developing plant validation & training applications at{" "}
              <span className="text-slate-200 font-semibold">
                PT LAPI Laboratories
              </span>
              . I design RESTful APIs, build modern React UIs, and ship features
              that scale — from multi-level approval workflows to endpoints
              handling 10,000+ records without breaking a sweat.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold hover:shadow-[0_0_40px_rgba(34,211,238,0.45)] transition-shadow"
              >
                Let&apos;s Talk →
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-slate-200 font-medium hover:bg-white/5 transition-colors"
              >
                View Projects
              </a>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/LegendS21"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 grid place-items-center rounded-full glass text-slate-300 hover:text-white"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/melvin-sumardi-2b1a74206/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 grid place-items-center rounded-full glass text-slate-300 hover:text-white"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://wa.me/+6281350021396"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 grid place-items-center rounded-full glass text-slate-300 hover:text-white"
              >
                <FaWhatsapp />
              </a>
              <a
                href="mailto:melvinsumardi21@gmail.com"
                aria-label="Email"
                className="w-10 h-10 grid place-items-center rounded-full glass text-slate-300 hover:text-white"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="relative mx-auto lg:mx-0 lg:ml-auto">
            <div className="absolute -inset-6 bg-gradient-to-br from-cyan-500/30 via-violet-500/30 to-pink-500/30 rounded-[2rem] blur-2xl opacity-70" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[2rem] overflow-hidden border border-white/10 glass float">
              <Image
                src={photoprofile}
                alt="Melvin Sumardi"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 256px, 320px"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 px-4 py-3 rounded-2xl glass text-xs">
              <div className="text-slate-400">Currently</div>
              <div className="text-slate-100 font-semibold">
                Full Stack Dev · PT LAPI Labo
              </div>
            </div>
            <div className="absolute -top-4 -right-4 px-4 py-3 rounded-2xl glass text-xs">
              <div className="text-slate-400">Based in</div>
              <div className="text-slate-100 font-semibold">
                Tangerang, ID 🇮🇩
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
