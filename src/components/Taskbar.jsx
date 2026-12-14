import { useState } from 'react';
import { BatteryFull, Search, Volume2, Wifi } from 'lucide-react';
import { APPS, TASKBAR_PINNED } from '../apps/registry';
import { useWM } from '../context/WindowManager';
import { useSystem } from '../context/SystemContext';
import { useClock } from '../hooks/useMediaQuery';
import { AppTile } from './Ui';
import WinLogo from './WinLogo';
import QuickSettings from './QuickSettings';

export default function Taskbar({ startOpen, onToggleStart }) {
  const { windows, activeId, toggleAppWindow, minimizeAll } = useWM();
  const { align } = useSystem();
  const { time, date, fullDate } = useClock();
  const [quickOpen, setQuickOpen] = useState(false);

  const running = windows.map((win) => win.appId);
  const pinned = TASKBAR_PINNED.filter((appId) => APPS[appId]);
  const extras = running.filter((appId) => !pinned.includes(appId));

  const buttons = [
    ...pinned.map((appId) => ({ app: APPS[appId], win: windows.find((w) => w.appId === appId) })),
    ...extras.map((appId) => ({ app: APPS[appId], win: windows.find((w) => w.appId === appId) })),
  ];

  return (
    <>
      <footer
        className="absolute inset-x-0 bottom-0 z-[9000] h-12 border-t border-white/25 bg-[#f3f3f3]/80 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.07] dark:bg-[#1b1b1e]/85"
        role="toolbar"
        aria-label="Taskbar"
      >
        <div className="flex h-full items-center px-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-0.5">
            <div className={`flex min-w-0 items-center gap-0.5 ${align === 'center' ? 'flex-1 justify-center' : ''}`}>
              <button
                type="button"
                onClick={onToggleStart}
                aria-label="Start"
                aria-expanded={startOpen}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-md text-[#0b6fc4] transition-colors hover:bg-black/[0.07] active:scale-95 dark:text-[#4cc2ff] dark:hover:bg-white/10 ${
                  startOpen ? 'bg-black/[0.07] dark:bg-white/10' : ''
                }`}
              >
                <WinLogo className="h-[19px] w-[19px]" />
              </button>

              <button
                type="button"
                onClick={onToggleStart}
                aria-label="Search the portfolio"
                className="mr-1 hidden h-10 w-10 shrink-0 place-items-center rounded-md text-black/70 transition-colors hover:bg-black/[0.07] sm:grid dark:text-white/75 dark:hover:bg-white/10"
              >
                <Search className="h-[17px] w-[17px]" />
              </button>

              {buttons.map(({ app, win }) => {
                const isActive = win && win.id === activeId && !win.minimized;
                const isRunning = Boolean(win) && !win.minimized;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => toggleAppWindow(app.id)}
                    aria-label={app.title}
                    aria-current={isActive ? 'true' : undefined}
                    title={app.title}
                    className={`group relative grid h-10 w-10 shrink-0 place-items-center rounded-md transition-colors ${
                      isActive ? 'bg-black/[0.08] dark:bg-white/[0.13]' : 'hover:bg-black/[0.06] dark:hover:bg-white/[0.09]'
                    }`}
                  >
                    <AppTile app={app} size="sm" />
                    <span
                      className={`absolute bottom-[3px] left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-accent transition-all dark:bg-[#4cc2ff] ${
                        isActive ? 'w-4' : isRunning || win ? 'w-1.5' : 'w-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setQuickOpen((value) => !value)}
                aria-label="Quick settings"
                className={`flex h-8 items-center gap-1.5 rounded-md px-1.5 text-black/70 transition-colors hover:bg-black/[0.07] sm:px-2 dark:text-white/80 dark:hover:bg-white/10 ${
                  quickOpen ? 'bg-black/[0.07] dark:bg-white/10' : ''
                }`}
                title="Wi-Fi, sound, battery"
              >
                <Wifi className="h-3.5 w-3.5" />
                <Volume2 className="hidden h-3.5 w-3.5 sm:block" />
                <BatteryFull className="h-4 w-4" />
              </button>

              <button
                type="button"
                title={fullDate}
                className="flex h-8 flex-col items-end justify-center rounded-md px-2 text-right leading-tight text-black/80 transition-colors hover:bg-black/[0.07] dark:text-white/85 dark:hover:bg-white/10"
              >
                <span className="text-[11.5px] font-medium tabular-nums">{time}</span>
                <span className="hidden text-[10.5px] tabular-nums text-black/55 sm:block dark:text-white/55">{date}</span>
              </button>

              <button
                type="button"
                onClick={minimizeAll}
                aria-label="Show desktop"
                title="Show desktop"
                className="group ml-0.5 flex h-9 items-center rounded-md px-1 hover:bg-black/[0.07] dark:hover:bg-white/10"
              >
                <span className="h-5 w-px bg-black/15 transition-colors group-hover:bg-black/30 dark:bg-white/20 dark:group-hover:bg-white/40" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <QuickSettings open={quickOpen} onClose={() => setQuickOpen(false)} />
    </>
  );
}
