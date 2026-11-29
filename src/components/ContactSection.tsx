import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DIRECTOR_PROFILE } from '../data/directorData';
import { CINEMATIC_EASE, SectionTransition } from './SectionTransition';

const SUBSCRIPTION_STORAGE_KEY = 'samsulhuda_updates_email';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    <section id="contact" className="border-t border-white/10 bg-[#0B101B] py-20 lg:py-24">
      <SectionTransition className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
              Contact
            </p>
            <h2 className="mt-2 font-display text-5xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tight text-white [text-wrap:balance]">
              Let&apos;s Make
              <br />
              The Next Hit.
            </h2>

            <div className="mt-8 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#E11D48] shrink-0" />
                <a
                  href={`mailto:${DIRECTOR_PROFILE.email}`}
                  className="hover:text-white transition-colors"
                >
                  {DIRECTOR_PROFILE.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#E11D48] shrink-0" />
                <a
                  href={`tel:${DIRECTOR_PROFILE.phone.replace(/\s|-/g, '')}`}
                  className="tabular-nums hover:text-white transition-colors"
                >
                  {DIRECTOR_PROFILE.phone}
                </a>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#E11D48] shrink-0 mt-0.5" />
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
                  className="border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/50 hover:text-white whitespace-nowrap"
                >
                  {social.name}
                </a>
              ))}
            </div>

            <div className="mt-3">
              <a
                href={DIRECTOR_PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-[#16A34A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#15803D] whitespace-nowrap"
              >
                WhatsApp Direct
              </a>
            </div>

            {/* Minimal Project Updates Email Subscription */}
            <div className="mt-9 max-w-md border-t border-white/10 pt-8">
              <label
                htmlFor="updates-email"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-300"
              >
                Project Updates
              </label>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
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
                    className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#101726] px-4 py-3"
                  >
                    <div className="flex items-center gap-2.5 text-sm text-slate-200 min-w-0">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span className="truncate">
                        Subscribed as <span className="font-medium text-white">{subscribedEmail}</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetSubscription}
                      className="text-xs font-medium text-slate-400 underline underline-offset-4 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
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
                        className="flex-1 border border-white/15 bg-[#101726] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D48] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="border border-white/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B101B] transition-colors duration-150 hover:border-[#E11D48] hover:bg-[#E11D48] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        Subscribe
                      </button>
                    </div>
                    {subscribeError && (
                      <p role="alert" className="mt-2 text-xs font-medium text-[#FB7185]">
                        {subscribeError}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="border border-white/10 bg-[#101726] p-6 sm:p-8 lg:col-span-6">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                  className="py-6"
                >
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      Enquiry Ready to Dispatch
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Thank you, <span className="font-semibold text-white">{name}</span>. Your{' '}
                    <span className="text-white">{projectType}</span> brief has been prepared. Choose
                    how you would like to send it directly to Md Samsul Huda&apos;s production desk:
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsappDirectUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#16A34A] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#15803D]"
                    >
                      Send via WhatsApp
                    </a>
                    <a
                      href={buildMailtoUrl()}
                      className="inline-flex items-center gap-2 bg-[#E11D48] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#BE123C]"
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
                      className="border border-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white"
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
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Artist / label / producer name"
                    className="mt-2 w-full border border-white/10 bg-[#0B101B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D48] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-contact"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="booking-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+880... or email"
                      className="mt-2 w-full border border-white/10 bg-[#0B101B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D48] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Production Type
                    </label>
                    <select
                      id="booking-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-2 w-full border border-white/10 bg-[#0B101B] px-4 py-3 text-sm text-white focus:border-[#E11D48] focus:outline-none"
                    >
                      <option value="Music Video Direction">Music Video Direction</option>
                      <option value="Television Drama">Television Drama</option>
                      <option value="Short Film / Cinema">Short Film / Cinema</option>
                      <option value="Acting / Model Booking">Acting / Model Booking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-brief"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="booking-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Music video concept, drama schedule, shoot dates, or label requirements..."
                    className="mt-2 w-full border border-white/10 bg-[#0B101B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D48] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#FB7185]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#E11D48] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#BE123C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Enquiry
                </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </SectionTransition>
    </section>
  );
}
