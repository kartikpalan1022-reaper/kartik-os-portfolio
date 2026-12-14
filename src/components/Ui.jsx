import { motion } from 'framer-motion';

const TILE_COLORS = {
  sky: 'from-sky-400 to-blue-600',
  violet: 'from-violet-400 to-fuchsia-600',
  amber: 'from-amber-400 to-orange-600',
  emerald: 'from-emerald-400 to-teal-600',
  rose: 'from-rose-400 to-red-600',
  cyan: 'from-cyan-400 to-sky-600',
  slate: 'from-slate-500 to-slate-800',
};

export function AppTile({ app, size = 'md', className = '' }) {
  const Icon = app.icon;
  const sizes = {
    sm: 'h-8 w-8 rounded-[7px]',
    md: 'h-11 w-11 rounded-lg',
    lg: 'h-14 w-14 rounded-xl',
    xl: 'h-16 w-16 rounded-2xl',
  };
  const iconSizes = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-7 w-7', xl: 'h-8 w-8' };

  return (
    <span
      className={`grid shrink-0 place-items-center bg-gradient-to-br text-white shadow-sm ${app.gradient || TILE_COLORS.slate} ${sizes[size]} ${className}`}
      aria-hidden="true"
    >
      <Icon className={iconSizes[size]} strokeWidth={1.9} />
    </span>
  );
}

export function SectionTitle({ icon: Icon, title, subtitle, right }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        {Icon ? (
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent dark:bg-accent-light/15 dark:text-accent-light">
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <div>
          <h2 className="font-display text-[15px] font-semibold tracking-tight">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-[12.5px] text-black/55 dark:text-white/55">{subtitle}</p> : null}
        </div>
      </div>
      {right}
    </div>
  );
}

export function Card({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`rounded-xl border border-black/5 bg-black/[0.025] p-4 transition-colors dark:border-white/10 dark:bg-white/[0.04] ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Chip({ children, className = '', ...rest }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-black/5 bg-black/[0.04] px-2 py-0.5 text-[11.5px] font-medium text-black/70 dark:border-white/10 dark:bg-white/[0.07] dark:text-white/75 ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}

export function Button({ children, variant = 'primary', className = '', as: Tag = 'button', ...rest }) {
  const styles = {
    primary:
      'bg-accent text-white hover:bg-[#006cbd] active:bg-[#0060a8] shadow-sm shadow-accent/25',
    secondary:
      'border border-black/10 bg-white text-black/80 hover:bg-black/[0.04] dark:border-white/15 dark:bg-white/10 dark:text-white/90 dark:hover:bg-white/15',
    ghost: 'text-black/70 hover:bg-black/[0.05] dark:text-white/75 dark:hover:bg-white/10',
  };
  return (
    <Tag
      className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3.5 text-[12.5px] font-semibold transition-colors ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function ProgressBar({ value, delay = 0 }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

export function AppBody({ children, className = '' }) {
  return <div className={`h-full overflow-y-auto scroll-thin p-5 sm:p-6 ${className}`}>{children}</div>;
}
