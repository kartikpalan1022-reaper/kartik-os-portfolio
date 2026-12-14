import { Download, ExternalLink, FileDown, FileText, Github, Printer } from 'lucide-react';
import { profile, resume, projects } from '../data/portfolio';
import { AppBody, Button } from '../components/Ui';
import { downloadResume } from '../lib/resumeText';

const HEADING = 'mb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0b3c68]';

export default function ResumeApp() {
  const resumeProjects = projects.filter((project) => project.priority <= 3);

  return (
    <div className="flex h-full flex-col bg-black/[0.04] dark:bg-black/25">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 bg-white/70 px-4 py-2.5 dark:border-white/10 dark:bg-[#232327]">
        <div className="flex items-center gap-2 text-[12px] text-black/55 dark:text-white/55">
          <FileText className="h-4 w-4" />
          {profile.name.replace(/\s+/g, '-')}-Resume.txt · 2 pages
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="h-8" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </Button>
          <Button className="h-8" onClick={downloadResume}>
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
          <Button
            as="a"
            href="/Kartik-Palan-Resume.pdf"
            download="Kartik-Palan-Resume.pdf"
            variant="secondary"
            className="h-8"
          >
            <FileDown className="h-3.5 w-3.5" />
            PDF
          </Button>
        </div>
      </div>

      <AppBody className="bg-transparent">
        <article className="mx-auto max-w-[720px] overflow-hidden rounded-lg bg-white text-[#111] shadow-menu">
          <header className="flex items-start gap-4 border-b border-black/10 bg-gradient-to-br from-[#0b3c68] to-[#0078d4] px-8 py-6 text-white">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-20 w-20 shrink-0 rounded-lg object-cover object-top ring-2 ring-white/40"
            />
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-semibold tracking-tight">{profile.name}</h1>
              <p className="mt-0.5 text-[12px] text-white/85">
                {profile.location} · {profile.phone}
              </p>
              <p className="mt-1 text-[11.5px] text-white/80">{profile.email}</p>
              <p className="text-[11.5px] text-white/80">
                linkedin.com/in/kartik-palan · github.com/kartikpalan1022-reaper
              </p>
              <p className="text-[11.5px] text-white/80">
                {profile.portfolio.replace('https://', '')}
              </p>
            </div>
          </header>

          <div className="space-y-5 px-8 py-6">
            <section>
              <h2 className={HEADING}>Summary</h2>
              <p className="text-[12px] leading-relaxed text-black/75">{resume.summary}</p>
            </section>

            <section>
              <h2 className={HEADING}>Technical skills</h2>
              <ul className="space-y-0.5">
                {resume.skills.map((line) => (
                  <li key={line} className="text-[11.5px] leading-relaxed text-black/70">
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={HEADING}>Projects</h2>
              <div className="space-y-3.5">
                {resumeProjects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <p className="text-[12.5px] font-semibold">
                        {project.name} — {project.tagline}
                      </p>
                      <p className="text-[10.5px] font-medium text-black/50">{project.period}</p>
                    </div>
                    <p className="text-[11px] italic text-black/55">{project.stack.join(', ')}</p>
                    <ul className="mt-1 space-y-0.5">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-2 text-[11.5px] leading-relaxed text-black/70">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#0078d4]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#0b62a8] hover:underline"
                      >
                        Live demo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className={HEADING}>Achievements</h2>
              <ul className="space-y-0.5">
                {resume.achievements.map((item) => (
                  <li key={item} className="flex gap-2 text-[11.5px] leading-relaxed text-black/70">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#0078d4]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={HEADING}>Education</h2>
              <p className="text-[11.5px] leading-relaxed text-black/70">{resume.education}</p>
            </section>
          </div>
        </article>

        <div className="mx-auto mt-3 flex max-w-[720px] flex-wrap items-center justify-center gap-2 text-[11px] text-black/40 dark:text-white/40">
          <span>
            Download saves a text file. PDF saves the ready-made PDF. Print saves a PDF from this page.
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-accent dark:hover:text-accent-light"
          >
            <Github className="h-3 w-3" />
            GitHub
          </a>
        </div>
      </AppBody>
    </div>
  );
}
