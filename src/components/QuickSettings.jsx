import { AnimatePresence, motion } from 'framer-motion';
import { Image, Moon, Sun, Volume2, Wifi } from 'lucide-react';
import { useSystem } from '../context/SystemContext';

export default function QuickSettings({ open, onClose }) {
  const { theme, setTheme, brightness, setBrightness, cycleWallpaper, wallpaper } = useSystem();

  return (
    <AnimatePresence>
      {open ? (
        <>
          <div className="fixed inset-0 z-[9400]" onPointerDown={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="acrylic fixed bottom-[58px] right-2 z-[9500] w-[320px] rounded-xl p-4 shadow-fluent"
            role="dialog"
            aria-label="Quick settings"
          >
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Wifi, label: 'Wi-Fi', on: true },
                { icon: Volume2, label: 'Volume', on: true },
                { icon: theme === 'dark' ? Moon : Sun, label: theme === 'dark' ? 'Dark' : 'Light', on: true, action: () => setTheme(theme === 'dark' ? 'light' : 'dark') },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-[11px] font-medium transition-colors ${
                    item.on
                      ? 'border-transparent bg-accent text-white'
                      : 'border-black/10 hover:bg-black/[0.05] dark:border-white/15 dark:hover:bg-white/10'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sun className="h-3.5 w-3.5" />
                  Brightness
                </span>
                <span className="tabular-nums text-black/50 dark:text-white/50">{brightness}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="100"
                value={brightness}
                onChange={(event) => setBrightness(Number(event.target.value))}
                aria-label="Brightness"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-black/10 accent-accent dark:bg-white/20"
              />
            </div>

            <button
              type="button"
              onClick={cycleWallpaper}
              className="mt-4 flex w-full items-center gap-2.5 rounded-lg border border-black/10 px-3 py-2 text-left text-[11.5px] font-medium transition-colors hover:bg-black/[0.05] dark:border-white/15 dark:hover:bg-white/10"
            >
              <Image className="h-4 w-4" />
              <span className="flex-1">Change wallpaper</span>
              <span className="text-[10.5px] text-black/45 dark:text-white/45">{wallpaper.name}</span>
            </button>

            <div className="mt-3 flex items-center gap-2 text-[10.5px] text-black/45 dark:text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              System settings are saved on this device
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
