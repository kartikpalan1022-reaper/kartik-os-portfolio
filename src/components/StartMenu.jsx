import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  Clock3,
  FolderGit2,
  Monitor,
  Moon,
  Power,
  RotateCcw,
  Search,
  Sun,
  UserRound,
  X,
} from 'lucide-react';
import { APP_LIST, APPS } from '../apps/registry';
import { profile } from '../data/portfolio';
import { useWM } from '../context/WindowManager';
import { useSystem } from '../context/SystemContext';
import { AppTile } from './Ui';

const QUICK_ACTIONS = [
  { appId: 'projects', icon: FolderGit2, label: 'Projects', hint: '6 shipped apps' },
  { appId: 'resume', icon: Clock3, label: 'Resume', hint: 'Download ready' },
  { appId: 'about', icon: UserRound, label: 'About', hint: 'Profile and story' },
  { appId: 'computer', icon: Monitor, label: 'This PC', hint: 'Skills and education' },
];

export default function StartMenu({ open, onClose }) {
  const { openApp, windows } = useWM();
  const { theme, toggleTheme, restart, sleep, shutdown } = useSystem();
  const [query, setQuery] = useState('');
  const [powerOpen, setPowerOpen] = useState(false);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return APP_LIST;
    return APP_LIST.filter((app) => `${app.title} ${app.id}`.toLowerCase().includes(term));
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setPowerOpen(false);
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const id = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const launch = (appId) => {
    openApp(appId);
    onClose();
  };

  const recent = useMemo(() => {
    const seen = new Set();
    return [...windows]
      .sort((a, b) => b.openedAt - a.openedAt)
      .filter((w) => {
        if (seen.has(w.appId)) return false;
        seen.add(w.appId);
        return true;
      })
      .slice(0, 4)
      .map((w) => APPS[w.appId])
      .filter(Boolean);
  }, [windows]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <div className="fixed inset-0 z-[9400]" onPointerDown={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="acrylic fixed bottom-[58px] left-1/2 z-[9500] flex w-[600px] max-w-[calc(100vw-16px)] -translate-x-1/2 flex-col overflow-hidden rounded-xl shadow-fluent"
            role="dialog"
            aria-label="Start menu"
          >
            <div className="flex items-center justify-between px-5 pt-4">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-black/45 dark:text-white/45">
                Start
              </span>
              <button
                type="button"
                onClick={onClose}
                className="grid h-7 w-7 place-items-center rounded-md text-black/50 hover:bg-black/[0.06] dark:text-white/50 dark:hover:bg-white/10"
                aria-label="Close Start menu"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="px-5 pt-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-black/40 dark:text-white/40" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && results[0]) launch(results[0].id);
                    if (event.key === 'Escape') onClose();
                  }}
                  placeholder="Search apps and sections"
                  aria-label="Search apps and sections"
                  className="h-9 w-full rounded-lg border border-black/10 bg-white/75 pl-9 pr-3 text-[12.5px] outline-none transition-colors placeholder:text-black/35 focus:border-accent dark:border-white/15 dark:bg-white/[0.08] dark:placeholder:text-white/35"
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto scroll-thin px-5 py-3">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-[12px] font-semibold">Pinned</p>
                <button
                  type="button"
                  onClick={() => launch('projects')}
                  className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-black/60 hover:bg-black/[0.06] dark:text-white/60 dark:hover:bg-white/10"
                >
                  All apps
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>

              {results.length ? (
                <div className="grid grid-cols-3 gap-1 sm:grid-cols-4">
                  {results.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => launch(app.id)}
                      className="flex flex-col items-center gap-2 rounded-lg px-1.5 py-2.5 transition-colors hover:bg-black/[0.055] active:bg-black/[0.09] dark:hover:bg-white/[0.08] dark:active:bg-white/[0.12]"
                    >
                      <AppTile app={app} size="md" />
                      <span className="line-clamp-2 text-center text-[11px] font-medium leading-tight">{app.title}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="px-1 py-8 text-center text-[12px] text-black/45 dark:text-white/45">
                  No app matches “{query}”.
                </p>
              )}

              <div className="mt-4 rounded-lg bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                <p className="mb-1.5 px-1 text-[12px] font-semibold">Recommended</p>
                <div className="grid gap-0.5 sm:grid-cols-2">
                  {(recent.length ? recent : QUICK_ACTIONS.map((action) => APPS[action.appId]).filter(Boolean)).map((app) => (
                    <button
                      key={`recent-${app.id}`}
                      type="button"
                      onClick={() => launch(app.id)}
                      className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                    >
                      <AppTile app={app} size="sm" />
                      <span className="min-w-0">
                        <span className="block truncate text-[11.5px] font-medium">{app.title}</span>
                        <span className="block truncate text-[10.5px] text-black/45 dark:text-white/45">
                          {recent.length ? 'Recently opened' : QUICK_ACTIONS.find((a) => a.appId === app.id)?.hint}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-black/[0.07] bg-white/40 px-4 py-2.5 dark:border-white/10 dark:bg-black/20">
              <button
                type="button"
                onClick={() => launch('about')}
                className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10"
              >
                <img
                  src={profile.photo}
                  alt=""
                  className="h-8 w-8 rounded-full object-cover object-top ring-1 ring-black/10 dark:ring-white/20"
                />
                <span>
                  <span className="block text-[12px] font-semibold leading-tight">{profile.name}</span>
                  <span className="block text-[10.5px] text-black/50 dark:text-white/50">Local account</span>
                </span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="grid h-8 w-8 place-items-center rounded-md text-black/70 transition-colors hover:bg-black/[0.06] dark:text-white/75 dark:hover:bg-white/10"
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setPowerOpen((value) => !value)}
                    className={`grid h-8 w-8 place-items-center rounded-md transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10 ${
                      powerOpen ? 'bg-black/[0.08] dark:bg-white/15' : ''
                    }`}
                    aria-label="Power options"
                    aria-expanded={powerOpen}
                    title="Power"
                  >
                    <Power className="h-4 w-4" />
                  </button>

                  <AnimatePresence>
                    {powerOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="menu-surface absolute bottom-11 right-0 w-48 border-black/10 bg-white/90 backdrop-blur-2xl dark:border-white/10 dark:bg-[#2a2a2e]/95"
                      >
                        <button type="button" className="menu-item" onClick={restart}>
                          <RotateCcw className="h-4 w-4 opacity-75" />
                          Restart
                        </button>
                        <button type="button" className="menu-item" onClick={sleep}>
                          <Moon className="h-4 w-4 opacity-75" />
                          Sleep
                        </button>
                        <button type="button" className="menu-item" onClick={shutdown}>
                          <Power className="h-4 w-4 opacity-75" />
                          Shut down
                        </button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
