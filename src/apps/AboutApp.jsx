import { ArrowUpRight, BadgeCheck, Github, GraduationCap, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { education, profile } from '../data/portfolio';
import { AppBody, Button, Card, SectionTitle } from '../components/Ui';
import { useWM } from '../context/WindowManager';

export default function AboutApp() {
  const { openApp } = useWM();

  return (
    <AppBody className="space-y-6">
      <section className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="relative w-28 shrink-0">
          <img
            src={profile.photo}
            alt={`${profile.name} profile photo`}
            className="h-28 w-28 rounded-2xl object-cover object-top shadow-lg ring-1 ring-black/10 dark:ring-white/15"
          />
          <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-white/60 bg-emerald-700 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm dark:border-white/15 dark:bg-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Available
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-0.5 text-[13.5px] font-medium text-accent dark:text-accent-light">{profile.role}</p>
          <p className="mt-2 text-[15px] font-medium leading-snug">{profile.headline}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-black/55 dark:text-white/55">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
            <a className="inline-flex items-center gap-1.5 hover:text-accent dark:hover:text-accent-light" href={`mailto:${profile.email}`}>
              <Mail className="h-3.5 w-3.5" />
              {profile.email}
            </a>
            <a className="inline-flex items-center gap-1.5 hover:text-accent dark:hover:text-accent-light" href={profile.github} target="_blank" rel="noreferrer">
              <Github className="h-3.5 w-3.5" />
              @{profile.handle}
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => openApp('projects')}>
              View projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
            <Button variant="secondary" onClick={() => openApp('contact')}>
              <Mail className="h-3.5 w-3.5" />
              Contact me
            </Button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {profile.stats.map((stat) => (
          <Card key={stat.label} className="text-center">
            <p className="font-display text-xl font-semibold text-accent dark:text-accent-light">{stat.value}</p>
            <p className="mt-0.5 text-[11.5px] text-black/55 dark:text-white/55">{stat.label}</p>
          </Card>
        ))}
      </section>

      <section>
        <SectionTitle icon={Sparkles} title="Profile" subtitle="What I do and how I work" />
        <div className="space-y-2.5 text-[13px] leading-relaxed text-black/70 dark:text-white/70">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle icon={BadgeCheck} title="What I bring" subtitle="Three things I focus on in every project" />
        <div className="grid gap-3 sm:grid-cols-3">
          {profile.highlights.map((item) => (
            <Card key={item.title}>
              <p className="text-[12.5px] font-semibold">{item.title}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-black/55 dark:text-white/55">{item.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle icon={GraduationCap} title="Education" subtitle="Study and achievements" />
        <ol className="relative space-y-4 border-l border-black/10 pl-4 dark:border-white/15">
          {education.map((item) => (
            <li key={item.school} className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-white dark:ring-[#202024]" />
              <p className="text-[12.5px] font-semibold">{item.degree}</p>
              <p className="text-[11.5px] text-black/55 dark:text-white/55">
                {item.school} · {item.period}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-black/50 dark:text-white/50">{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap gap-2 border-t border-black/5 pt-4 dark:border-white/10">
        <Button variant="secondary" as="a" href={profile.github} target="_blank" rel="noreferrer">
          <Github className="h-3.5 w-3.5" />
          GitHub
        </Button>
        <Button variant="secondary" as="a" href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin className="h-3.5 w-3.5" />
          LinkedIn
        </Button>
      </div>
    </AppBody>
  );
}
