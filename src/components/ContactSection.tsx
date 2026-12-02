import { FormEvent, MouseEvent, useState } from 'react';
import { CheckCircle2, ChevronDown, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { DIRECTOR_PROFILE } from '../data/directorData';
import { CINEMATIC_EASE, SectionTransition } from './SectionTransition';

const SUBSCRIPTION_STORAGE_KEY = 'samsulhuda_updates_email';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_3D_CLASS =
  'mt-2 w-full rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-[inset_0_2px_5px_rgba(15,23,42,0.08),0_1px_0_rgba(255,255,255,0.95)] transition-all duration-150 focus:border-[#E11D48] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E11D48]/25 dark:border-white/10 dark:bg-[#080D17] dark:text-white dark:placeholder:text-slate-500 dark:shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),0_1px_0_rgba(255,255,255,0.06)] dark:focus:bg-[#0A101D]';

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState('Music Video Direction');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string>(() => {
    try {
      return window.localStorage.getItem(SUBSCRIPTION_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [subscribeError, setSubscribeError] = useState('');

  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(relX);
    mouseY.set(relY);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !brief.trim()) {
      setError('Please complete your name, phone or email, and project brief.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = subscribeEmail.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setSubscribeError('Please enter a valid email address.');
      return;
    }
    setSubscribeError('');
    setSubscribedEmail(trimmed);
    setSubscribeEmail('');
    try {
      window.localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleResetSubscription = () => {
    setSubscribedEmail('');
    setSubscribeError('');
    try {
      window.localStorage.removeItem(SUBSCRIPTION_STORAGE_KEY);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const buildWhatsappDirectUrl = () => {
    const text = encodeURIComponent(
      `Hello Samsul Huda, I'm ${name || 'a producer/artist'} (${contact || 'N/A'}) inquiring about ${projectType}: ${brief}`
    );
    return `${DIRECTOR_PROFILE.whatsappUrl}?text=${text}`;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Shoot Booking Enquiry: ${projectType} — ${name}`);
    const body = encodeURIComponent(
      `Name / Label: ${name}\nContact: ${contact}\nProject Type: ${projectType}\n\nProject Brief:\n${brief}`
    );
    return `mailto:${DIRECTOR_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-200 bg-[#F8FAFC] py-20 lg:py-28 transition-colors duration-200 dark:border-white/10 dark:bg-[#0B101B]"
    >
      {/* Subtle studio lighting backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#E11D48]/[0.06] blur-[120px] dark:bg-[#E11D48]/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[320px] w-[320px] rounded-full bg-indigo-500/[0.04] blur-[110px] dark:bg-indigo-500/[0.06]"
      />

      <SectionTransition className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Direct Details & Updates */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E11D48]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
                Contact
              </p>
            </div>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tight text-[#0B101B] dark:text-white [text-wrap:balance]">
              Let&apos;s Make
              <br />
              The Next Hit.
            </h2>

            <div className="mt-8 space-y-3.5 text-sm text-slate-700 dark:text-slate-300">
              <p className="flex items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#E11D48] shadow-sm dark:border-white/10 dark:bg-[#121A2C] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${DIRECTOR_PROFILE.email}`}
                  className="hover:text-[#0B101B] dark:hover:text-white transition-colors"
                >
                  {DIRECTOR_PROFILE.email}
                </a>
              </p>
              <p className="flex items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#E11D48] shadow-sm dark:border-white/10 dark:bg-[#121A2C] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <Phone className="h-4 w-4" />
                </span>
                <a
                  href={`tel:${DIRECTOR_PROFILE.phone.replace(/\s|-/g, '')}`}
                  className="tabular-nums hover:text-[#0B101B] dark:hover:text-white transition-colors"
                >
                  {DIRECTOR_PROFILE.phone}
                </a>
              </p>
              <p className="flex items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#E11D48] shadow-sm dark:border-white/10 dark:bg-[#121A2C] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{DIRECTOR_PROFILE.address}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {DIRECTOR_PROFILE.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="neon-hover rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 shadow-sm hover:-translate-y-0.5 hover:text-[#0B101B] dark:border-white/15 dark:bg-[#101726]/80 dark:text-slate-200 dark:shadow-[0_4px_12px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:text-white whitespace-nowrap focus-visible:outline-none"
                >
                  {social.name}
                </a>
              ))}
            </div>

            <div className="mt-4">
              <a
                href={DIRECTOR_PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="neon-hover inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-[#22C55E] to-[#15803D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_0_#14532D,0_10px_20px_-6px_rgba(22,163,74,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] hover:brightness-110 active:translate-y-[2px] whitespace-nowrap focus-visible:outline-none"
              >
                WhatsApp Direct
              </a>
            </div>

            {/* Minimal Project Updates Email Subscription */}
            <div className="mt-9 max-w-md border-t border-slate-200 pt-8 dark:border-white/10">
              <label
                htmlFor="updates-email"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-800 dark:text-slate-300"
              >
                Project Updates
              </label>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Get notified about upcoming music videos, dramas, and premieres.
              </p>

              <AnimatePresence mode="wait">
                {subscribedEmail ? (
                  <motion.div
                    key="subscribed"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                    className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-[#101726] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  >
                    <div className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200 min-w-0">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="truncate">
                        Subscribed as{' '}
                        <span className="font-medium text-[#0B101B] dark:text-white">{subscribedEmail}</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetSubscription}
                      className="text-xs font-medium text-slate-500 underline underline-offset-4 transition-colors hover:text-[#0B101B] dark:text-slate-400 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      Change
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="subscribe-form"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                    onSubmit={handleSubscribe}
                    className="mt-4"
                    noValidate
                  >
                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <input
                        id="updates-email"
                        type="email"
                        autoComplete="email"
                        value={subscribeEmail}
                        onChange={(e) => {
                          setSubscribeEmail(e.target.value);
                          if (subscribeError) setSubscribeError('');
                        }}
                        placeholder="Enter your email address"
                        className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-[inset_0_2px_4px_rgba(15,23,42,0.06)] focus:border-[#E11D48] focus:outline-none focus:ring-2 focus:ring-[#E11D48]/25 dark:border-white/15 dark:bg-[#080D17] dark:text-white dark:placeholder:text-slate-500 dark:shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]"
                      />
                      <button
                        type="submit"
                        className="neon-hover rounded-xl border border-[#0B101B] bg-[#0B101B] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm hover:bg-slate-800 dark:border-white/20 dark:bg-white dark:text-[#0B101B] dark:shadow-[0_4px_12px_rgba(0,0,0,0.35)] dark:hover:bg-[#141A28] dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none"
                      >
                        Subscribe
                      </button>
                    </div>
                    {subscribeError && (
                      <p role="alert" className="mt-2 text-xs font-medium text-[#E11D48] dark:text-[#FB7185]">
                        {subscribeError}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Elevated Rounded 3D Booking Box Form */}
          <div className="relative lg:col-span-6 [perspective:1200px]">
            {/* Ambient crimson under-glow giving depth behind the 3D slab */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#E11D48]/20 via-transparent to-amber-500/10 blur-2xl opacity-75"
            />

            <motion.div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX: smoothRotateX,
                      rotateY: smoothRotateY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative rounded-3xl border-t border-t-white border-x border-x-slate-200/90 border-b-[5px] border-b-slate-300 bg-gradient-to-b from-white via-[#FAFBFD] to-[#F1F5F9] p-7 sm:p-9 shadow-[0_28px_56px_-14px_rgba(15,23,42,0.16),0_12px_24px_-8px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,1)] dark:border-t-white/20 dark:border-x-white/10 dark:border-b-[#050811] dark:from-[#172138] dark:via-[#11192B] dark:to-[#0D1322] dark:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9),0_14px_28px_-10px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.16)]"
            >
              {/* Subtle specular top bevel accent */}
              <div
                aria-hidden="true"
                className="mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#E11D48] via-[#FB7185] to-[#F59E0B]"
              />

              <div className="mb-6">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#0B101B] dark:text-white">
                  Book a Production
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Share your concept, dates, and label details for a direct response.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                    className="py-4"
                  >
                    <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-6 w-6 shrink-0" />
                      <h4 className="font-display text-2xl font-bold uppercase text-[#0B101B] dark:text-white">
                        Enquiry Ready to Dispatch
                      </h4>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Thank you, <span className="font-semibold text-[#0B101B] dark:text-white">{name}</span>. Your{' '}
                      <span className="text-[#0B101B] dark:text-white">{projectType}</span> brief has been prepared.
                      Choose how you would like to send it directly to Md Samsul Huda&apos;s
                      production desk:
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsappDirectUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="neon-hover inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#22C55E] to-[#15803D] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_0_#14532D] hover:brightness-110 focus-visible:outline-none"
                      >
                        Send via WhatsApp
                      </a>
                      <a
                        href={buildMailtoUrl()}
                        className="neon-hover inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#F43F5E] to-[#BE123C] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_0_#881337] hover:brightness-110 focus-visible:outline-none"
                      >
                        Open Email Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setContact('');
                          setBrief('');
                        }}
                        className="neon-hover rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/20 dark:bg-transparent dark:text-slate-300 dark:hover:bg-[#141A28] dark:hover:text-white focus-visible:outline-none"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Artist / label / producer name"
                        className={INPUT_3D_CLASS}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-contact"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        >
                          Phone or Email
                        </label>
                        <input
                          id="booking-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+880... or email"
                          className={INPUT_3D_CLASS}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-type"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        >
                          Production Type
                        </label>
                        <div className="relative mt-2">
                          <select
                            id="booking-type"
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            className="w-full appearance-none rounded-xl border border-slate-200/90 bg-slate-50/90 py-3 pl-4 pr-10 text-sm text-slate-900 shadow-[inset_0_2px_5px_rgba(15,23,42,0.08),0_1px_0_rgba(255,255,255,0.95)] transition-all duration-150 focus:border-[#E11D48] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E11D48]/25 dark:border-white/10 dark:bg-[#080D17] dark:text-white dark:shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),0_1px_0_rgba(255,255,255,0.06)] dark:focus:bg-[#0A101D]"
                          >
                            <option value="Music Video Direction">Music Video Direction</option>
                            <option value="Television Drama">Television Drama</option>
                            <option value="Short Film / Cinema">Short Film / Cinema</option>
                            <option value="Acting / Model Booking">Acting / Model Booking</option>
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-brief"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="booking-brief"
                        rows={4}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Music video concept, drama schedule, shoot dates, or label requirements..."
                        className={`${INPUT_3D_CLASS} resize-none`}
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#E11D48] dark:text-[#FB7185]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="neon-hover inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#F43F5E] via-[#E11D48] to-[#BE123C] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_5px_0_#881337,0_16px_28px_-8px_rgba(225,29,72,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-110 active:translate-y-[3px] focus-visible:outline-none"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Enquiry
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </SectionTransition>
    </section>
  );
}
