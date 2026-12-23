import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import {
  CONTACT_EMAIL,
  DRIVE_FOLDER_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/portfolio';
import { COPY, type Lang } from '../data/i18n';
import { CopyButton } from './CopyButton';

interface ContactSectionProps {
  lang: Lang;
  selectedServiceIndex: number;
  onServiceIndexChange: (index: number) => void;
}

export function ContactSection({
  lang,
  selectedServiceIndex,
  onServiceIndexChange,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [timeline, setTimeline] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  const t = COPY[lang].contact;
  const serviceOptions = useMemo(
    () => [
      ...COPY[lang].services.items.map((s) => s.title),
      COPY[lang].services.otherOption,
    ],
    [lang],
  );
  const selectedService = serviceOptions[selectedServiceIndex] ?? serviceOptions[0];

  const briefMessage = useMemo(() => {
    return [
      t.briefGreeting,
      t.briefIntro,
      '',
      `• ${t.briefFieldName}: ${senderName.trim() || t.briefNotProvided}`,
      `• ${t.briefFieldService}: ${selectedService}`,
      `• ${t.briefFieldTimeline}: ${timeline.trim() || t.briefFlexible}`,
      `• ${t.briefFieldDesc}: ${projectDesc.trim() || t.briefNotProvided}`,
      '',
      t.briefClosing,
    ].join('\n');
  }, [t, senderName, selectedService, timeline, projectDesc]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(briefMessage)}`;
  }, [briefMessage]);

  const mailtoUrl = useMemo(() => {
    const subject = `${t.emailSubjectPrefix}: ${selectedService} — ${senderName.trim() || t.emailFallbackClient}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefMessage)}`;
  }, [t, selectedService, senderName, briefMessage]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefMessage);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <section
      id="kontak"
      className="print-contact-section border-t border-slate-200 bg-surface-alt py-20 dark:border-white/10 dark:bg-dark-surface lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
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

        <div className="print-contact-grid mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="print-contact-panel lg:col-span-5">
            <h3 className="text-lg font-bold text-navy dark:text-white">{t.infoTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.infoLead}
            </p>

            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.providerNameLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy dark:text-white">
                  Gelar Rizki Nugraha, S.Kom
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.whatsappLabel}
                </dt>
                <dd className="mt-1 flex items-center justify-between gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-semibold text-navy hover:text-gold-dark dark:text-white dark:hover:text-gold-light transition-colors tabular-nums"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <CopyButton value={WHATSAPP_DISPLAY} label={t.copy} copiedLabel={t.copied} />
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.emailLabel}
                </dt>
                <dd className="mt-1 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-semibold text-navy hover:text-gold-dark dark:text-white dark:hover:text-gold-light transition-colors truncate"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <CopyButton value={CONTACT_EMAIL} label={t.copy} copiedLabel={t.copied} />
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.locationLabel}
                </dt>
                <dd className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {t.locationValue}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.archiveLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={DRIVE_FOLDER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark dark:text-gold-light dark:hover:text-white transition-colors"
                  >
                    {t.archiveCta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="no-print rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-dark-card sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-navy dark:text-white">{t.formTitle}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t.formLead}</p>
              </div>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 space-y-5"
              aria-label={t.formAriaLabel}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="senderName"
                    className="block text-xs font-semibold text-navy dark:text-slate-200"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none dark:border-white/15 dark:bg-dark-canvas dark:text-white dark:placeholder:text-slate-500 dark:focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="block text-xs font-semibold text-navy dark:text-slate-200"
                  >
                    {t.serviceLabel}
                  </label>
                  <select
                    id="serviceType"
                    value={selectedServiceIndex}
                    onChange={(e) => onServiceIndexChange(Number(e.target.value))}
                    className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-navy focus:outline-none dark:border-white/15 dark:bg-dark-canvas dark:text-white dark:focus:border-gold"
                  >
                    {serviceOptions.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="timeline"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  {t.timelineLabel}
                </label>
                <input
                  id="timeline"
                  type="text"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder={t.timelinePlaceholder}
                  className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none dark:border-white/15 dark:bg-dark-canvas dark:text-white dark:placeholder:text-slate-500 dark:focus:border-gold"
                />
              </div>

              <div>
                <label
                  htmlFor="projectDesc"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  {t.descLabel}
                </label>
                <textarea
                  id="projectDesc"
                  rows={4}
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                  placeholder={t.descPlaceholder}
                  className="mt-2 w-full resize-y rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none dark:border-white/15 dark:bg-dark-canvas dark:text-white dark:placeholder:text-slate-500 dark:focus:border-gold"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.sendWa}
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-navy hover:bg-slate-50 dark:border-white/15 dark:bg-dark-surface dark:text-white dark:hover:border-gold/50 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" />
                  {t.sendEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        {t.briefCopied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.copyBrief}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
