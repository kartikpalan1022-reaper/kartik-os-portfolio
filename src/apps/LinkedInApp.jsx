import { ArrowUpRight, Briefcase, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { education, profile, resume } from '../data/portfolio';
import { AppBody, Button, Card, SectionTitle } from '../components/Ui';

export default function LinkedInApp() {
  const study = education[0];

  return (
    <AppBody className="space-y-5">
      <div className="overflow-hidden rounded-xl border border-black/5 dark:border-white/10">
        <div className="h-20 bg-gradient-to-r from-[#0a66c2] via-[#0077b5] to-[#0f9bd7]" />
        <div className="-mt-10 flex flex-wrap items-end gap-x-4 gap-y-3 px-4 pb-4">
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-20 w-20 shrink-0 rounded-xl object-cover object-top ring-4 ring-white dark:ring-[#202024]"
          />
          <div className="min-w-0 flex-1 basis-[180px]">
            <h1 className="font-display text-xl font-semibold tracking-tight">{profile.name}</h1>
            <p className="text-[13px] text-black/60 dark:text-white/60">{profile.role}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-black/55 dark:text-white/55">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {profile.location}
            </p>
          </div>
          <Button
            as="a"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto"
          >
            Open LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <section>
        <SectionTitle icon={Sparkles} title="About" subtitle="The short version" />
        <p className="-mt-1 text-[12.5px] leading-relaxed text-black/70 dark:text-white/70">
          {profile.summary}
        </p>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <div className="mb-2 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-[#0a66c2] dark:text-[#6cb4f0]" />
            <p className="text-[12px] font-semibold">Open to work</p>
          </div>
          <ul className="space-y-1 text-[11.5px] leading-relaxed text-black/65 dark:text-white/65">
            <li>Full-stack developer roles</li>
            <li>Internships in web development</li>
            <li>Remote or Mumbai</li>
          </ul>
        </Card>

        <Card>
          <div className="mb-2 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-[#0a66c2] dark:text-[#6cb4f0]" />
            <p className="text-[12px] font-semibold">Education</p>
          </div>
          <p className="text-[12px] font-medium">{study.degree}</p>
          <p className="text-[11.5px] text-black/55 dark:text-white/55">{study.school}</p>
          <p className="text-[11.5px] text-black/55 dark:text-white/55">{study.period}</p>
        </Card>
      </div>

      <Card>
        <p className="mb-2 text-[12px] font-semibold">Skills on my profile</p>
        <ul className="space-y-1">
          {resume.skills.slice(0, 4).map((line) => (
            <li key={line} className="text-[11.5px] leading-relaxed text-black/65 dark:text-white/65">
              {line}
            </li>
          ))}
        </ul>
      </Card>

      <div className="rounded-xl border border-black/5 bg-black/[0.025] p-4 text-[11.5px] leading-relaxed text-black/60 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/60">
        This is a profile card. The live profile, posts and connections are on LinkedIn.
        <Button
          as="a"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          variant="ghost"
          className="mt-1 h-8 px-0 text-accent dark:text-accent-light"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
          linkedin.com/in/kartik-palan
        </Button>
      </div>
    </AppBody>
  );
}
