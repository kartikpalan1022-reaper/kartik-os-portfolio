import { AnimatePresence } from 'framer-motion';
import BootScreen from './components/BootScreen';
import Desktop from './components/Desktop';
import { LockScreen, PowerOffScreen } from './components/LockScreen';
import { SystemProvider, useSystem } from './context/SystemContext';
import { WindowManagerProvider } from './context/WindowManager';

function Shell() {
  const { phase, sessionKey } = useSystem();

  return (
    <WindowManagerProvider key={sessionKey}>
      <Desktop />

      <AnimatePresence>
        {phase === 'boot' ? <BootScreen key="boot" /> : null}
        {phase === 'locked' ? <LockScreen key="locked" /> : null}
        {phase === 'off' ? <PowerOffScreen key="off" /> : null}
      </AnimatePresence>
    </WindowManagerProvider>
  );
}

export default function App() {
  return (
    <SystemProvider>
      <Shell />
    </SystemProvider>
  );
}
