import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  DRIVE_FOLDER_URL,
  FEATURED_PORTFOLIO_IDS,
  type FilterCategory,
} from '../data/portfolio';
import {
  COPY,
  getCategoryLabel,
  getLocalizedPortfolioItems,
  type Lang,
} from '../data/i18n';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioModal } from './PortfolioModal';

const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

interface PortfolioSectionProps {
  lang: Lang;
}

export function PortfolioSection({ lang }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const t = COPY[lang].portfolio;

  const localizedItems = useMemo(() => getLocalizedPortfolioItems(lang), [lang]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      Semua: localizedItems.length,
      'Desain & Fotografi': 0,
      'Video Instansi': 0,
      'Event & Komersial': 0,
      'UI/UX & Profil': 0,
      'Live Stream & YouTube': 0,
    };
    for (const item of localizedItems) {
      counts[item.category] += 1;
    }
    return counts;
  }, [localizedItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = localizedItems.filter((item) => {
      const matchCat = activeCategory === 'Semua' || item.category === activeCategory;
      const catLabel = getCategoryLabel(item.category, lang).toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        item.year.includes(q);
      return matchCat && matchQuery;
    });

    if (activeCategory === 'Semua' && !q) {
      const rankMap = new Map(FEATURED_PORTFOLIO_IDS.map((id, idx) => [id, idx]));
      return [...matched].sort((a, b) => {
        const ra = rankMap.get(a.id) ?? Number.MAX_SAFE_INTEGER;
        const rb = rankMap.get(b.id) ?? Number.MAX_SAFE_INTEGER;
        return ra - rb;
      });
    }

    return matched;
  }, [localizedItems, activeCategory, searchQuery, lang]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount],
  );
  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length);
  const canShowLess =
    visibleCount > INITIAL_VISIBLE_COUNT && filteredItems.length > INITIAL_VISIBLE_COUNT;

  const handleSelectItem = (selectedId: string) => {
    const idx = filteredItems.findIndex((item) => item.id === selectedId);
    if (idx !== -1) setModalIndex(idx);
  };

  return (
    <section
      id="portofolio"
      className="border-t border-slate-200 bg-surface-alt py-20 dark:border-white/10 dark:bg-dark-surface lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
              {t.kicker}
            </p>
            <h2 className="print-section-title mt-2 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.lead}
            </p>
          </div>
          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print inline-flex items-center gap-2 self-start rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:border-navy hover:bg-slate-50 dark:border-white/15 dark:bg-dark-card dark:text-white dark:hover:border-gold/50 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 md:self-auto"
          >
            {t.driveBtn}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="no-print mt-10 flex flex-col gap-3 border-y border-slate-200 py-3 dark:border-white/10 xl:flex-row xl:items-center xl:justify-between xl:gap-4">
          <div
            role="tablist"
            aria-label={t.filterAriaLabel}
            className="flex min-w-0 items-center gap-0.5 overflow-x-auto pb-1 xl:pb-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(INITIAL_VISIBLE_COUNT);
                    setModalIndex(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-navy text-white dark:bg-gold dark:text-navy-deep'
                      : 'text-slate-600 hover:bg-white hover:text-navy dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <span>{getCategoryLabel(cat, lang)}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      isActive
                        ? 'text-gold-light dark:text-navy-deep/80'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-64 xl:shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(INITIAL_VISIBLE_COUNT);
                setModalIndex(null);
              }}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAriaLabel}
              className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-9 text-xs text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none dark:border-white/15 dark:bg-dark-card dark:text-white dark:placeholder:text-slate-400 dark:focus:border-gold"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.clearSearchLabel}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-navy dark:hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-8">
          {filteredItems.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white px-6 py-14 text-center dark:border-white/10 dark:bg-dark-card">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.emptyPrefix}{' '}
                <strong className="font-semibold text-navy dark:text-white">
                  &ldquo;{searchQuery}&rdquo;
                </strong>
                {t.emptySuffix}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Semua');
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                className="mt-4 inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy hover:bg-slate-50 dark:border-white/15 dark:bg-dark-surface dark:text-white dark:hover:bg-white/10 transition-colors"
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <>
              <div className="print-portfolio-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((item) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    lang={lang}
                    onSelect={(selected) => handleSelectItem(selected.id)}
                  />
                ))}
              </div>

              {(remainingCount > 0 || canShowLess) && (
                <div className="no-print mt-10 flex flex-col items-center gap-3">
                  <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {t.showingPrefix} {visibleItems.length} {t.showingOf} {filteredItems.length}{' '}
                    {t.showingSuffix}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {remainingCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((prev) =>
                            Math.min(prev + LOAD_MORE_STEP, filteredItems.length),
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-md border border-navy bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light dark:border-gold dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light transition-colors"
                      >
                        <span>{t.loadMore}</span>
                        <span className="font-mono text-xs tabular-nums opacity-85">
                          ({remainingCount} {t.remainingSuffix})
                        </span>
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    )}
                    {canShowLess && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-navy hover:bg-slate-50 dark:border-white/15 dark:bg-dark-card dark:text-white dark:hover:border-gold/50 dark:hover:bg-white/10 transition-colors"
                      >
                        <span>{t.showLess}</span>
                        <ChevronUp className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <PortfolioModal
        items={filteredItems}
        currentIndex={modalIndex}
        lang={lang}
        onClose={() => setModalIndex(null)}
        onNavigate={setModalIndex}
      />
    </section>
  );
}
