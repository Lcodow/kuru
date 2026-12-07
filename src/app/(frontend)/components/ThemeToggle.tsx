'use client'

/** Day/night switch. State lives on <html data-theme> (+ localStorage), so every instance stays in sync. */
export function toggleTheme() {
  const el = document.documentElement
  const next = el.dataset.theme === 'light' ? 'dark' : 'light'
  el.dataset.theme = next
  try { localStorage.setItem('kuru-theme', next) } catch {}
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  return (
    <button type="button" className={`theme-toggle ${className}`} onClick={toggleTheme} aria-label="تغییر تم روشن و تیره">
      <svg className="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
      <svg className="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>
    </button>
  )
}
