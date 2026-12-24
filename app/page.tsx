"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Printer,
  Briefcase,
  GraduationCap,
  Code2,
  Terminal,
  Copy,
  Check,
  Sparkles,
  Languages,
  Award,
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

const HIGHLIGHTS = [
  { label: "Experience", value: "7+ Years" },
  { label: "Kafka Throughput", value: "~3M+ Msgs" },
  { label: "Infra Cost Savings", value: "15–20%" },
  { label: "Focus Areas", value: "Go & AI Infra" },
];

export default function Portfolio() {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...resumeData.skills.map((s) => s.category)],
    [],
  );

  const visibleSkills = useMemo(() => {
    if (selectedCategory === "All") return resumeData.skills;
    return resumeData.skills.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="resume-sheet min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-cyan-500/10 via-sky-500/5 to-transparent print:hidden" />

      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-semibold text-cyan-400"
          >
            <Terminal className="h-4 w-4" />
            <span>i5hekhar.github.io</span>
          </a>
          <nav className="flex items-center gap-5 text-sm text-slate-400">
            <a
              href="#experience"
              className="hidden sm:inline hover:text-slate-100 transition"
            >
              Experience
            </a>
            <a
              href="#skills"
              className="hidden sm:inline hover:text-slate-100 transition"
            >
              Skills
            </a>
            <a
              href="#education"
              className="hidden sm:inline hover:text-slate-100 transition"
            >
              Education
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/60 hover:text-cyan-300 transition"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </button>
          </nav>
        </div>
      </header>

      <div className="relative mx-auto max-w-5xl px-6 py-14 space-y-16 print:max-w-none print:px-0 print:py-0 print:space-y-6">
        {/* Hero Section */}
        <section className="resume-card rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 sm:p-8 shadow-xl shadow-black/20 print:rounded-none print:border-0 print:border-b print:p-0">
          <div className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between print:flex-row print:items-center print:gap-6">
            <div className="space-y-4 flex-1 print:space-y-2">
              <div className="resume-pill inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 print:text-[11px]">
                <Sparkles className="h-3.5 w-3.5 print:hidden" />
                Senior GoLang Engineer @ Optum (Since June 2025)
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl print:text-3xl print:text-slate-950">
                  {resumeData.name}
                </h1>
                <p className="mt-1.5 text-base sm:text-lg font-medium text-cyan-400 print:text-sm print:text-slate-700">
                  {resumeData.title}
                </p>
              </div>

              <p className="max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed print:text-xs print:text-slate-700">
                {resumeData.summary}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-slate-400 print:text-xs print:text-slate-700 print:gap-x-3">
                <a
                  href={`mailto:${resumeData.email}`}
                  className="flex items-center gap-1.5 hover:text-cyan-400 transition"
                >
                  <Mail className="h-4 w-4 text-cyan-400/80 print:text-slate-700" />
                  {resumeData.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded border border-slate-800 bg-slate-950/70 px-2 py-0.5 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition print:hidden"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
                <span className="flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-cyan-400/80 print:text-slate-700" />
                  {resumeData.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-cyan-400/80 print:text-slate-700" />
                  {resumeData.location}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 print:hidden">
                <a
                  href={resumeData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-200 hover:border-cyan-500/60 hover:text-cyan-300 transition"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-500 transition"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="mx-auto md:mx-0 shrink-0">
              <div className="relative h-36 w-36 sm:h-44 sm:w-44 rounded-2xl p-1 bg-gradient-to-br from-cyan-400/60 via-sky-500/30 to-slate-800 shadow-lg print:h-24 print:w-24 print:rounded-xl print:p-0 print:bg-none">
                {!imgError ? (
                  <img
                    src="/profile.jpg"
                    alt={`${resumeData.name} — profile photo`}
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-xl object-cover bg-slate-900 print:border print:border-slate-300"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-xl bg-slate-900 font-mono text-3xl font-bold text-cyan-400">
                    CP
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-4 print:mt-4 print:grid-cols-4 print:gap-2 print:pt-3">
            {HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="resume-card rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 print:rounded-md print:px-3 print:py-2"
              >
                <div className="font-mono text-lg font-bold text-white print:text-sm print:text-slate-950">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 print:text-[11px] print:text-slate-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="space-y-6 print:space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 print:border-slate-300 print:pb-1.5">
            <Briefcase className="h-5 w-5 text-cyan-400 print:h-4 print:w-4 print:text-slate-900" />
            <h2 className="text-2xl font-semibold text-white print:text-lg print:text-slate-950">
              Work Experience
            </h2>
          </div>

          <div className="space-y-6 print:space-y-3">
            {resumeData.experience.map((job, idx) => (
              <article
                key={`${job.company}-${job.period}`}
                className="resume-card rounded-2xl border border-slate-800/80 bg-slate-900/30 p-6 transition hover:border-slate-700 print:rounded-lg print:p-3.5"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-white print:text-sm print:text-slate-950">
                        {job.role}{" "}
                        <span className="text-cyan-400 print:text-slate-800">
                          @ {job.company}
                        </span>
                      </h3>
                      {idx === 0 && (
                        <span className="resume-pill rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 print:text-[11px] print:text-slate-600">
                      {job.location}
                    </p>
                  </div>
                  <span className="resume-pill w-fit rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-300 print:text-[11px]">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-4 list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed print:mt-2 print:space-y-1 print:text-xs print:text-slate-800">
                  {job.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2 print:mt-2 print:gap-1.5">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="resume-pill rounded-md border border-cyan-500/20 bg-cyan-500/5 px-2.5 py-0.5 font-mono text-xs text-cyan-300 print:text-[10px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="resume-avoid-break space-y-6 print:space-y-3"
        >
          <div className="flex flex-col gap-3 border-b border-slate-800 pb-3 sm:flex-row sm:items-center sm:justify-between print:border-slate-300 print:pb-1.5">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-cyan-400 print:h-4 print:w-4 print:text-slate-900" />
              <h2 className="text-2xl font-semibold text-white print:text-lg print:text-slate-950">
                Technical Skills
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 print:hidden">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    selectedCategory === cat
                      ? "bg-cyan-500 text-slate-950"
                      : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 print:gap-2.5">
            {visibleSkills.map((group) => (
              <div
                key={group.category}
                className="resume-card rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-3 print:rounded-lg print:p-3 print:space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-cyan-400 print:text-xs print:text-slate-900">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2 print:gap-1">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="resume-pill rounded-md bg-slate-800/90 px-2.5 py-1 text-xs text-slate-200 print:text-[10px] print:px-1.5 print:py-0.5"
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
        <section
          id="education"
          className="resume-avoid-break grid gap-10 md:grid-cols-2 print:grid-cols-2 print:gap-4"
        >
          <div className="space-y-4 print:space-y-2">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 print:border-slate-300 print:pb-1.5">
              <GraduationCap className="h-5 w-5 text-cyan-400 print:h-4 print:w-4 print:text-slate-900" />
              <h2 className="text-2xl font-semibold text-white print:text-lg print:text-slate-950">
                Education
              </h2>
            </div>
            <div className="space-y-3 print:space-y-2">
              {resumeData.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="resume-card rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1 print:rounded-lg print:p-3"
                >
                  <h3 className="text-sm font-medium text-white print:text-xs print:text-slate-950">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-slate-400 print:text-[11px] print:text-slate-600">
                    {edu.school}
                  </p>
                  <p className="pt-1 font-mono text-xs text-cyan-400 print:text-[11px] print:text-slate-800">
                    {edu.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 print:space-y-2">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 print:border-slate-300 print:pb-1.5">
              <Award className="h-5 w-5 text-cyan-400 print:h-4 print:w-4 print:text-slate-900" />
              <h2 className="text-2xl font-semibold text-white print:text-lg print:text-slate-950">
                Internships & Languages
              </h2>
            </div>
            <div className="space-y-3 print:space-y-2">
              {resumeData.internships.map((intern) => (
                <div
                  key={intern.company}
                  className="resume-card rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1 print:rounded-lg print:p-3"
                >
                  <h3 className="text-sm font-medium text-white print:text-xs print:text-slate-950">
                    {intern.role}
                  </h3>
                  <p className="text-xs text-slate-400 print:text-[11px] print:text-slate-600">
                    {intern.company} • {intern.location}
                  </p>
                  <p className="pt-1 font-mono text-xs text-cyan-400 print:text-[11px] print:text-slate-800">
                    {intern.period}
                  </p>
                </div>
              ))}
              <div className="resume-card flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3 text-xs text-slate-300 print:rounded-lg print:p-3 print:text-slate-800">
                <Languages className="h-4 w-4 text-cyan-400 shrink-0 print:text-slate-900" />
                <span>English (Fluent) • Hindi (Native Proficiency)</span>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500 print:border-slate-300 print:pt-3 print:text-[11px] print:text-slate-600">
          © {resumeData.name}. Built with Next.js & Tailwind CSS.
        </footer>
      </div>
    </main>
  );
}
