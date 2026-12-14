import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, LayoutDashboard, Server, Sparkles, Wrench } from 'lucide-react';
import { skillGroups, technologies } from '../data/portfolio';
import { AppBody, Card, Chip, SectionTitle } from '../components/Ui';

const ICONS = {
  code: Code2,
  layout: LayoutDashboard,
  server: Server,
  database: Database,
  wrench: Wrench,
  sparkles: Sparkles,
};

export default function SkillsApp() {
  const [active, setActive] = useState('all');
  const groups = active === 'all' ? skillGroups : skillGroups.filter((group) => group.id === active);

  return (
    <AppBody className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight">Skills</h1>
        <p className="mt-0.5 text-[13px] text-black/60 dark:text-white/60">
          The tools I use in my work, grouped by area.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActive('all')}
          aria-pressed={active === 'all'}
          className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
            active === 'all'
              ? 'bg-accent text-white'
              : 'bg-black/[0.06] text-black/70 hover:bg-black/[0.1] dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15'
          }`}
        >
          All
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setActive(group.id)}
            aria-pressed={active === group.id}
            className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
              active === group.id
                ? 'bg-accent text-white'
                : 'bg-black/[0.06] text-black/70 hover:bg-black/[0.1] dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15'
            }`}
          >
            {group.title}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {groups.map((group) => {
          const Icon = ICONS[group.icon] ?? Code2;
          return (
            <motion.div key={group.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="h-full">
                <div className="mb-3 flex items-start gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent dark:bg-accent-light/15 dark:text-accent-light">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-[13px] font-semibold">{group.title}</h2>
                    <p className="text-[11.5px] text-black/55 dark:text-white/55">{group.blurb}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Chip key={item.name} className="text-[12px]">
                      {item.name}
                    </Chip>
                  ))}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <SectionTitle icon={Wrench} title="Toolbox" subtitle="Everything in daily rotation" />
      <div className="-mt-2 flex flex-wrap gap-1.5">
        {technologies.map((tech) => (
          <Chip key={tech} className="text-[12px]">
            {tech}
          </Chip>
        ))}
      </div>
    </AppBody>
  );
}
