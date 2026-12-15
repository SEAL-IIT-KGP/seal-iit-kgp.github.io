'use client';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative w-14 h-7 rounded-full border transition-all duration-300 flex items-center px-1"
      style={{
        borderColor: dark ? 'rgba(0,229,255,0.3)' : 'rgba(2,132,199,0.3)',
        background: dark ? 'rgba(0,229,255,0.05)' : 'rgba(2,132,199,0.05)',
      }}
    >
      {/* Track labels */}
      <span className="absolute left-1.5 text-[9px] font-mono opacity-60 select-none"
        style={{ color: dark ? 'var(--electric)' : '#64748b' }}>
        {dark ? '◉' : ''}
      </span>
      <span className="absolute right-1.5 text-[9px] font-mono opacity-60 select-none"
        style={{ color: !dark ? 'var(--electric)' : '#64748b' }}>
        {!dark ? '◎' : ''}
      </span>

      {/* Thumb with icon */}
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center text-xs transition-all duration-300 shadow-lg"
        style={{
          transform: dark ? 'translateX(0)' : 'translateX(28px)',
          background: dark ? 'var(--electric)' : '#0284c7',
          boxShadow: dark ? '0 0 8px rgba(0,229,255,0.6)' : '0 0 8px rgba(2,132,199,0.4)',
        }}
      >
        {dark ? '◑' : '○'}
      </div>
    </button>
  );
}
