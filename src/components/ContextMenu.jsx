import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function ContextMenu({ x, y, items, onClose }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ left: x, top: y });
  const [submenu, setSubmenu] = useState(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const margin = 8;
    setPosition({
      left: Math.min(x, window.innerWidth - rect.width - margin),
      top: Math.min(y, window.innerHeight - rect.height - margin),
    });
  }, [x, y]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <>
      <div className="fixed inset-0 z-[9200]" onPointerDown={onClose} onContextMenu={(e) => e.preventDefault()} />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.1 }}
        style={{ left: position.left, top: position.top }}
        className="menu-surface fixed z-[9300] w-60 border-black/10 bg-white/85 shadow-menu backdrop-blur-2xl dark:border-white/10 dark:bg-[#2a2a2e]/95"
        role="menu"
      >
        {items.map((item, index) =>
          item.divider ? (
            <div key={`divider-${index}`} className="my-1 h-px bg-black/[0.07] dark:bg-white/10" />
          ) : (
            <div key={item.label} className="relative">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  if (item.children) {
                    setSubmenu((current) => (current === item.label ? null : item.label));
                    return;
                  }
                  item.onClick?.();
                  onClose();
                }}
                className="menu-item"
              >
                {item.icon ? <item.icon className="h-4 w-4 opacity-75" /> : null}
                <span className="flex-1">{item.label}</span>
                {item.hint ? (
                  <span className="text-[11px] text-black/35 dark:text-white/35">{item.hint}</span>
                ) : null}
                {item.children ? <ChevronRight className="h-3.5 w-3.5 opacity-50" /> : null}
              </button>

              {item.children && submenu === item.label ? (
                <div className="absolute left-full top-0 ml-1 w-44">
                  <div className="menu-surface border-black/10 bg-white/90 dark:border-white/10 dark:bg-[#2a2a2e]/95">
                    {item.children.map((child) => (
                      <button
                        key={child.label}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          child.onClick?.();
                          onClose();
                        }}
                        className="menu-item"
                      >
                        {child.icon ? <child.icon className="h-4 w-4 opacity-75" /> : null}
                        <span>{child.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )
        )}
      </motion.div>
    </>
  );
}
