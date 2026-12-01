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
          ? 'bg-[#181818] border-white/15 text-stone-400'
          : 'bg-[#EAE5DA] border-[#111111]/20 text-stone-600'
      }`}
    >
      <span
        className={`font-semibold truncate ${isDark ? 'text-[#FAF8F4]' : 'text-[#111111]'}`}
      >
        {title}
      </span>
      <span className="tabular-nums shrink-0">{meta}</span>
    </div>
  );
}
