import { useEffect, useState } from 'react';

interface Props {
  /** Accessible label, passed in from src/i18n/ui.ts. */
  label: string;
}

const STORAGE_KEY = 'theme';

/**
 * Light / dark toggle. The initial theme is applied by the inline script in
 * BaseLayout before paint; this island only flips it and remembers the choice.
 */
export default function ThemeToggle({ label }: Props) {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    setIsDark(root.classList.contains('dark'));
    // Keep in sync if the inline script switches theme because the system changed.
    const observer = new MutationObserver(() => setIsDark(root.classList.contains('dark')));
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // Storage unavailable (private mode, blocked): the toggle still works for this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={isDark ?? undefined}
      className="relative inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-tag hover:text-text"
    >
      {/* Both icons are rendered and swap with a spin; CSS picks the right one so there is no flash before hydration. */}
      <svg
        className="size-5 transition duration-500 ease-spring dark:rotate-90 dark:scale-50 dark:opacity-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg
        className="absolute size-5 -rotate-90 scale-50 opacity-0 transition duration-500 ease-spring dark:rotate-0 dark:scale-100 dark:opacity-100"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
