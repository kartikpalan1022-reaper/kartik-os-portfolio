import { Check, Monitor, Moon, Palette, PanelBottom, Sun, Volume2 } from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { AppBody, Card } from '../components/Ui';

export default function SettingsApp() {
  const { theme, setTheme, wallpapers, wallpaperId, setWallpaperId, align, setAlign, brightness, setBrightness } =
    useSystem();

  return (
    <AppBody className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight">Personalization</h1>
        <p className="mt-0.5 text-[13px] text-black/55 dark:text-white/55">
          Change the background, colors and taskbar. Every change is saved.
        </p>
      </div>

      <Card>
        <div className="mb-2.5 flex items-center gap-2">
          <Palette className="h-4 w-4 text-accent dark:text-accent-light" />
          <h2 className="text-[13px] font-semibold">Background</h2>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {wallpapers.map((wallpaper) => (
            <button
              key={wallpaper.id}
              type="button"
              onClick={() => setWallpaperId(wallpaper.id)}
              aria-pressed={wallpaperId === wallpaper.id}
              className={`group relative overflow-hidden rounded-lg border-2 p-0.5 text-left transition-all ${
                wallpaperId === wallpaper.id
                  ? 'border-accent'
                  : 'border-transparent hover:border-black/20 dark:hover:border-white/25'
              }`}
            >
              <span className="block h-16 w-full rounded-md" style={{ background: wallpaper.swatch }} />
              <span className="mt-1 block px-1 pb-0.5 text-[11.5px] font-medium">{wallpaper.name}</span>
              {wallpaperId === wallpaper.id ? (
                <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-accent text-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <div className="mb-2.5 flex items-center gap-2">
            <Sun className="h-4 w-4 text-accent dark:text-accent-light" />
            <h2 className="text-[13px] font-semibold">App mode</h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={`flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors ${
                theme === 'light'
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-black/10 hover:bg-black/[0.04] dark:border-white/15 dark:hover:bg-white/10'
              }`}
            >
              <Sun className="h-4 w-4" />
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors ${
                theme === 'dark'
                  ? 'border-accent bg-accent/10 text-accent dark:text-accent-light'
                  : 'border-black/10 hover:bg-black/[0.04] dark:border-white/15 dark:hover:bg-white/10'
              }`}
            >
              <Moon className="h-4 w-4" />
              Dark
            </button>
          </div>
        </Card>

        <Card>
          <div className="mb-2.5 flex items-center gap-2">
            <PanelBottom className="h-4 w-4 text-accent dark:text-accent-light" />
            <h2 className="text-[13px] font-semibold">Taskbar alignment</h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAlign('center')}
              aria-pressed={align === 'center'}
              className={`flex-1 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors ${
                align === 'center'
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-black/10 hover:bg-black/[0.04] dark:border-white/15 dark:hover:bg-white/10'
              }`}
            >
              Center
            </button>
            <button
              type="button"
              onClick={() => setAlign('left')}
              aria-pressed={align === 'left'}
              className={`flex-1 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors ${
                align === 'left'
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-black/10 hover:bg-black/[0.04] dark:border-white/15 dark:hover:bg-white/10'
              }`}
            >
              Left
            </button>
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-2 flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-accent dark:text-accent-light" />
          <h2 className="text-[13px] font-semibold">Brightness</h2>
          <span className="ml-auto text-[11.5px] tabular-nums text-black/50 dark:text-white/50">{brightness}%</span>
        </div>
        <input
          type="range"
          min="40"
          max="100"
          value={brightness}
          onChange={(event) => setBrightness(Number(event.target.value))}
          aria-label="Screen brightness"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-black/10 accent-accent dark:bg-white/15"
        />
      </Card>

      <Card className="flex flex-wrap items-center gap-2 text-[11.5px] text-black/55 dark:text-white/55">
        <Monitor className="h-4 w-4" />
        About this demo: a Windows 11 desktop built with React, Vite, Tailwind CSS and Framer Motion.
      </Card>
    </AppBody>
  );
}
