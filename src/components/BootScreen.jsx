import { motion } from 'framer-motion';
import WinLogo from './WinLogo';

export default function BootScreen() {
  return (
    <motion.div
      key="boot"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9990] grid place-items-center bg-[#0a0a0b]"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-white"
        >
          <WinLogo className="h-16 w-16" />
        </motion.div>

        <div className="mt-20 h-8 w-8">
          <motion.span
            className="block h-full w-full rounded-full border-2 border-white/15 border-t-white"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <p className="mt-10 text-[12px] tracking-[0.18em] text-white/40">STARTING KARTIK-OS</p>
      </div>

      <p className="absolute bottom-6 text-[11px] text-white/25">
        Portfolio edition · Windows 11 inspired shell
      </p>
    </motion.div>
  );
}
