import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Search, Sparkles, Star } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { AppBody, Button, Card, Chip, SectionTitle } from '../components/Ui';

export default function ProjectsApp() {
  const [query, setQuery] = useState('');

  const ordered = useMemo(
    () => [...projects].sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99)),
    []
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return ordered;
    return ordered.filter((project) =>
      [project.name, project.tagline, project.description, project.period, ...project.stack]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  }, [query, ordered]);

  return (
    <AppBody className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight">Projects</h1>
          <p className="mt-0.5 text-[13px] text-black/55 dark:text-white/55">
            Resume projects first, then more work. Every live link is open.
          </p>
        </div>
        <label className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-black/40 dark:text-white/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or tech"
            aria-label="Search projects"
            className="h-9 w-60 rounded-lg border border-black/10 bg-white/70 pl-8 pr-3 text-[12.5px] outline-none transition-colors placeholder:text-black/35 focus:border-accent dark:border-white/15 dark:bg-white/[0.06] dark:placeholder:text-white/35"
          />
        </label>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((project, index) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.04, 0.24) }}
            className="group flex flex-col rounded-xl border border-black/5 bg-white/60 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="flex items-start gap-3 p-4 pb-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-accent/15 to-accent-light/20 text-accent dark:text-accent-light">
                {project.priority <= 3 ? <Star className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-[14px] font-semibold">{project.name}</h2>
                  {project.priority <= 3 ? (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
                      Resume
                    </span>
                  ) : null}
                  <span className="text-[10.5px] text-black/40 dark:text-white/40">{project.period ?? project.year}</span>
                </div>
                <p className="text-[12px] text-black/55 dark:text-white/55">{project.tagline}</p>
              </div>
            </div>

            <p className="px-4 text-[12px] leading-relaxed text-black/65 dark:text-white/65">{project.description}</p>

            <ul className="mt-2.5 space-y-1 px-4">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-[11.5px] text-black/55 dark:text-white/55">
                  <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-accent dark:bg-accent-light" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-1.5 px-4">
              {project.stack.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-2 px-4 pb-4 pt-3">
              {project.github ? (
                <Button
                  as="a"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  className="h-8 px-2.5 text-[11.5px]"
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </Button>
              ) : null}
              {project.demo ? (
                <Button
                  as="a"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="h-8 px-2.5 text-[11.5px]"
                >
                  Live demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              ) : (
                <span className="text-[11px] text-black/40 dark:text-white/40">Code on request</span>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="py-10 text-center">
          <p className="text-[13px] font-medium">No project matches “{query}”.</p>
          <Button variant="ghost" className="mt-2" onClick={() => setQuery('')}>
            Clear search
          </Button>
        </Card>
      ) : null}

      <SectionTitle
        title="Want the source?"
        subtitle="The public repos are on GitHub, with the commits."
        right={
          <Button as="a" href={profile.github} target="_blank" rel="noreferrer" variant="secondary">
            <Github className="h-3.5 w-3.5" />
            Open GitHub
          </Button>
        }
      />
    </AppBody>
  );
}
