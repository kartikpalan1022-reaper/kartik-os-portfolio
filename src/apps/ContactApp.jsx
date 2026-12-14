import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/portfolio';
import { AppBody, Button, Card, Chip } from '../components/Ui';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{3,}$/;

export default function ContactApp() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSent(false);
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) nextErrors.message = 'Please write at least 10 characters.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const inputClass =
    'w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 text-[12.5px] outline-none transition-colors placeholder:text-black/35 focus:border-accent dark:border-white/15 dark:bg-white/[0.06] dark:placeholder:text-white/35';

  return (
    <AppBody className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight">Contact</h1>
        <p className="mt-0.5 text-[13px] text-black/55 dark:text-white/55">
          Send a message or use a direct link. I reply within a day.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-3">
          <Card>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent dark:text-accent-light" />
              <p className="text-[12px] font-semibold">Email</p>
            </div>
            <p className="mt-1 break-all text-[12px] text-black/65 dark:text-white/65">{profile.email}</p>
            <div className="mt-2 flex gap-2">
              <Button as="a" href={`mailto:${profile.email}`} className="h-8 px-2.5 text-[11.5px]">
                <Send className="h-3.5 w-3.5" />
                Write
              </Button>
              <Button variant="secondary" className="h-8 px-2.5 text-[11.5px]" onClick={copyEmail}>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent dark:text-accent-light" />
              <p className="text-[12px] font-semibold">Location</p>
            </div>
            <p className="mt-1 text-[12px] text-black/65 dark:text-white/65">
              {profile.location} · Remote friendly · IST (UTC+5:30)
            </p>
          </Card>

          <div className="grid gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-black/5 bg-black/[0.02] px-3 py-2.5 transition-colors hover:border-accent/40 hover:bg-accent/[0.06] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <Github className="h-4 w-4" />
              <span className="text-[12px] font-medium">GitHub</span>
              <span className="ml-auto text-[11px] text-black/45 dark:text-white/45">@{profile.handle}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-black/5 bg-black/[0.02] px-3 py-2.5 transition-colors hover:border-accent/40 hover:bg-accent/[0.06] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <Linkedin className="h-4 w-4" />
              <span className="text-[12px] font-medium">LinkedIn</span>
              <span className="ml-auto text-[11px] text-black/45 dark:text-white/45">Connect</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Chip>Open to full-time</Chip>
            <Chip>Freelance</Chip>
            <Chip>Remote</Chip>
          </div>
        </div>

        <Card as="form" onSubmit={submit} className="space-y-3" noValidate>
          <div>
            <label htmlFor="contact-name" className="mb-1 block text-[11.5px] font-semibold">
              Your name
            </label>
            <input
              id="contact-name"
              value={form.name}
              onChange={update('name')}
              placeholder="Ada Lovelace"
              className={inputClass}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <p className="mt-1 text-[11px] text-red-500">{errors.name}</p> : null}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1 block text-[11.5px] font-semibold">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@company.com"
              className={inputClass}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <p className="mt-1 text-[11px] text-red-500">{errors.email}</p> : null}
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block text-[11.5px] font-semibold">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={form.message}
              onChange={update('message')}
              placeholder="Tell me about the role or project…"
              className={`${inputClass} resize-none`}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <p className="mt-1 text-[11px] text-red-500">{errors.message}</p> : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">
              <Send className="h-3.5 w-3.5" />
              Send message
            </Button>
            <p className="text-[11px] text-black/45 dark:text-white/45">
              This opens your mail app with the message ready.
            </p>
          </div>

          {sent ? (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11.5px] text-emerald-700 dark:text-emerald-300">
              <Check className="h-3.5 w-3.5" />
              Your mail app should open now. If not, write to {profile.email}.
            </div>
          ) : null}
        </Card>
      </div>
    </AppBody>
  );
}
