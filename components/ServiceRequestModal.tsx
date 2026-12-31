'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { CONTACT, SERVICES_DATA } from '@/lib/data';
import { saveServiceRequest, type ServiceRequest } from '@/lib/supabase';
import { whatsappLink, composeProjectMessage } from '@/lib/whatsapp';
import { useFocusTrap } from './ui/useFocusTrap';

const SERVICES = [...SERVICES_DATA.map((s) => s.title), 'Something else'];
const BUDGETS = ['Under GHS 1,000', 'GHS 1,000 – 3,000', 'GHS 3,000 – 8,000', 'GHS 8,000 – 15,000', 'GHS 15,000+', 'Not sure yet'];
const TIMELINES = ['1 – 2 weeks', '2 – 4 weeks', '1 month+', 'Flexible'];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

const inputCls =
  'w-full rounded-xl border border-contrast/10 bg-contrast/[0.03] px-4 py-3 text-base text-fg outline-none transition-all placeholder:text-fg/25 focus:border-brand-400/60 focus:bg-contrast/[0.05] focus:ring-4 focus:ring-brand-500/10 aria-[invalid=true]:border-red-500/70 aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-red-500/15';

function Pills({ options, value, onChange, name }: { options: string[]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <div className="isolate flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`relative inline-flex min-h-[44px] items-center rounded-full border px-4 py-2.5 text-sm transition-colors ${
            value === o ? 'border-transparent text-white' : 'border-contrast/10 text-fg/70 hover:border-contrast/25 hover:text-fg/85'
          }`}
        >
          {value === o && (
            <motion.span
              layoutId={`pill-${name}`}
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          {o}
        </button>
      ))}
    </div>
  );
}

export default function ServiceRequestModal({ isOpen, onClose, preselectedService = '' }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [budget, setBudget] = useState('Not sure yet');
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [waLink, setWaLink] = useState('');
  const [error, setError] = useState('');
  // Spam deterrents: a honeypot field real users never see/fill, plus a
  // minimum time-to-submit. Neither is a substitute for real rate limiting.
  const [botTrap, setBotTrap] = useState('');
  const [invalid, setInvalid] = useState<'name' | 'email' | 'message' | null>(null);
  const openedAt = useRef(0);
  const dialogRef = useFocusTrap<HTMLDivElement>(isOpen);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    openedAt.current = Date.now();
    setService(SERVICES.includes(preselectedService) ? preselectedService : preselectedService ? 'Something else' : SERVICES[0]);
    if (preselectedService && !SERVICES.includes(preselectedService)) {
      setMessage((m) => m || `I'd like something similar to "${preselectedService}". `);
    }
    // Reset the pill selections so a previous session's choices don't linger.
    setBudget('Not sure yet');
    setTimeline(TIMELINES[1]);
    setError('');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, preselectedService, onClose]);

  const close = () => {
    onClose();
    // Reset after the exit animation
    setTimeout(() => setSuccess(false), 400);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Bot caught by the honeypot or an instant submit: show success but don't save or hand off.
    if (botTrap || Date.now() - openedAt.current < 1500) {
      setSuccess(true);
      return;
    }
    const n = name.trim().slice(0, 120);
    const em = email.trim().slice(0, 200);
    const msg = message.trim().slice(0, 5000);
    const fail = (field: 'name' | 'email' | 'message', ref: React.RefObject<HTMLElement | null>, msgText: string) => {
      setInvalid(field);
      setError(msgText);
      ref.current?.focus();
    };
    if (n.length < 2) return fail('name', nameRef, 'Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return fail('email', emailRef, 'Please enter a valid email address.');

    setInvalid(null);
    setError('');

    // Record the lead and notify the owner as two independent, best-effort calls —
    // neither blocks the WhatsApp hand-off, and the email is no longer gated on the
    // database write, so a Supabase outage can't silently suppress the notification.
    const payload: ServiceRequest = { name: n, email: em, service_type: service, message: msg, budget, timeline };
    void saveServiceRequest(payload).catch(() => {});
    void fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, company: botTrap, elapsedMs: Date.now() - openedAt.current }),
    }).catch(() => {});

    // Hand off to WhatsApp with the selections pre-filled. Opened synchronously
    // inside the submit gesture so the browser doesn't block it as a popup.
    const link = whatsappLink(composeProjectMessage({ name: n, service, budget, timeline, message: msg }));
    setWaLink(link);
    window.open(link, '_blank', 'noopener');
    setName('');
    setEmail('');
    setMessage('');
    setSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={close} aria-hidden />
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-title"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto overflow-x-clip rounded-t-[2rem] border border-contrast/10 bg-surface p-6 shadow-2xl sm:rounded-[2rem] sm:p-9"
          >
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-600/25 blur-[80px]" />
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 z-10 grid h-9 w-9 place-items-center rounded-full border border-contrast/10 bg-surface text-fg/72 transition-all hover:rotate-90 hover:text-fg"
            >
              <X size={16} />
            </button>

            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  exit={{ opacity: 0, y: -10 }}
                  className="relative space-y-6"
                >
                  {/* Honeypot: hidden from real users; bots that fill it are rejected. */}
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={botTrap}
                    onChange={(e) => setBotTrap(e.target.value)}
                    className="absolute left-[-9999px] top-0 h-0 w-0 opacity-0"
                  />
                  <div className="pr-12 sm:pr-0">
                    <p className="text-sm font-medium text-accent-weak">Start a project</p>
                    <h3 id="request-title" className="mt-2 font-display text-2xl font-semibold text-fg sm:text-3xl">
                      Tell me about your project
                    </h3>
                    <p className="mt-2 text-sm text-fg/70">
                      Pick what you need and continue to WhatsApp — I&apos;ll take it from there. Prefer to talk?{' '}
                      <a href={CONTACT.phoneHref} className="font-medium text-accent-weak underline-offset-4 hover:underline">
                        Call {CONTACT.phone}
                      </a>
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-xs font-medium text-fg/72">Name</span>
                      <input
                        ref={nameRef}
                        className={inputCls}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (invalid === 'name') setInvalid(null);
                        }}
                        placeholder="Your name"
                        autoComplete="name"
                        maxLength={120}
                        aria-invalid={invalid === 'name'}
                        aria-describedby={invalid === 'name' ? 'request-error' : undefined}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-xs font-medium text-fg/72">Email</span>
                      <input
                        ref={emailRef}
                        type="email"
                        className={inputCls}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (invalid === 'email') setInvalid(null);
                        }}
                        placeholder="you@company.com"
                        autoComplete="email"
                        maxLength={200}
                        aria-invalid={invalid === 'email'}
                        aria-describedby={invalid === 'email' ? 'request-error' : undefined}
                      />
                    </label>
                  </div>

                  <div>
                    <span className="mb-2.5 block text-xs font-medium text-fg/72">Service</span>
                    <Pills name="service" options={SERVICES} value={service} onChange={setService} />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <span className="mb-2.5 block text-xs font-medium text-fg/72">Budget</span>
                      <Pills name="budget" options={BUDGETS} value={budget} onChange={setBudget} />
                    </div>
                    <div>
                      <span className="mb-2.5 block text-xs font-medium text-fg/72">Timeline</span>
                      <Pills name="timeline" options={TIMELINES} value={timeline} onChange={setTimeline} />
                    </div>
                  </div>

                  <label className="block">
                    <span className="mb-2 flex items-baseline justify-between text-xs font-medium text-fg/72">
                      <span>Project details</span>
                      <span className={`tabular-nums ${message.length > 4800 ? 'text-accent-weak' : 'text-fg/60'}`} aria-hidden>
                        {message.length}/5000
                      </span>
                    </span>
                    <textarea
                      ref={messageRef}
                      rows={4}
                      className={`${inputCls} resize-none`}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (invalid === 'message') setInvalid(null);
                      }}
                      placeholder="What are you trying to achieve? Any systems, deadlines or constraints I should know about?"
                      maxLength={5000}
                      aria-invalid={invalid === 'message'}
                      aria-describedby={invalid === 'message' ? 'request-error' : undefined}
                    />
                  </label>

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        id="request-error"
                        className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                        role="alert"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(139,44,245,0.9)] transition-all hover:brightness-110"
                  >
                    <MessageCircle size={17} />
                    Continue on WhatsApp
                  </button>

                  <p className="text-center text-xs leading-relaxed text-fg/60">
                    Your enquiry is saved so I can follow up, then WhatsApp opens to continue. See the{' '}
                    <a href="/privacy" className="text-fg/70 underline-offset-4 hover:text-fg hover:underline">
                      privacy policy
                    </a>
                    .
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative py-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
                    className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-[0_0_40px_rgba(139,44,245,0.6)]"
                  >
                    <MessageCircle size={28} />
                  </motion.div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-fg">Opening WhatsApp…</h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-fg/70">
                    I&apos;m opening a WhatsApp chat with your details filled in. If it didn&apos;t open, use the button below.
                  </p>
                  <div className="mt-8 flex flex-col items-center gap-3">
                    {waLink && (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(139,44,245,0.9)] transition-all hover:brightness-110"
                      >
                        <MessageCircle size={16} />
                        Open WhatsApp
                      </a>
                    )}
                    <button
                      onClick={close}
                      className="rounded-full border border-contrast/15 px-7 py-3 text-sm font-semibold text-fg transition-colors hover:bg-contrast/[0.06]"
                    >
                      Back to site
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
