import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Copy, Minus, Square, X } from 'lucide-react';
import { APPS } from '../apps/registry';
import { useWM } from '../context/WindowManager';
import { useIsCompact } from '../hooks/useMediaQuery';

const MIN_WIDTH = 340;
const MIN_HEIGHT = 240;

export default function Window({ win }) {
  const { activeId, closeWindow, minimizeWindow, toggleMaximize, focusWindow, updateBounds } = useWM();
  const app = APPS[win.appId];
  const compact = useIsCompact();
  const dragState = useRef(null);

  if (!app) return null;

  const Content = app.component;
  const active = activeId === win.id;
  const maximized = win.maximized || compact;

  const beginDrag = (event) => {
    if (event.button !== 0 || maximized) return;
    focusWindow(win.id);
    event.preventDefault();

    const element = event.currentTarget;
    const startX = event.clientX;
    const startY = event.clientY;
    const originX = win.x;
    const originY = win.y;
    element.setPointerCapture(event.pointerId);

    const onMove = (e) => {
      const nextX = Math.min(window.innerWidth - 120, Math.max(120 - win.width, originX + e.clientX - startX));
      const nextY = Math.min(window.innerHeight - 110, Math.max(0, originY + e.clientY - startY));
      updateBounds(win.id, { x: nextX, y: nextY });
    };

    const onUp = (e) => {
      element.releasePointerCapture?.(e.pointerId);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerup', onUp);
      element.removeEventListener('pointercancel', onUp);
    };

    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerup', onUp);
    element.addEventListener('pointercancel', onUp);
  };

  const beginResize = (event, direction) => {
    if (event.button !== 0 || maximized) return;
    focusWindow(win.id);
    event.preventDefault();
    event.stopPropagation();

    const element = event.currentTarget;
    const startX = event.clientX;
    const startY = event.clientY;
    const origin = { x: win.x, y: win.y, width: win.width, height: win.height };
    element.setPointerCapture(event.pointerId);

    const onMove = (e) => {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      let { x, y, width, height } = origin;

      if (direction.includes('e')) width = Math.max(MIN_WIDTH, origin.width + dx);
      if (direction.includes('s')) height = Math.max(MIN_HEIGHT, origin.height + dy);
      if (direction.includes('w')) {
        width = Math.max(MIN_WIDTH, origin.width - dx);
        x = origin.x + (origin.width - width);
      }
      if (direction.includes('n')) {
        height = Math.max(MIN_HEIGHT, origin.height - dy);
        y = origin.y + (origin.height - height);
      }

      updateBounds(win.id, { x, y, width, height });
    };

    const onUp = (e) => {
      element.releasePointerCapture?.(e.pointerId);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerup', onUp);
      element.removeEventListener('pointercancel', onUp);
    };

    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerup', onUp);
    element.addEventListener('pointercancel', onUp);
  };

  const dim = !active && !compact;

  const handles = [
    { dir: 'n', className: 'left-0 right-0 top-0 h-1.5 cursor-ns-resize' },
    { dir: 's', className: 'left-0 right-0 bottom-0 h-1.5 cursor-ns-resize' },
    { dir: 'w', className: 'top-0 bottom-0 left-0 w-1.5 cursor-ew-resize' },
    { dir: 'e', className: 'top-0 bottom-0 right-0 w-1.5 cursor-ew-resize' },
    { dir: 'nw', className: 'left-0 top-0 h-3 w-3 cursor-nwse-resize' },
    { dir: 'ne', className: 'right-0 top-0 h-3 w-3 cursor-nesw-resize' },
    { dir: 'sw', className: 'left-0 bottom-0 h-3 w-3 cursor-nesw-resize' },
    { dir: 'se', className: 'right-0 bottom-0 h-3 w-3 cursor-nwse-resize' },
  ];

  const style = maximized
    ? { left: 0, top: 0, width: '100%', height: compact ? 'calc(100% - 52px)' : 'calc(100% - 52px)' }
    : { left: win.x, top: win.y, width: win.width, height: win.height };

  return (
    <motion.section
      role="dialog"
      aria-label={app.title}
      aria-modal="false"
      data-window="true"
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      onPointerDown={() => focusWindow(win.id)}
      className={`pointer-events-auto absolute flex flex-col overflow-hidden bg-white text-[#101010] dark:bg-[#202024] dark:text-[#f2f2f2] ${
        maximized ? 'rounded-none border-0' : 'rounded-xl border border-black/10 dark:border-white/10'
      } ${active ? 'shadow-fluent ring-1 ring-black/5 dark:ring-white/5' : 'shadow-fluent shadow-black/25'}`}
      style={{ ...style, zIndex: win.z }}
    >
      <header
        onPointerDown={beginDrag}
        onDoubleClick={() => !compact && toggleMaximize(win.id)}
        className="group flex h-10 shrink-0 select-none items-center gap-2 border-b border-black/[0.07] bg-white/80 pl-3 pr-1.5 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#26262a]/90"
        style={{ touchAction: 'none' }}
      >
        <span className={`flex items-center gap-2 ${dim ? 'opacity-60' : ''}`}>
          <app.icon className="h-4 w-4" style={{ color: active ? '#0078d4' : undefined }} />
          <span className="text-[12.5px] font-medium tracking-tight">{app.title}</span>
        </span>

        <div className="ml-auto flex items-center gap-0.5" onPointerDown={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => minimizeWindow(win.id)}
            className="grid h-8 w-11 place-items-center rounded-md text-black/70 transition-colors hover:bg-black/[0.07] dark:text-white/80 dark:hover:bg-white/10"
            aria-label={`Minimize ${app.title}`}
            title="Minimize"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleMaximize(win.id)}
            className="grid h-8 w-11 place-items-center rounded-md text-black/70 transition-colors hover:bg-black/[0.07] dark:text-white/80 dark:hover:bg-white/10"
            aria-label={win.maximized ? `Restore ${app.title}` : `Maximize ${app.title}`}
            title={win.maximized ? 'Restore down' : 'Maximize'}
          >
            {win.maximized ? <Copy className="h-3.5 w-3.5" /> : <Square className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => closeWindow(win.id)}
            className="grid h-8 w-11 place-items-center rounded-md text-black/70 transition-colors hover:bg-[#c42b1c] hover:text-white dark:text-white/80"
            aria-label={`Close ${app.title}`}
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-hidden">
        <Content windowId={win.id} />
      </div>

      {!maximized
        ? handles.map((handle) => (
            <span
              key={handle.dir}
              onPointerDown={(event) => beginResize(event, handle.dir)}
              className={`absolute ${handle.className}`}
              style={{ touchAction: 'none' }}
              aria-hidden="true"
            />
          ))
        : null}
    </motion.section>
  );
}
