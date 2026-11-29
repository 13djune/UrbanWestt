interface SectionDividerProps {
  title: string;
  meta: string;
  surface: 'dark' | 'light';
}

export function SectionDivider({ title, meta, surface }: SectionDividerProps) {
  const isDark = surface === 'dark';

  return (
    <div
      className={`w-full px-5 sm:px-10 lg:px-14 py-2.5 flex items-center justify-between gap-4 border-b font-mono text-[11px] uppercase tracking-[0.14em] ${
        isDark
          ? 'bg-neutral-950 border-white/25 text-neutral-400'
          : 'bg-neutral-100 border-black text-neutral-600'
      }`}
    >
      <span
        className={`font-semibold truncate ${isDark ? 'text-white' : 'text-black'}`}
      >
        {title}
      </span>
      <span className="tabular-nums shrink-0">{meta}</span>
    </div>
  );
}
