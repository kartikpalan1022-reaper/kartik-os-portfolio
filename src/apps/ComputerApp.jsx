import { Cpu, GraduationCap, HardDrive, MapPin, Monitor, Sparkles, Wrench } from 'lucide-react';
import { education, profile, projects, skillGroups, technologies } from '../data/portfolio';
import { AppBody, Button, Card, Chip } from '../components/Ui';
import { useWM } from '../context/WindowManager';

export default function ComputerApp() {
  const { openApp } = useWM();

  const drives = [
    {
      key: 'skills',
      title: 'Local Disk (C:) — Skills',
      size: `${skillGroups.reduce((total, group) => total + group.items.length, 0)} entries`,
      action: () => openApp('skills'),
    },
    {
      key: 'projects',
      title: 'Work (D:) — Projects',
      size: `${projects.length} apps · 6 live`,
      action: () => openApp('projects'),
    },
    {
      key: 'resume',
      title: 'Documents (E:) — Resume',
      size: 'PDF ready',
      action: () => openApp('resume'),
    },
  ];

  return (
    <AppBody className="space-y-5">
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-black/5 bg-gradient-to-br from-accent/10 to-transparent p-4 dark:border-white/10">
        <img
          src={profile.photo}
          alt={`${profile.name} profile photo`}
          className="h-16 w-16 shrink-0 rounded-2xl object-cover object-top shadow-md ring-1 ring-black/10 dark:ring-white/15"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-accent dark:text-accent-light">
            KARTIK-PC · Windows 11 Portfolio
          </p>
          <h1 className="font-display text-xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="text-[13px] text-black/60 dark:text-white/60">
            {profile.role} · {profile.company}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-black/60 dark:text-white/60">
          <MapPin className="h-3.5 w-3.5" />
          {profile.location}
        </div>
      </div>

      <section aria-labelledby="drives-title">
        <h2 id="drives-title" className="mb-3 text-[13px] font-semibold">
          Devices and drives
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {drives.map((drive) => (
            <button
              key={drive.key}
              type="button"
              onClick={drive.action}
              className="group rounded-xl border border-black/5 bg-black/[0.02] p-3 text-left transition-all hover:border-accent/40 hover:bg-accent/[0.06] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="mb-2 flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-accent dark:text-accent-light" />
                <span className="text-[12.5px] font-semibold leading-tight">{drive.title}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-accent to-accent-light" />
              </div>
              <p className="mt-1.5 text-[11px] text-black/50 dark:text-white/50">{drive.size}</p>
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center gap-2">
            <Cpu className="h-4 w-4 text-accent dark:text-accent-light" />
            <h2 className="text-[13px] font-semibold">Technical skills</h2>
          </div>
          <div className="space-y-3">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45 dark:text-white/45">
                  {group.title}
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {group.items.slice(0, 4).map((item) => (
                    <Chip key={item.name}>{item.name}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="mt-3 px-0 text-accent dark:text-accent-light" onClick={() => openApp('skills')}>
            Open Skills app →
          </Button>
        </Card>

        <div className="space-y-4">
          <Card>
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-accent dark:text-accent-light" />
              <h2 className="text-[13px] font-semibold">Education</h2>
            </div>
            <ul className="space-y-3">
              {education.map((item) => (
                <li key={item.school}>
                  <p className="text-[12.5px] font-semibold">{item.degree}</p>
                  <p className="text-[11.5px] text-black/55 dark:text-white/55">
                    {item.school} · {item.period}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-black/50 dark:text-white/50">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className="mb-3 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-accent dark:text-accent-light" />
              <h2 className="text-[13px] font-semibold">Technologies</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {technologies.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-3 bg-white/60 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2 text-[12px] text-black/60 dark:text-white/60">
          <Monitor className="h-4 w-4" />
          Display: Fluent UI · 1440 × 900 · 100% scale
        </div>
        <div className="flex items-center gap-2 text-[12px] text-black/60 dark:text-white/60">
          <Sparkles className="h-4 w-4" />
          Built with React, Vite and Tailwind CSS
        </div>
      </Card>
    </AppBody>
  );
}
