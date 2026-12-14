import { ArrowUpRight, Code2, Github, MapPin } from 'lucide-react';
import { profile, repos } from '../data/portfolio';
import { AppBody, Button, Card } from '../components/Ui';

export default function GithubApp() {
  return (
    <AppBody className="space-y-5">
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-black/5 bg-black/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-neutral-700 to-black text-white">
          <Github className="h-8 w-8" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-lg font-semibold tracking-tight">{profile.name}</h1>
          <p className="text-[12.5px] text-black/55 dark:text-white/55">
            @{profile.handle} · {profile.role} · {profile.location}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11.5px] text-black/50 dark:text-white/50">
            <span className="inline-flex items-center gap-1">
              <Code2 className="h-3.5 w-3.5" />
              TypeScript and JavaScript
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              Mumbai, India
            </span>
          </div>
        </div>
        <Button as="a" href={profile.github} target="_blank" rel="noreferrer">
          <Github className="h-3.5 w-3.5" />
          Follow
        </Button>
      </div>

      <div>
        <h2 className="mb-2 text-[13px] font-semibold">Popular repositories</h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {repos.map((repo) => (
            <Card key={repo.name} className="flex flex-col justify-between bg-white/60 hover:border-accent/40 dark:bg-white/[0.03]">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.link}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-[12.5px] font-semibold text-accent hover:underline dark:text-accent-light"
                  >
                    {repo.name}
                  </a>
                  <span className="text-[10.5px] uppercase tracking-wide text-black/35 dark:text-white/35">
                    Public
                  </span>
                </div>
                <p className="mt-1 text-[11.5px] leading-relaxed text-black/55 dark:text-white/55">{repo.description}</p>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-black/50 dark:text-white/50">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: repo.languageColor }} />
                {repo.language}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-4 dark:border-white/10">
        <p className="text-[11.5px] text-black/50 dark:text-white/50">
          All projects, commits and notes are public.
        </p>
        <Button as="a" href={profile.github} target="_blank" rel="noreferrer" variant="secondary">
          View profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </AppBody>
  );
}
