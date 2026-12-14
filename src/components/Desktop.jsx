import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Image, Info, Monitor, Moon, RefreshCw, Settings, SortAsc, SquareTerminal, Sun } from 'lucide-react';
import { APPS, DESKTOP_ORDER } from '../apps/registry';
import { useWM } from '../context/WindowManager';
import { useSystem } from '../context/SystemContext';
import { useIsCompact } from '../hooks/useMediaQuery';
import ContextMenu from './ContextMenu';
import DesktopIcon from './DesktopIcon';
import StartMenu from './StartMenu';
import Taskbar from './Taskbar';
import Window from './Window';

export default function Desktop() {
  const { wallpaper, theme, toggleTheme, cycleWallpaper, brightness, setPhase } = useSystem();
  const { windows, openApp } = useWM();
  const compact = useIsCompact();

  const [startOpen, setStartOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [selected, setSelected] = useState(null);
  const [sortAlpha, setSortAlpha] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);

  const icons = useMemo(() => {
    const list = DESKTOP_ORDER.map((id) => APPS[id]).filter(Boolean);
    return sortAlpha ? [...list].sort((a, b) => a.title.localeCompare(b.title)) : list;
  }, [sortAlpha]);

  const refresh = useCallback(() => setRefreshToken((token) => token + 1), []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setStartOpen(false);
        setMenu(null);
      }
      if (event.key === 'F5') {
        event.preventDefault();
        refresh();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [refresh]);

  const menuItems = [
    { icon: SquareTerminal, label: 'Open Terminal', onClick: () => openApp('terminal') },
    { divider: true },
    { icon: RefreshCw, label: 'Refresh', hint: 'F5', onClick: refresh },
    { icon: SortAsc, label: sortAlpha ? 'Sort icons by default' : 'Sort icons A to Z', onClick: () => setSortAlpha((v) => !v) },
    { icon: Image, label: 'Next wallpaper', onClick: cycleWallpaper },
    {
      icon: theme === 'dark' ? Sun : Moon,
      label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
      onClick: toggleTheme,
    },
    { divider: true },
    { icon: Settings, label: 'Personalize', onClick: () => openApp('settings') },
    { icon: Monitor, label: 'My Computer', onClick: () => openApp('computer') },
    { icon: Info, label: 'About this portfolio', onClick: () => openApp('about') },
  ];

  return (
    <div
      className="relative h-full w-full overflow-hidden font-sans"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) {
          setSelected(null);
          setStartOpen(false);
        }
      }}
    >
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{ background: wallpaper.css }}
        onContextMenu={(event) => {
          event.preventDefault();
          setSelected(null);
          setStartOpen(false);
          setMenu({ x: event.clientX, y: event.clientY });
        }}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(255,255,255,0.06),transparent_60%)]" />

      <motion.div
        key={refreshToken}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className={`absolute inset-x-2 top-2 z-10 grid content-start justify-start gap-0.5 bottom-16 ${
          compact ? 'grid-cols-4 sm:grid-cols-6' : 'grid-flow-col grid-rows-6'
        }`}
      >
        {icons.map((app) => (
          <DesktopIcon
            key={app.id}
            app={app}
            compact={compact}
            selected={selected === app.id}
            onSelect={() => setSelected(app.id)}
            onOpen={() => {
              setSelected(null);
              openApp(app.id);
            }}
          />
        ))}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-20 isolate">
        <AnimatePresence>
          {windows.map((win) =>
            win.minimized ? null : <Window key={win.id} win={win} />
          )}
        </AnimatePresence>
      </div>

      <p className="pointer-events-none absolute bottom-[54px] right-3 z-10 hidden select-none text-right text-[10.5px] leading-tight text-white/45 sm:block">
        KartikOS · Windows 11 inspired portfolio
        <br />
        Build 2026.12 — Fluent edition
      </p>

      <div
        className="pointer-events-none absolute inset-0 z-[8950] bg-black transition-opacity duration-200"
        style={{ opacity: ((100 - brightness) / 100) * 0.75 }}
        aria-hidden="true"
      />

      <Taskbar startOpen={startOpen} onToggleStart={() => setStartOpen((open) => !open)} />

      <StartMenu open={startOpen} onClose={() => setStartOpen(false)} />

      {menu ? (
        <ContextMenu x={menu.x} y={menu.y} items={menuItems} onClose={() => setMenu(null)} />
      ) : null}

      <button
        type="button"
        onClick={() => setPhase('desktop')}
        className="sr-only"
      >
        Continue to desktop
      </button>
    </div>
  );
}
