import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { APPS_META } from '../apps/meta';

const WindowManagerContext = createContext(null);

let sequence = 0;

function nextWindowState(app, offset, z) {
  const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight;
  const compact = viewportWidth < 768;

  const width = compact ? viewportWidth : Math.min(app.width ?? 900, viewportWidth - 96);
  const height = compact ? viewportHeight - 56 : Math.min(app.height ?? 600, viewportHeight - 136);

  const step = (offset % 6) * 26;
  const x = compact ? 0 : Math.max(12, Math.round((viewportWidth - width) / 2) + step - 60);
  const y = compact ? 0 : Math.max(8, Math.round((viewportHeight - height) / 2) - 34 + step);

  return {
    id: `win-${++sequence}`,
    appId: app.id,
    x,
    y,
    width,
    height,
    minimized: false,
    maximized: compact,
    z,
    openedAt: Date.now(),
  };
}

export function WindowManagerProvider({ children }) {
  const [windows, setWindows] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const listRef = useRef([]);
  const activeRef = useRef(null);
  const zRef = useRef(30);

  const commit = useCallback((next) => {
    listRef.current = next;
    setWindows(next);
  }, []);

  const setActive = useCallback((id) => {
    activeRef.current = id;
    setActiveId(id);
  }, []);

  const focusWindow = useCallback(
    (id) => {
      const current = listRef.current;
      const target = current.find((w) => w.id === id);
      if (!target) return;
      if (activeRef.current === id && !target.minimized) return;

      const z = ++zRef.current;
      commit(current.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)));
      setActive(id);
    },
    [commit, setActive]
  );

  const openApp = useCallback(
    (appId) => {
      const app = APPS_META[appId];
      if (!app) return;

      const existing = listRef.current.find((w) => w.appId === appId);
      if (existing) {
        focusWindow(existing.id);
        return;
      }

      const z = ++zRef.current;
      const windowState = nextWindowState(app, listRef.current.length, z);
      commit([...listRef.current, windowState]);
      setActive(windowState.id);
    },
    [commit, focusWindow, setActive]
  );

  const closeWindow = useCallback(
    (id) => {
      const next = listRef.current.filter((w) => w.id !== id);
      commit(next);
      if (activeRef.current === id) {
        const top = next.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
        setActive(top ? top.id : null);
      }
    },
    [commit, setActive]
  );

  const minimizeWindow = useCallback(
    (id) => {
      const next = listRef.current.map((w) => (w.id === id ? { ...w, minimized: true } : w));
      commit(next);
      if (activeRef.current === id) {
        const top = next.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
        setActive(top ? top.id : null);
      }
    },
    [commit, setActive]
  );

  const toggleMaximize = useCallback(
    (id) => {
      commit(listRef.current.map((w) => (w.id === id ? { ...w, maximized: !w.maximized, z: ++zRef.current } : w)));
      setActive(id);
    },
    [commit, setActive]
  );

  const updateBounds = useCallback(
    (id, patch) => {
      const next = listRef.current.map((w) => (w.id === id ? { ...w, ...patch } : w));
      listRef.current = next;
      setWindows(next);
    },
    []
  );

  const minimizeAll = useCallback(() => {
    commit(listRef.current.map((w) => ({ ...w, minimized: true })));
    setActive(null);
  }, [commit, setActive]);

  const closeAll = useCallback(() => {
    commit([]);
    setActive(null);
  }, [commit, setActive]);

  const toggleAppWindow = useCallback(
    (appId) => {
      const existing = listRef.current.find((w) => w.appId === appId);
      if (!existing) {
        openApp(appId);
        return;
      }
      if (existing.minimized) {
        focusWindow(existing.id);
        return;
      }
      if (activeRef.current === existing.id) {
        minimizeWindow(existing.id);
        return;
      }
      focusWindow(existing.id);
    },
    [openApp, focusWindow, minimizeWindow]
  );

  useEffect(() => {
    const onResize = () => {
      const compact = window.innerWidth < 768;
      if (!compact) return;
      commit(
        listRef.current.map((w) =>
          w.width > window.innerWidth || w.maximized ? { ...w, maximized: true } : w
        )
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [commit]);

  const value = useMemo(
    () => ({
      windows,
      activeId,
      openApp,
      closeWindow,
      minimizeWindow,
      toggleMaximize,
      focusWindow,
      updateBounds,
      minimizeAll,
      closeAll,
      toggleAppWindow,
    }),
    [
      windows,
      activeId,
      openApp,
      closeWindow,
      minimizeWindow,
      toggleMaximize,
      focusWindow,
      updateBounds,
      minimizeAll,
      closeAll,
      toggleAppWindow,
    ]
  );

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
}

export function useWM() {
  const context = useContext(WindowManagerContext);
  if (!context) throw new Error('useWM must be used inside WindowManagerProvider');
  return context;
}
