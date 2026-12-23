import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, ExternalLink, Printer } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { CopyButton } from './components/CopyButton';
import { HeroCursor } from './components/HeroCursor';
import { HeroMultimedia3D } from './components/HeroMultimedia3D';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import {
  CONTACT_EMAIL,
  DRIVE_FOLDER_URL,
  SOFTWARE_LIST,
  TRUSTED_CLIENTS,
  WHATSAPP_DISPLAY,
} from './data/portfolio';
import { COPY, type Lang } from './data/i18n';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'id';
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

export default function App() {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number>(0);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const heroSectionRef = useRef<HTMLElement>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [lang, t.metaTitle]);

  useEffect(() => {
    let wasDark = false;
    const handleBeforePrint = () => {
      wasDark = document.documentElement.classList.contains('dark');
      if (wasDark) {
        document.documentElement.classList.remove('dark');
      }
    };
    const handleAfterPrint = () => {
      if (wasDark) {
        document.documentElement.classList.add('dark');
      }
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleRequestService = (index: number) => {
    setSelectedServiceIndex(index);
    document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 transition-colors duration-200 dark:bg-dark-canvas dark:text-slate-200">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onLangChange={setLang}
      />

      <main>
        {/* Beranda / Hero */}
        <section
          id="beranda"
          ref={heroSectionRef}
          className="print-hero hero-backdrop hero-custom-cursor relative overflow-hidden border-b border-slate-200 text-navy transition-colors duration-200 dark:border-white/10 dark:text-white"
        >
          <HeroCursor sectionRef={heroSectionRef} />

          <div className="print-hero-inner relative z-10 mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-20">
            <div className="print-brand-bar hidden items-center justify-between gap-4 border-b border-navy/15 pb-3.5 mb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white p-1.5">
                  <img
                    src="./assets/aistudio/Favicon_Light_Mode_3696fc01.png"
                    alt="Logo Gelar Rizki Nugraha"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-navy">
                    Profil &amp; Portofolio
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">gelart.site</p>
                </div>
              </div>
              <div className="text-right font-mono text-[10px] leading-relaxed text-slate-600">
                <p>{WHATSAPP_DISPLAY}</p>
                <p>{CONTACT_EMAIL}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7 print-hero-copy">
                <p className="print-hero-kicker text-xs font-semibold tracking-wide text-gold-dark dark:text-coral-light">
                  {t.hero.kickerLeft}
                  <span aria-hidden="true" className="mx-2 text-coral">
                    ·
                  </span>
                  {t.hero.kickerRight}
                </p>

                <h1 className="print-hero-title mt-4 text-4xl font-extrabold tracking-tight text-navy dark:text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  Gelar Rizki Nugraha
                </h1>

                <p className="print-hero-subtitle mt-3 text-lg font-medium text-slate-700 dark:text-slate-200 sm:text-xl">
                  {t.hero.subtitle}
                </p>

                <p className="print-hero-lead mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.hero.lead}
                </p>

                <div className="no-print mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#portofolio"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light transition-colors whitespace-nowrap"
                  >
                    {t.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={DRIVE_FOLDER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-navy hover:border-navy hover:bg-white dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-white/50 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
                  >
                    {t.hero.secondaryCta}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 rounded-md px-3 py-3 text-sm font-medium text-slate-600 hover:text-navy dark:text-slate-300 dark:hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Printer className="h-4 w-4" />
                    {t.hero.printBtn}
                  </button>
                </div>
              </div>

              <div className="no-print flex flex-col items-center lg:col-span-5">
                <div className="h-[300px] w-full max-w-[420px] sm:h-[360px] lg:h-[390px]">
                  <HeroMultimedia3D theme={theme} className="h-full w-full" />
                </div>
                <p className="mt-1 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t.hero.sceneHint}
                </p>
              </div>
            </div>

            {/* Individual bordered containers for each intro summary stat */}
            <dl className="print-stats-grid mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="print-stat-card rounded-xl border border-slate-200/90 bg-white/95 p-5 transition-colors duration-200 dark:border-white/15 dark:bg-[#0B3236]/85"
                >
                  <dd className="print-stat-value text-xl font-bold tracking-tight text-navy tabular-nums dark:text-white sm:text-2xl">
                    {stat.value}
                  </dd>
                  <dt className="print-stat-label mt-1 text-xs font-medium text-slate-500 dark:text-slate-300">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="print-accent-stripe hidden" aria-hidden="true" />
        </section>

        {/* Instansi & Klien yang Pernah Dilayani (Bukti Sosial Terverifikasi) */}
        <section
          aria-label={t.clients.label}
          className="print-clients-band border-b border-slate-200 bg-white py-8 dark:border-white/10 dark:bg-dark-surface/60"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
                {t.clients.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.clients.note}</p>
            </div>
            <ul className="print-clients-grid mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {TRUSTED_CLIENTS.map((client) => (
                <li
                  key={client}
                  className="border-l-2 border-gold/60 pl-3 text-xs font-semibold text-navy/90 dark:border-gold-light/60 dark:text-slate-200"
                >
                  {client}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tentang & Kompetensi Profesional */}
        <section id="tentang" className="bg-white py-20 dark:bg-dark-canvas lg:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="print-about-grid grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
                  {t.about.kicker}
                </p>
                <h2 className="print-section-title mt-2 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-4xl">
                  {t.about.title}
                </h2>

                <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  <p>
                    <strong className="font-semibold text-navy dark:text-white">
                      {t.about.p1Start}
                    </strong>{' '}
                    {t.about.p1Rest}
                  </p>
                  <p>
                    {t.about.p2Start}{' '}
                    <strong className="font-semibold text-navy dark:text-white">
                      {t.about.p2Role}
                    </strong>{' '}
                    {t.about.p2Rest}
                  </p>
                  <p>{t.about.p3}</p>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pt-8">
                <div className="print-summary-card rounded-xl border border-slate-200 bg-surface-alt p-6 dark:border-white/10 dark:bg-dark-card sm:p-8">
                  <h3 className="text-lg font-bold text-navy dark:text-white">
                    {t.about.summaryTitle}
                  </h3>

                  <dl className="mt-5 divide-y divide-slate-200 text-sm dark:divide-white/10">
                    {t.about.qualifications.map((item) => (
                      <div key={item.label} className="py-3.5">
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.label}
                        </dt>
                        <dd className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.about.softwareLabel}
                      </dt>
                      <dd className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                        {SOFTWARE_LIST.join(' · ')}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Layanan Multimedia Kreatif */}
        <section
          id="layanan"
          className="border-t border-slate-200 bg-white py-20 dark:border-white/10 dark:bg-dark-canvas lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
                {t.services.kicker}
              </p>
              <h2 className="print-section-title mt-2 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-4xl">
                {t.services.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.services.lead}
              </p>
            </div>

            <div className="print-services-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {t.services.items.map((service, idx) => (
                <article
                  key={service.index}
                  className="print-service-card flex flex-col border-t border-slate-200 pt-6 dark:border-white/15"
                >
                  <span className="font-mono text-xs font-semibold text-gold-dark dark:text-gold-light tabular-nums">
                    {service.index}.
                  </span>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-navy dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRequestService(idx)}
                    className="no-print mt-5 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-navy hover:text-gold-dark dark:text-gold-light dark:hover:text-white transition-colors"
                  >
                    {t.services.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Portofolio Karya Terpilih */}
        <PortfolioSection lang={lang} />

        {/* Alur Kerja Proyek */}
        <section
          id="alur-kerja"
          className="border-t border-slate-200 bg-white py-20 dark:border-white/10 dark:bg-dark-canvas lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
                {t.workflow.kicker}
              </p>
              <h2 className="print-section-title mt-2 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-4xl">
                {t.workflow.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.workflow.lead}
              </p>
            </div>

            <div className="print-workflow-grid mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.workflow.steps.map((step) => (
                <div
                  key={step.index}
                  className="print-workflow-step border-t-2 border-navy pt-6 dark:border-gold-light/70"
                >
                  <span className="font-mono text-2xl font-semibold text-gold-dark dark:text-gold-light tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="mt-3 text-base font-bold leading-snug text-navy dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Legalitas, Sertifikasi & Kepatuhan */}
        <section
          id="legalitas"
          className="border-t border-slate-200 bg-surface-alt py-20 dark:border-white/10 dark:bg-dark-surface lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
                {t.legality.kicker}
              </p>
              <h2 className="print-section-title mt-2 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-4xl">
                {t.legality.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.legality.lead}
              </p>
            </div>

            <div className="print-legal-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {t.legality.items.map((item) => (
                <article
                  key={item.title}
                  className="print-legal-card flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-dark-card sm:p-7"
                >
                  <h3 className="text-lg font-bold text-navy dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-gold-dark dark:text-gold-light">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>

                  <dl className="mt-5 divide-y divide-slate-100 border-t border-slate-100 pt-2 text-xs dark:divide-white/10 dark:border-white/10">
                    {item.details.map((detail) => (
                      <div
                        key={detail.label}
                        className="flex items-center justify-between gap-3 py-2.5"
                      >
                        <dt className="text-slate-500 dark:text-slate-400 shrink-0">
                          {detail.label}
                        </dt>
                        <dd className="flex min-w-0 items-center justify-end gap-2 text-right">
                          <span
                            className={
                              detail.copyable
                                ? 'font-mono font-semibold text-navy tabular-nums truncate dark:text-white'
                                : 'text-slate-600 dark:text-slate-300'
                            }
                          >
                            {detail.value}
                          </span>
                          {detail.copyable && (
                            <CopyButton
                              value={detail.value}
                              label={t.legality.copy}
                              copiedLabel={t.legality.copied}
                            />
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>

            {/* Pendidikan & Pelatihan */}
            <div className="mt-14">
              <h3 className="text-xl font-bold text-navy dark:text-white">
                {t.legality.educationTitle}
              </h3>
              <div className="print-edu-list mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
                {t.legality.education.map((edu) => (
                  <div
                    key={edu.title}
                    className="print-edu-row grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400 sm:col-span-3">
                      {edu.period}
                    </span>
                    <span className="text-sm font-bold text-navy dark:text-white sm:col-span-5">
                      {edu.title}
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-300 sm:col-span-4 sm:text-right">
                      {edu.institution}
                      {edu.note ? ` · ${edu.note}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Riwayat Pengalaman & Penugasan */}
        <section
          id="pengalaman"
          className="border-t border-slate-200 bg-white py-20 dark:border-white/10 dark:bg-dark-canvas lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="print-kicker text-xs font-semibold text-gold-dark dark:text-gold-light">
                {t.experience.kicker}
              </p>
              <h2 className="print-section-title mt-2 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-4xl">
                {t.experience.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.experience.lead}
              </p>
            </div>

            <div className="print-exp-list mt-12 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
              {t.experience.items.map((exp) => (
                <article
                  key={`${exp.period}-${exp.role}`}
                  className="print-exp-item grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <span className="font-mono text-xs font-medium text-gold-dark dark:text-gold-light tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-lg font-bold text-navy dark:text-white">{exp.role}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {exp.organization}
                    </p>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {exp.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
              {t.experience.referenceNote}
            </p>
          </div>
        </section>

        {/* Kontak & Permintaan Penawaran */}
        <ContactSection
          lang={lang}
          selectedServiceIndex={selectedServiceIndex}
          onServiceIndexChange={setSelectedServiceIndex}
        />
      </main>

      <footer className="print-footer border-t border-slate-200 bg-white dark:border-white/10 dark:bg-dark-canvas">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center lg:px-8">
          <p>{t.footer.copyright}</p>
          <p className="hidden print:block font-mono text-[10px] text-navy">gelart.site</p>
          <div className="no-print flex items-center gap-6 font-medium text-navy dark:text-slate-200">
            <a
              href={DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-dark dark:hover:text-gold-light transition-colors whitespace-nowrap"
            >
              {t.footer.driveLink}
            </a>
            <a
              href="#beranda"
              className="inline-flex items-center gap-1 hover:text-gold-dark dark:hover:text-gold-light transition-colors whitespace-nowrap"
            >
              {t.footer.backToTop}
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
