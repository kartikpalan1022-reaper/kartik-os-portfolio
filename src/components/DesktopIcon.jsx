import { useMediaQuery } from '../hooks/useMediaQuery';
import { AppTile } from './Ui';

export default function DesktopIcon({ app, selected, onSelect, onOpen, compact }) {
  const coarsePointer = useMediaQuery('(pointer: coarse)');
  const openOnSingleTap = compact || coarsePointer;

  return (
    <button
      type="button"
      onClick={openOnSingleTap ? onOpen : onSelect}
      onDoubleClick={openOnSingleTap ? undefined : onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onOpen(event);
      }}
      aria-label={`Open ${app.title}`}
      className={`group flex w-[88px] flex-col items-center gap-1.5 rounded-lg p-2 text-center transition-colors ${
        selected ? 'bg-white/25 ring-1 ring-white/45' : 'hover:bg-white/15'
      }`}
    >
      <span className="transition-transform duration-150 group-active:scale-95">
        <AppTile app={app} size="lg" className="shadow-md shadow-black/30" />
      </span>
      <span className="line-clamp-2 text-[11.5px] font-medium leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
        {app.title}
      </span>
    </button>
  );
}
