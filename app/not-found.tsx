import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Code2,
  GraduationCap,
  Terminal,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="resume-sheet relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-6 py-20 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Subtle top glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-cyan-500/10 via-sky-500/5 to-transparent print:hidden" />

      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-slate-800/90 bg-slate-900/50 p-8 text-center shadow-xl shadow-black/30 sm:p-10">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
          <Terminal className="h-3.5 w-3.5" />
          <span>HTTP 404 • route_not_found</span>
        </div>

        <h1 className="mt-6 font-mono text-6xl font-bold tracking-tight text-white sm:text-7xl">
          404
        </h1>

        <p className="mt-3 text-lg font-medium text-cyan-400">
          This endpoint doesn&apos;t exist in the service graph.
        </p>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          The page you requested may have moved or never existed. Head back to
          the main resume or jump straight to a section below.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Resume
          </Link>
          <a
            href="mailto:computershekhar@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300"
          >
            Contact Chandrashekhar
          </a>
        </div>

        <div className="mt-8 border-t border-slate-800/80 pt-6">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Quick Navigation
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
            <Link
              href="/#experience"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
              Experience
            </Link>
            <Link
              href="/#skills"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <Code2 className="h-3.5 w-3.5 text-cyan-400" />
              Skills
            </Link>
            <Link
              href="/#education"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
              Education
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
