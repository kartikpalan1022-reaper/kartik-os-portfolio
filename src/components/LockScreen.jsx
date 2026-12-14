import { motion } from 'framer-motion';
import { ChevronUp, Power } from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { useClock } from '../hooks/useMediaQuery';
import WinLogo from './WinLogo';

export function LockScreen() {
  const { wallpaper, setPhase } = useSystem();
  const { time, fullDate } = useClock();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9980] text-white"
      style={{ background: wallpaper.css }}
    >
      <div className="absolute inset-0 backdrop-blur-xl" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="text-[15px] font-medium text-white/85">{fullDate}</p>
        <p className="font-display text-[76px] font-semibold leading-none tracking-tight sm:text-[96px]">{time}</p>
        <button
          type="button"
          onClick={() => setPhase('desktop')}
          className="mt-14 flex flex-col items-center gap-2 rounded-xl px-6 py-3 text-white/85 transition-colors hover:bg-white/10"
        >
          <ChevronUp className="h-4 w-4 animate-bounce" />
          <span className="text-[13px]">Click to unlock</span>
        </button>
      </div>
    </motion.div>
  );
}

export function PowerOffScreen() {
  const { powerOn } = useSystem();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9995] grid place-items-center bg-black text-white"
    >
      <button
        type="button"
        onClick={powerOn}
        className="group flex flex-col items-center gap-5 rounded-2xl px-10 py-8 transition-colors hover:bg-white/[0.06]"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full border border-white/25 transition-colors group-hover:border-white/50">
          <Power className="h-7 w-7" />
        </span>
        <span className="text-[12.5px] text-white/60">PC is off. Click to start again.</span>
        <span className="text-white/25">
          <WinLogo className="h-4 w-4" />
        </span>
      </button>
    </motion.div>
  );
}
