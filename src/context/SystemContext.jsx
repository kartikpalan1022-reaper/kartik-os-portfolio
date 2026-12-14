import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { wallpapers } from '../data/portfolio';

const SystemContext = createContext(null);

const read = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage can be blocked: keep the session only */
  }
};

export function SystemProvider({ children }) {
  const [theme, setTheme] = useState(() => read('os-theme', 'dark'));
  const [wallpaperId, setWallpaperId] = useState(() => read('os-wallpaper', 'bloom'));
  const [align, setAlign] = useState(() => read('os-taskbar-align', 'center'));
  const [brightness, setBrightness] = useState(() => Number(read('os-brightness', '100')));
  const [phase, setPhase] = useState('boot');
  const [sessionKey, setSessionKey] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    write('os-theme', theme);
  }, [theme]);

  useEffect(() => write('os-wallpaper', wallpaperId), [wallpaperId]);
  useEffect(() => write('os-taskbar-align', align), [align]);
  useEffect(() => write('os-brightness', String(brightness)), [brightness]);

  useEffect(() => {
    if (phase !== 'boot') return undefined;
    const id = window.setTimeout(() => setPhase('desktop'), 2600);
    return () => window.clearTimeout(id);
  }, [phase]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);

  const cycleWallpaper = useCallback(() => {
    setWallpaperId((current) => {
      const index = wallpapers.findIndex((w) => w.id === current);
      return wallpapers[(index + 1) % wallpapers.length].id;
    });
  }, []);

  const restart = useCallback(() => {
    setSessionKey((key) => key + 1);
    setPhase('boot');
  }, []);
  const sleep = useCallback(() => setPhase('locked'), []);
  const shutdown = useCallback(() => setPhase('off'), []);
  const powerOn = useCallback(() => {
    setSessionKey((key) => key + 1);
    setPhase('boot');
  }, []);

  const wallpaper = useMemo(
    () => wallpapers.find((w) => w.id === wallpaperId) ?? wallpapers[0],
    [wallpaperId]
  );

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      wallpaper,
      wallpaperId,
      setWallpaperId,
      cycleWallpaper,
      wallpapers,
      align,
      setAlign,
      brightness,
      setBrightness,
      phase,
      setPhase,
      sessionKey,
      restart,
      sleep,
      shutdown,
      powerOn,
    }),
    [theme, toggleTheme, wallpaper, wallpaperId, cycleWallpaper, align, brightness, phase, restart, sleep, shutdown, powerOn, sessionKey]
  );

  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

export function useSystem() {
  const context = useContext(SystemContext);
  if (!context) throw new Error('useSystem must be used inside SystemProvider');
  return context;
}
