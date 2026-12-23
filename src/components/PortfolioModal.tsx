import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Loader2, X } from 'lucide-react';
import {
  getPortfolioEmbedUrl,
  getPortfolioExternalUrl,
  type PortfolioItem,
} from '../data/portfolio';
import { COPY, getCategoryLabel, type Lang } from '../data/i18n';

interface PortfolioModalProps {
  items: PortfolioItem[];
  currentIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PortfolioModal({
  items,
  currentIndex,
  lang,
  onClose,
  onNavigate,
}: PortfolioModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const isOpen = currentIndex !== null && items.length > 0;
  const item = isOpen ? items[currentIndex] : null;
  const t = COPY[lang].portfolio;

  useEffect(() => {
    setIframeLoaded(false);
  }, [item?.id]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !item || currentIndex === null) return null;

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % items.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/80 p-4 backdrop-blur-sm md:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl dark:border dark:border-white/15 dark:bg-dark-surface lg:flex-row">
        <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-navy-deep sm:min-h-[380px] lg:min-h-[520px]">
          {!iframeLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-navy-deep text-slate-300">
              <Loader2 className="h-6 w-6 animate-spin text-gold-light" />
              <span className="text-xs font-medium">
                {item.source === 'youtube' ? t.modal.loadingYoutube : t.modal.loading}
              </span>
            </div>
          )}
          <iframe
            key={item.id}
            src={getPortfolioEmbedUrl(item)}
            title={`${t.previewAriaPrefix} ${item.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setIframeLoaded(true)}
            className="h-full w-full min-h-[280px] border-0 sm:min-h-[380px] lg:min-h-[520px]"
          />
        </div>

        <div className="flex w-full flex-col border-t border-slate-200 bg-white dark:border-white/10 dark:bg-dark-surface lg:w-[340px] lg:shrink-0 lg:border-t-0 lg:border-l">
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5 dark:border-white/10">
            <div className="min-w-0">
              <p className="text-xs font-medium text-gold-dark dark:text-gold-light">
                {getCategoryLabel(item.category, lang)}
                <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {currentIndex + 1} / {items.length}
                </span>
              </p>
              <h3
                id="portfolio-modal-title"
                className="mt-1.5 text-lg font-bold leading-snug text-navy dark:text-white"
              >
                {item.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.closeLabel}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-navy dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <dl className="divide-y divide-slate-100 text-sm dark:divide-white/10">
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400 shrink-0">{t.modal.client}</dt>
                <dd className="text-right font-medium text-navy dark:text-white">{item.client}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400 shrink-0">{t.modal.type}</dt>
                <dd className="text-right font-medium text-navy dark:text-white">{item.type}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400 shrink-0">{t.modal.year}</dt>
                <dd className="font-mono tabular-nums text-right font-medium text-navy dark:text-white">
                  {item.year}
                </dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-white/10">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.modal.description}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 bg-surface-alt p-5 dark:border-white/10 dark:bg-dark-canvas">
            <a
              href={getPortfolioExternalUrl(item)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-light dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light transition-colors"
            >
              {item.source === 'youtube' ? t.modal.openYoutube : t.modal.openDrive}
              <ExternalLink className="h-4 w-4" />
            </a>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={items.length <= 1}
                className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy hover:bg-slate-50 disabled:opacity-40 dark:border-white/15 dark:bg-dark-card dark:text-slate-200 dark:hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                {t.modal.prev}
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={items.length <= 1}
                className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy hover:bg-slate-50 disabled:opacity-40 dark:border-white/15 dark:bg-dark-card dark:text-slate-200 dark:hover:bg-white/10 transition-colors"
              >
                {t.modal.next}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
