import { ArrowUpRight, Code2, ExternalLink, Trophy } from 'lucide-react';
import { profile, resume, skillGroups } from '../data/portfolio';
import { AppBody, Button, Card, Chip } from '../components/Ui';

const handle = profile.leetcode.split('/u/')[1] ?? 'Kartik_Palan';
const languages = skillGroups.find((group) => group.id === 'languages');

export default function LeetCodeApp() {
  return (
    <AppBody className="space-y-5">
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-black/5 bg-gradient-to-br from-amber-500/10 to-transparent p-4 dark:border-white/10">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-sm">
          <Code2 className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            LeetCode profile
          </p>
          <h1 className="font-display text-xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="text-[13px] text-black/60 dark:text-white/60">@{handle}</p>
        </div>
        <Button as="a" href={profile.leetcode} target="_blank" rel="noreferrer">
          Open profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-500" />
            <p className="text-[12px] font-semibold">Problems solved</p>
          </div>
          <p className="mt-1 font-display text-2xl font-semibold text-amber-600 dark:text-amber-400">100+</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-black/60 dark:text-white/60">
            More than 100 problems across data structures and algorithms.
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-accent dark:text-accent-light" />
            <p className="text-[12px] font-semibold">Languages I use</p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(languages?.items ?? []).map((item) => (
              <Chip key={item.name}>{item.name}</Chip>
            ))}
          </div>
        </Card>
      </div>

      <Card className="space-y-2">
        <p className="text-[12px] font-semibold">What I practise</p>
        {resume.achievements.map((item) => (
          <p key={item} className="flex gap-2 text-[12px] leading-relaxed text-black/65 dark:text-white/65">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-500" />
            {item}
          </p>
        ))}
      </Card>

      <div className="rounded-xl border border-black/5 bg-black/[0.025] p-4 text-[11.5px] leading-relaxed text-black/60 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/60">
        The counters on this page come from my resume, not from a live LeetCode request. Open the profile
        for the current numbers.
        <Button
          as="a"
          href={profile.leetcode}
          target="_blank"
          rel="noreferrer"
          variant="ghost"
          className="mt-1 h-8 px-0 text-accent dark:text-accent-light"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          leetcode.com/u/{handle}
        </Button>
      </div>
    </AppBody>
  );
}
