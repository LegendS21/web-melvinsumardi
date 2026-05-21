export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-slate-500">
        <p>
          © {new Date().getFullYear()} Melvin Sumardi. Built with{" "}
          <span className="text-cyan-400">Next.js</span> &amp;{" "}
          <span className="text-violet-400">Tailwind CSS</span>.
        </p>
        <p>Designed and developed with care in Tangerang, ID.</p>
      </div>
    </footer>
  );
}
