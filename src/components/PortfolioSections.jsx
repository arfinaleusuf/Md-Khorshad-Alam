import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../context/useAppData';
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PillarIcon,
  PlayIcon,
} from './Icons';
import { LanguageToggle } from './LanguageToggle';
import { Reveal } from './Motion';

const BANGLA_TO_ASCII_DIGITS = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function formatTelHref(phoneText) {
  const ascii = phoneText.replace(/[০-৯]/g, (ch) => BANGLA_TO_ASCII_DIGITS[ch] || ch);
  const cleaned = ascii.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function SectionHeader({ eyebrow, title, subtitle, centered = false }) {
  return (
    <Reveal
      className={`mb-11 max-w-[720px] ${centered ? 'mx-auto text-center' : ''}`}
    >
      <span className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-civic-red-600/20 bg-civic-red-50 px-3.5 py-1 text-[13px] font-bold tracking-wide text-civic-red-600 uppercase">
        <span className="inline-block h-2 w-2 rounded-full bg-civic-red-500" aria-hidden="true" />
        <span>{eyebrow}</span>
      </span>
      <h2 className="mb-3 font-display text-[1.85rem] leading-[1.25] text-ink-900 sm:text-[2.45rem]">
        {title}
      </h2>
      <p className="text-[1.04rem] text-ink-500">{subtitle}</p>
    </Reveal>
  );
}

export function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section
      className="relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20"
      style={{
        background:
          'radial-gradient(circle at 86% 75%, rgba(190, 24, 42, 0.5) 0%, rgba(190, 24, 42, 0) 46%), linear-gradient(135deg, #02241b 0%, #033d2e 55%, #3d0b14 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wide text-[#ffd6da] uppercase">
          <span className="inline-block h-2 w-2 rounded-full bg-civic-red-500" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
        <h1 className="mb-2.5 max-w-3xl font-display text-3xl leading-tight font-bold sm:text-[2.6rem]">
          {title}
        </h1>
        <p className="max-w-2xl text-base text-white/85 sm:text-lg">{subtitle}</p>
      </div>
      <svg
        className="pointer-events-none absolute inset-x-0 -bottom-px h-7 w-full sm:h-10"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,42 C360,0 1080,0 1440,42 L1440,70 L0,70 Z" fill="#f8faf8" />
      </svg>
    </section>
  );
}

export function AboutSection({ about, showBannerHeader = true, actionLink = null }) {
  return (
    <section id="about" className="py-16 sm:py-21">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            {showBannerHeader && (
              <SectionHeader
                eyebrow={about.eyebrow}
                title={about.title}
                subtitle={about.subtitle}
              />
            )}
            <Reveal delay={80} className="flex flex-col gap-4 text-[1.02rem] text-ink-700">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
              <blockquote className="mt-2 rounded-[14px] border border-border-soft border-l-[5px] border-l-civic-red-600 bg-civic-green-50 p-5 sm:p-6">
                <p className="mb-2 font-display text-[1.14rem] font-semibold text-ink-900">
                  {about.quote}
                </p>
                <footer className="text-sm font-bold text-civic-green-800">
                  {about.quoteAuthor}
                </footer>
              </blockquote>

              {actionLink && (
                <div className="pt-2">
                  <Link
                    to={actionLink.to}
                    className="inline-flex items-center gap-2 rounded-lg bg-civic-green-800 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,106,78,0.22)] transition hover:-translate-y-0.5 hover:bg-civic-green-900"
                  >
                    <span>{actionLink.label}</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              )}
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {about.pillars.map((pillar, index) => {
              const isRedAccent = index === 1 || index === 2;
              return (
                <Reveal key={pillar.title} delay={index * 90}>
                  <article className="h-full rounded-[14px] border border-border-soft bg-white p-5.5 shadow-[0_2px_10px_rgba(4,78,59,0.06)] transition duration-300 hover:-translate-y-1 hover:border-civic-green-700 hover:shadow-[0_12px_26px_rgba(4,78,59,0.1)]">
                    <div
                      className={`mb-3.5 grid h-11 w-11 place-items-center rounded-[11px] ${
                        isRedAccent
                          ? 'bg-civic-red-100 text-civic-red-600'
                          : 'bg-civic-green-100 text-civic-green-800'
                      }`}
                    >
                      <PillarIcon index={index} />
                    </div>
                    <h3 className="mb-1.5 text-[1.05rem] font-bold text-ink-900">
                      {pillar.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-500">{pillar.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisionSection({ vision, limit = null, actionLink = null, showHeader = true }) {
  const cards = limit ? vision.cards.slice(0, limit) : vision.cards;

  return (
    <section
      id="vision"
      className="border-y border-border-soft bg-gradient-to-b from-[#f1f7f4] to-[#f8faf8] py-16 sm:py-21"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5">
        {showHeader && (
          <SectionHeader
            eyebrow={vision.eyebrow}
            title={vision.title}
            subtitle={vision.subtitle}
            centered
          />
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <Reveal key={card.num} delay={idx * 85}>
              <article className="relative flex h-full flex-col gap-3.5 overflow-hidden rounded-[14px] border border-border-soft bg-white p-6 shadow-[0_2px_10px_rgba(4,78,59,0.06)] transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-civic-green-800 before:to-civic-red-600 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(4,78,59,0.1)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-civic-red-600/20 bg-civic-red-50 px-2.5 py-0.5 font-num text-sm font-bold tabular-nums text-civic-red-600">
                    {card.num}
                  </span>
                  <span className="text-civic-green-800">
                    <CheckIcon size={20} />
                  </span>
                </div>
                <h3 className="text-[1.15rem] font-bold text-ink-900">{card.title}</h3>
                <ul className="flex flex-col gap-2">
                  {card.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[14.5px] text-ink-700"
                    >
                      <span className="mt-0.5 shrink-0 text-civic-green-800">
                        <CheckIcon size={16} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {actionLink && (
          <div className="mt-10 text-center">
            <Link
              to={actionLink.to}
              className="inline-flex items-center gap-2 rounded-lg bg-civic-red-600 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(218,41,56,0.25)] transition hover:-translate-y-0.5 hover:bg-civic-red-700"
            >
              <span>{actionLink.label}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function InitiativesSection({ initiatives, showHeader = true, limit = null, actionLink = null }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredByCat =
    selectedCategory === 'all'
      ? initiatives.items
      : initiatives.items.filter((item) => item.category === selectedCategory);

  const visibleItems = limit ? filteredByCat.slice(0, limit) : filteredByCat;

  return (
    <section id="initiatives" className="py-16 sm:py-21">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        {showHeader && (
          <SectionHeader
            eyebrow={initiatives.eyebrow}
            title={initiatives.title}
            subtitle={initiatives.subtitle}
            centered
          />
        )}

        <div className="mb-9 flex flex-wrap justify-center gap-2.5" role="tablist" aria-label={initiatives.eyebrow}>
          {initiatives.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`cursor-pointer rounded-full border-[1.5px] px-4.5 py-2 text-sm font-semibold transition ${
                selectedCategory === cat.id
                  ? 'border-civic-green-800 bg-civic-green-800 text-white shadow-[0_6px_16px_rgba(0,106,78,0.22)]'
                  : 'border-border-strong bg-white text-ink-700 hover:border-civic-green-800 hover:text-civic-green-800'
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <Reveal key={`${selectedCategory}-${item.id}`} delay={idx * 75}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-[14px] border border-border-soft bg-white p-6 shadow-[0_2px_10px_rgba(4,78,59,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(4,78,59,0.1)]">
                <div>
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-civic-green-100 px-3 py-1 text-xs font-bold text-civic-green-900">
                      {item.categoryLabel}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        item.status === 'done'
                          ? 'bg-[#e6f4ef] text-[#044e3b]'
                          : 'bg-civic-red-100 text-civic-red-700'
                      }`}
                    >
                      {item.status === 'done'
                        ? initiatives.statusDone
                        : initiatives.statusOngoing}
                    </span>
                  </div>
                  <h3 className="mb-2 text-[1.12rem] font-bold text-ink-900">{item.title}</h3>
                  <p className="text-[14.5px] text-ink-500">{item.desc}</p>
                </div>
                <div className="flex items-center gap-2 border-t border-dashed border-border-strong pt-3.5 text-[13.5px] font-bold text-civic-green-800">
                  <CheckIcon size={16} />
                  <span>{item.impact}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {actionLink && (
          <div className="mt-10 text-center">
            <Link
              to={actionLink.to}
              className="inline-flex items-center gap-2 rounded-lg bg-civic-green-800 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,106,78,0.22)] transition hover:-translate-y-0.5 hover:bg-civic-green-900"
            >
              <span>{actionLink.label}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function JourneySection({ journey }) {
  return (
    <section
      id="journey"
      className="border-y border-border-soft bg-gradient-to-b from-[#f1f7f4] to-[#f8faf8] py-16 sm:py-21"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <SectionHeader
          eyebrow={journey.eyebrow}
          title={journey.title}
          subtitle={journey.subtitle}
          centered
        />

        <div className="relative mx-auto flex max-w-[860px] flex-col gap-6 before:absolute before:top-2.5 before:bottom-2.5 before:left-[22px] before:w-[3px] before:rounded before:bg-gradient-to-b before:from-civic-green-800 before:to-civic-red-600">
          {journey.milestones.map((item, idx) => {
            const isOdd = idx % 2 === 0;
            return (
              <Reveal key={item.year} delay={idx * 100} className="relative pl-16">
                <span
                  className={`absolute top-5 left-[11px] h-6 w-6 rounded-full border-4 border-white ${
                    isOdd
                      ? 'bg-civic-green-800 ring-2 ring-civic-red-600'
                      : 'bg-civic-red-600 ring-2 ring-civic-green-800'
                  }`}
                  aria-hidden="true"
                />
                <article className="rounded-[14px] border border-border-soft bg-white p-5.5 shadow-[0_2px_10px_rgba(4,78,59,0.06)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(4,78,59,0.09)] sm:p-6">
                  <span className="mb-2 inline-block rounded-full bg-civic-red-50 px-3 py-0.5 font-num text-[13px] font-bold tabular-nums text-civic-red-600">
                    {item.year}
                  </span>
                  <h3 className="mb-1.5 text-[1.12rem] font-bold text-ink-900">{item.title}</h3>
                  <p className="text-[15px] text-ink-500">{item.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function EventsSection({ events, showHeader = true }) {
  return (
    <section id="events" className="py-16 sm:py-21">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        {showHeader && (
          <SectionHeader
            eyebrow={events.eyebrow}
            title={events.title}
            subtitle={events.subtitle}
            centered
          />
        )}

        <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.cards.map((ev, idx) => (
            <Reveal key={ev.title} delay={idx * 90}>
              <article className="flex h-full flex-col overflow-hidden rounded-[14px] border border-border-soft bg-white shadow-[0_2px_10px_rgba(4,78,59,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(4,78,59,0.1)]">
                <div className="flex items-center justify-between border-b-[3px] border-civic-red-500 bg-gradient-to-r from-civic-green-900 to-civic-green-800 px-5 py-4 text-white">
                  <span className="text-sm font-bold">{ev.date}</span>
                  <span className="rounded-full bg-civic-red-500/90 px-2.5 py-0.5 text-xs font-bold">
                    {ev.type}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-5.5">
                  <h3 className="text-[1.08rem] font-bold text-ink-900">{ev.title}</h3>
                  <p className="text-[14.5px] text-ink-500">{ev.desc}</p>
                  <div className="mt-auto flex items-center gap-1.5 pt-2.5 text-[13.5px] font-semibold text-civic-green-800">
                    <MapPinIcon size={16} />
                    <span>{ev.location}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {events.voices.map((voice, idx) => (
            <Reveal key={voice.person} delay={idx * 100}>
              <article
                className={`h-full rounded-[14px] border border-border-soft border-l-4 bg-white p-6 shadow-[0_2px_10px_rgba(4,78,59,0.06)] transition duration-300 hover:-translate-y-0.5 ${
                  idx % 2 === 1 ? 'border-l-civic-red-600' : 'border-l-civic-green-800'
                }`}
              >
                <p className="mb-4 text-base text-ink-700 italic">{voice.quote}</p>
                <div className="text-[15px] font-bold text-ink-900">{voice.person}</div>
                <div className="text-[13px] text-ink-500">{voice.role}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideosSection({
  videos,
  limit = null,
  actionLink = null,
  showWhenEmpty = false,
}) {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  const items = videos?.items || [];
  if (items.length === 0 && !showWhenEmpty) {
    return null;
  }

  const visibleItems = limit ? items.slice(0, limit) : items;

  return (
    <section id="videos" className="py-16 sm:py-21">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <SectionHeader
          eyebrow={videos.eyebrow}
          title={videos.title}
          subtitle={videos.subtitle}
          centered
        />

        {visibleItems.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border-strong bg-white p-8 text-center text-sm font-medium text-ink-500">
            {videos.emptyText}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((vid, idx) => (
              <Reveal key={vid.videoId || vid.id} delay={idx * 80}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border-soft bg-white text-left shadow-[0_4px_16px_rgba(4,78,59,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(4,78,59,0.14)]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-civic-green-950">
                    <img
                      src={vid.thumbnail || `https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg`}
                      alt={vid.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-civic-red-600 text-white shadow-[0_10px_25px_rgba(218,41,56,0.45)] ring-4 ring-white/30 transition group-hover:scale-110">
                        <PlayIcon size={22} />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <h3 className="line-clamp-2 text-[1.02rem] leading-snug font-bold text-ink-900 group-hover:text-civic-green-800">
                      {vid.title}
                    </h3>
                    <div className="flex items-center justify-between gap-2 border-t border-border-soft pt-3 text-xs font-semibold text-ink-500">
                      <span>
                        {vid.publishedAt
                          ? new Date(vid.publishedAt).toLocaleDateString()
                          : ''}
                      </span>
                      <span className="text-civic-red-600">{videos.watchLabel} →</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}

        {actionLink && items.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              to={actionLink.to}
              className="inline-flex items-center gap-2 rounded-lg bg-civic-green-800 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,106,78,0.22)] transition hover:-translate-y-0.5 hover:bg-civic-green-900"
            >
              <span>{actionLink.label}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>

      {/* Interactive YouTube Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-civic-green-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5 text-white">
              <h3 className="truncate font-display text-base font-bold sm:text-lg">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg bg-white/10 text-white transition hover:bg-civic-red-600"
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function ContactSection({ contact, showHeader = true }) {
  const { addCitizenMessage } = useAppData();
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    ward: '',
    topicIndex: '0',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    setSubmitted(false);

    const result = await addCitizenMessage({
      name: formState.name,
      phone: formState.phone,
      ward: formState.ward,
      topic: contact.form.topics[Number(formState.topicIndex)] || contact.form.topics[0],
      message: formState.message,
    });

    setSubmitting(false);
    if (result.ok) {
      setSubmitted(true);
      setFormState({
        name: '',
        phone: '',
        ward: '',
        topicIndex: '0',
        message: '',
      });
    } else {
      setSubmitError(result.error || 'Could not send message. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border-soft bg-gradient-to-b from-[#f1f7f4] to-[#f8faf8] py-16 sm:py-21"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5">
        {showHeader && (
          <SectionHeader
            eyebrow={contact.eyebrow}
            title={contact.title}
            subtitle={contact.subtitle}
            centered
          />
        )}

        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal direction="left">
          <aside className="rounded-[22px] border-t-[5px] border-civic-red-500 bg-gradient-to-br from-civic-green-950 to-civic-green-900 p-7 text-white shadow-[0_20px_45px_rgba(2,44,34,0.18)] sm:p-8.5">
            <h3 className="mb-2.5 font-display text-2xl">{contact.panelTitle}</h3>
            <p className="mb-7 text-[15px] text-white/85">{contact.panelDesc}</p>

            <div className="mb-7 flex flex-col gap-4.5">
              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/10 text-[#ff8e99]">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#a9e3cb]">
                    {contact.info.officeLabel}
                  </div>
                  <div className="text-[15px] font-semibold text-white">
                    {contact.info.officeVal}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/10 text-[#ff8e99]">
                  <PhoneIcon size={18} />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#a9e3cb]">
                    {contact.info.phoneLabel}
                  </div>
                  <a
                    href={formatTelHref(contact.info.phoneVal)}
                    className="inline-block text-[15px] font-semibold text-white underline-offset-4 transition hover:text-[#ff9aa4] hover:underline"
                  >
                    {contact.info.phoneVal}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/10 text-[#ff8e99]">
                  <MailIcon size={18} />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#a9e3cb]">
                    {contact.info.emailLabel}
                  </div>
                  <a
                    href={`mailto:${contact.info.emailVal}`}
                    className="inline-block text-[15px] font-semibold text-white underline-offset-4 transition hover:text-[#ff9aa4] hover:underline"
                  >
                    {contact.info.emailVal}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/10 text-[#ff8e99]">
                  <ClockIcon size={18} />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#a9e3cb]">
                    {contact.info.hoursLabel}
                  </div>
                  <div className="text-[15px] font-semibold text-white">
                    {contact.info.hoursVal}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 border-t border-white/15 pt-5">
              {contact.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13.5px] font-semibold text-white transition hover:border-civic-red-600 hover:bg-civic-red-600"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </aside>
          </Reveal>

          <Reveal direction="right" delay={100}>
          <form
            className="rounded-[22px] border border-border-soft bg-white p-7 shadow-[0_10px_30px_rgba(4,78,59,0.09)] sm:p-8.5"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="citizen-name" className="text-sm font-bold text-ink-900">
                  {contact.form.nameLabel}
                </label>
                <input
                  id="citizen-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder={contact.form.namePlaceholder}
                  className="w-full rounded-lg border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-[15px] text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="citizen-phone" className="text-sm font-bold text-ink-900">
                  {contact.form.phoneLabel}
                </label>
                <input
                  id="citizen-phone"
                  name="phone"
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder={contact.form.phonePlaceholder}
                  className="w-full rounded-lg border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-[15px] text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="citizen-ward" className="text-sm font-bold text-ink-900">
                  {contact.form.wardLabel}
                </label>
                <input
                  id="citizen-ward"
                  name="ward"
                  type="text"
                  value={formState.ward}
                  onChange={handleChange}
                  placeholder={contact.form.wardPlaceholder}
                  className="w-full rounded-lg border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-[15px] text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="citizen-topic" className="text-sm font-bold text-ink-900">
                  {contact.form.topicLabel}
                </label>
                <select
                  id="citizen-topic"
                  name="topicIndex"
                  value={formState.topicIndex}
                  onChange={handleChange}
                  className="w-full rounded-lg border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-[15px] text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                >
                  {contact.form.topics.map((topic, index) => (
                    <option key={topic} value={String(index)}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="citizen-message" className="text-sm font-bold text-ink-900">
                  {contact.form.messageLabel}
                </label>
                <textarea
                  id="citizen-message"
                  name="message"
                  rows="4"
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder={contact.form.messagePlaceholder}
                  className="w-full rounded-lg border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-[15px] text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-civic-green-800 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,106,78,0.22)] transition hover:-translate-y-0.5 hover:bg-civic-green-900 disabled:opacity-65"
                >
                  <span>{submitting ? '...' : contact.form.submitBtn}</span>
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            {submitError && (
              <div
                className="mt-4 rounded-lg border border-civic-red-600/35 bg-civic-red-50 px-4 py-3.5 text-[14.5px] font-semibold text-civic-red-700"
                role="alert"
              >
                {submitError}
              </div>
            )}

            {submitted && (
              <div
                className="mt-4 rounded-lg border border-civic-green-700 bg-civic-green-50 px-4 py-3.5 text-[14.5px] font-semibold text-civic-green-950"
                role="status"
              >
                {contact.form.successMsg}
              </div>
            )}
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function HomeCtaBanner({ cta }) {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <Reveal direction="scale">
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-[22px] border-t-4 border-civic-red-500 p-8 text-white shadow-[0_20px_45px_rgba(2,44,34,0.16)] md:flex-row md:items-center sm:p-11"
            style={{
              background:
                'radial-gradient(circle at 90% 25%, rgba(244, 42, 65, 0.25) 0%, rgba(244, 42, 65, 0) 45%), linear-gradient(135deg, #022c22 0%, #044e3b 60%, #006a4e 100%)',
            }}
          >
            <div className="max-w-2xl">
              <span className="mb-2.5 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#ffd6da] uppercase">
                {cta.ctaEyebrow}
              </span>
              <h2 className="mb-2 font-display text-2xl font-bold sm:text-3xl">
                {cta.ctaTitle}
              </h2>
              <p className="text-[15.5px] text-white/85">{cta.ctaSubtitle}</p>
            </div>
            <Link
              to="/contact"
              className="btn-shimmer inline-flex shrink-0 items-center gap-2 rounded-lg bg-civic-red-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(218,41,56,0.3)] transition hover:-translate-y-0.5 hover:bg-civic-red-700"
            >
              <span>{cta.ctaButton}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ content, lang, onToggleLang }) {
  const { isAdmin } = useAppData();

  return (
    <footer className="border-t-4 border-civic-red-600 bg-civic-green-950 pt-13 pb-28 text-white/85 md:pb-7">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <div className="grid grid-cols-1 gap-9 border-b border-white/15 pb-9 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <h3 className="mb-2.5 font-display text-xl text-white">
              {content.footer.name}
            </h3>
            <p className="max-w-[400px] text-[14.5px] text-white/75">
              {content.footer.desc}
            </p>
          </div>

          <div className="hidden md:block">
            <h4 className="mb-3.5 text-[15.5px] font-bold text-white">
              {content.footer.quickTitle}
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {content.nav.links.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition hover:text-[#ff8e99]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[15.5px] font-bold text-white">
              {content.footer.officeTitle}
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>{content.contact.info.officeVal}</li>
              <li>
                <a
                  href={formatTelHref(content.contact.info.phoneVal)}
                  className="transition hover:text-[#ff8e99] hover:underline"
                >
                  {content.contact.info.phoneVal}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${content.contact.info.emailVal}`}
                  className="transition hover:text-[#ff8e99] hover:underline"
                >
                  {content.contact.info.emailVal}
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-3 pt-1.5">
                <LanguageToggle lang={lang} onToggleLang={onToggleLang} />
                <Link
                  to="/admin"
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white/90 transition hover:border-civic-red-500 hover:bg-civic-red-600"
                >
                  {isAdmin
                    ? lang === 'bn'
                      ? 'অ্যাডমিন প্যানেল (সক্রিয়)'
                      : 'Admin Panel (Active)'
                    : lang === 'bn'
                      ? 'অ্যাডমিন লগইন'
                      : 'Admin Login'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5.5 text-[13.5px] text-white/70">
          <span>{content.footer.copyright}</span>
          <span>{content.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
