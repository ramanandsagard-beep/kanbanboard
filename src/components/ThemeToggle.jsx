import { Moon, Sun } from 'lucide-react'

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-2 rounded-full border border-board-border bg-board-card px-3 py-2 text-sm font-semibold text-slate-700 transition hover:scale-[1.02] hover:shadow-soft dark:border-board-darkBorder dark:bg-board-darkCard dark:text-slate-200"
      aria-label="Toggle dark mode"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      {isDark ? 'Light' : 'Dark'}
    </button>
  )
}

export default ThemeToggle
