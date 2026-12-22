import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { COPY, type Lang } from '../data/i18n';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function Navbar({ theme, onToggleTheme, lang, onLangChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 dark:bg-dark-canvas/95 dark:border-white/10'
          : 'bg-white border-b border-slate-100 dark:bg-dark-canvas dark:border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6 lg:px-8">
        <a
          href="#beranda"
          className="text-base font-bold tracking-tight text-navy dark:text-white whitespace-nowrap shrink-0"
        >
          Gelar Rizki Nugraha
        </a>

        <nav
          aria-label={t.mainNavLabel}
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {t.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-navy dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.langGroupLabel}
            className="inline-flex h-9 items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 dark:border-white/15 dark:bg-white/5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLangChange('id')}
              aria-pressed={lang === 'id'}
              className={`h-full rounded px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                lang === 'id'
                  ? 'bg-white text-navy shadow-sm dark:bg-gold dark:text-navy-deep'
                  : 'text-slate-500 hover:text-navy dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className={`h-full rounded px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-white text-navy shadow-sm dark:bg-gold dark:text-navy-deep'
                  : 'text-slate-500 hover:text-navy dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.switchToLight : t.switchToDark}
            title={isDark ? t.switchToLightTitle : t.switchToDarkTitle}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-navy dark:border-white/15 dark:bg-white/5 dark:text-gold-light dark:hover:bg-white/10 transition-colors shrink-0"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#kontak"
            className="hidden md:inline-flex items-center justify-center rounded-md bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-light dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light transition-colors whitespace-nowrap shrink-0"
          >
            {t.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-navy hover:bg-slate-50 dark:border-white/15 dark:text-white dark:hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-slate-200 bg-white px-6 py-4 dark:border-white/10 dark:bg-dark-surface"
        >
          <nav
            aria-label={t.mobileNavLabel}
            className="flex flex-col divide-y divide-slate-100 dark:divide-white/10"
          >
            {t.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-slate-700 hover:text-navy dark:text-slate-200 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#kontak"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-navy-light dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light transition-colors"
              >
                {t.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
