import { useState } from 'react';
import { ArrowUpRight, LayoutGrid, PenTool, Play, PlayCircle, Radio, Video } from 'lucide-react';
import {
  getPortfolioThumbFallbackUrl,
  getPortfolioThumbUrl,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';
import { COPY, getCategoryLabel, type Lang } from '../data/i18n';

interface PortfolioCardProps {
  item: PortfolioItem;
  lang: Lang;
  onSelect: (item: PortfolioItem) => void;
}

const CATEGORY_STYLE: Record<
  PortfolioCategory,
  { surface: string; icon: typeof PenTool }
> = {
  'Desain & Fotografi': {
    surface: 'bg-gradient-to-br from-[#073B3E] via-[#0C5C60] to-[#1D7F7A]',
    icon: PenTool,
  },
  'Video Instansi': {
    surface: 'bg-gradient-to-br from-[#062C2F] via-[#0D4F54] to-[#1C6E69]',
    icon: Video,
  },
  'Event & Komersial': {
    surface: 'bg-gradient-to-br from-[#102A2E] via-[#17464A] to-[#286B68]',
    icon: PlayCircle,
  },
  'UI/UX & Profil': {
    surface: 'bg-gradient-to-br from-[#0B3D40] via-[#185657] to-[#6B4036]',
    icon: LayoutGrid,
  },
  'Live Stream & YouTube': {
    surface: 'bg-gradient-to-br from-[#072A2D] via-[#0C5C60] to-[#9E422D]',
    icon: Radio,
  },
};

export function PortfolioCard({ item, lang, onSelect }: PortfolioCardProps) {
  const [thumbStage, setThumbStage] = useState<'primary' | 'fallback' | 'failed'>('primary');
  const style = CATEGORY_STYLE[item.category];
  const Icon = style.icon;
  const t = COPY[lang].portfolio;
  const categoryLabel = getCategoryLabel(item.category, lang);

  const primaryUrl = getPortfolioThumbUrl(item);
  const fallbackUrl = getPortfolioThumbFallbackUrl(item);
  const activeThumbUrl =
    thumbStage === 'primary' ? primaryUrl : thumbStage === 'fallback' ? fallbackUrl : null;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`${t.previewAriaPrefix} ${item.title}`}
      className="print-portfolio-card group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-all duration-200 hover:border-slate-300 hover:shadow-[0_10px_28px_rgba(12,92,96,0.10)] dark:border-white/10 dark:bg-dark-card dark:hover:border-gold/40 dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
        <div
          className={`absolute inset-0 flex flex-col justify-between p-4 text-white/90 ${style.surface}`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wide text-white/75">
            <span className="truncate">{categoryLabel}</span>
            <span className="shrink-0 pl-2">GRN</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <Icon className="h-5 w-5 text-gold-light" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-white/75">
            <span className="truncate">{item.type}</span>
            <span className="shrink-0 pl-2 tabular-nums">{item.year}</span>
          </div>
        </div>

        {activeThumbUrl && (
          <img
            src={activeThumbUrl}
            alt={item.title}
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => {
              if (thumbStage === 'primary' && fallbackUrl) {
                setThumbStage('fallback');
              } else {
                setThumbStage('failed');
              }
            }}
            className="relative z-10 h-full w-full object-cover object-[center_22%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        )}

        {(item.isVideo || item.source === 'youtube') && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-t from-black/40 via-transparent to-transparent transition-colors duration-200 group-hover:from-black/50"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-navy-deep/75 text-white shadow-lg backdrop-blur-[2px] transition-transform duration-200 group-hover:scale-110 group-hover:bg-coral">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          </div>
        )}

        {item.duration ? (
          <span
            aria-label={`Durasi ${item.duration}`}
            className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 rounded bg-navy-deep/85 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-white tabular-nums backdrop-blur-[2px]"
          >
            {item.duration}
          </span>
        ) : item.isLive ? (
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded bg-[#B83E26] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            LIVE
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-gold-dark dark:text-gold-light">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{item.type}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{item.year}</span>
        </div>

        <h3 className="text-base font-semibold leading-snug text-navy group-hover:text-navy-light dark:text-white dark:group-hover:text-gold-light transition-colors">
          {item.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.desc}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs dark:border-white/10">
          <span className="truncate font-medium text-slate-600 dark:text-slate-300">
            {item.client}
          </span>
          <span className="no-print inline-flex items-center gap-1 font-semibold text-navy dark:text-gold-light whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {t.previewCta}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
