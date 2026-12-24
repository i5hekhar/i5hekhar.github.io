"use client";

import {
  Mail,
  MapPin,
  Phone,
  Printer,
  Briefcase,
  GraduationCap,
  Code2,
  Terminal,
} from "lucide-react";
import { resumeData } from "@/data/resume";

const GithubIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-semibold text-cyan-400"
          >
            <Terminal className="h-4 w-4" />
            <span>i5hekhar.go</span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-slate-400">
            <a href="#experience" className="hover:text-slate-100 transition">
              Experience
            </a>
            <a href="#skills" className="hover:text-slate-100 transition">
              Skills
            </a>
            <a href="#education" className="hover:text-slate-100 transition">
              Education
            </a>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-16 space-y-20">
        {/* Hero Section */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            Currently Senior GoLang Engineer @ Publicis Sapient
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {resumeData.name}
            </h1>
            <p className="mt-2 text-lg text-cyan-400 font-medium">
              {resumeData.title}
            </p>
          </div>
          <p className="max-w-3xl text-slate-400 leading-relaxed">
            {resumeData.summary}
          </p>

          <div className="flex flex-wrap gap-4 pt-2 text-sm text-slate-400">
            <a
              href={`mailto:${resumeData.email}`}
              className="flex items-center gap-1.5 hover:text-cyan-400 transition"
            >
              <Mail className="h-4 w-4" /> {resumeData.email}
            </a>
            <span className="flex items-center gap-1.5">
              <Phone className="h-4 w-4" /> {resumeData.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {resumeData.location}
            </span>
          </div>

          <div className="flex gap-3 pt-2">
            <a
              href={resumeData.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-4 py-2 text-sm font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href={resumeData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-500 transition"
            >
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="space-y-8">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Briefcase className="h-5 w-5 text-cyan-400" />
            <h2 className="text-2xl font-semibold text-white">
              Work Experience
            </h2>
          </div>

          <div className="space-y-10">
            {resumeData.experience.map((job, idx) => (
              <div
                key={idx}
                className="relative border-l-2 border-slate-800 pl-6 space-y-3"
              >
                <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-cyan-500 ring-4 ring-slate-950" />
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {job.role}{" "}
                      <span className="text-cyan-400">@ {job.company}</span>
                    </h3>
                    <p className="text-xs text-slate-500">{job.location}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800 w-fit">
                    {job.period}
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-300 leading-relaxed">
                  {job.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-1">
                  {job.tech.map((t, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-slate-900 border border-slate-800 px-2 py-0.5 font-mono text-xs text-cyan-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Code2 className="h-5 w-5 text-cyan-400" />
            <h2 className="text-2xl font-semibold text-white">
              Technical Skills
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resumeData.skills.map((group, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-3"
              >
                <h3 className="text-sm font-semibold text-cyan-400">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, i) => (
                    <span
                      key={i}
                      className="rounded bg-slate-800/80 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Internships */}
        <section id="education" className="grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <GraduationCap className="h-5 w-5 text-cyan-400" />
              <h2 className="text-2xl font-semibold text-white">Education</h2>
            </div>
            <div className="space-y-4">
              {resumeData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1"
                >
                  <h3 className="font-medium text-white text-sm">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-slate-400">{edu.school}</p>
                  <p className="text-xs font-mono text-cyan-400 pt-1">
                    {edu.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Briefcase className="h-5 w-5 text-cyan-400" />
              <h2 className="text-2xl font-semibold text-white">Internships</h2>
            </div>
            <div className="space-y-4">
              {resumeData.internships.map((intern, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1"
                >
                  <h3 className="font-medium text-white text-sm">
                    {intern.role}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {intern.company} • {intern.location}
                  </p>
                  <p className="text-xs font-mono text-cyan-400 pt-1">
                    {intern.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          © {} {resumeData.name}. Built with Next.js & Tailwind CSS.
        </footer>
      </div>
    </main>
  );
}
