'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, CalendarClock, Ghost, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, NAV_LINKS, SERVICES_DATA } from '@/lib/data';
import { useContact } from './Providers';

// Social profiles go here once available; for now, direct contact channels.
const SOCIALS = [
  { icon: MessageCircle, href: CONTACT.whatsapp, label: 'WhatsApp' },
  { icon: Ghost, href: CONTACT.snapchat, label: `Snapchat @${CONTACT.snapchatHandle}` },
  { icon: Mail, href: `mailto:${CONTACT.email}`, label: 'Email' },
  { icon: Phone, href: CONTACT.phoneHref, label: 'Call' },
];

export default function Footer() {
  const { openContact } = useContact();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-contrast/[0.06] pt-20">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 pb-16 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="col-span-2 md:col-span-1 lg:col-span-5">
          <Image src="/brand/gracegate-logo-light.png" alt="GraceGate" width={1066} height={679} className="h-20 w-auto" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg/70">
            GraceGate — a studio for UI/UX and graphic design, websites and mobile apps, motion graphics and
            cybersecurity, built with security in from day one.
          </p>
          <div className="mt-6 flex gap-2">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -3 }}
                className="grid h-10 w-10 place-items-center rounded-full border border-contrast/10 text-fg/72 transition-colors hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-fg"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-sm font-medium text-fg/85">Navigate</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-fg/72 transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/resources/security-checklist" className="text-accent-weak transition-colors hover:text-fg">
                Free security checklist
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-medium text-fg/85">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES_DATA.map((s) => (
              <li key={s.id}>
                <button onClick={() => openContact(s.title)} className="text-left text-fg/72 transition-colors hover:text-fg">
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-sm font-medium text-fg/85">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-2 break-all text-fg/72 transition-colors hover:text-fg">
                <Mail size={15} className="mt-0.5 shrink-0 text-accent" />
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 text-fg/72 transition-colors hover:text-fg">
                <Phone size={15} className="shrink-0 text-accent" />
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-fg/72 transition-colors hover:text-fg"
              >
                <CalendarClock size={15} className="shrink-0 text-accent" />
                Book a call
              </a>
            </li>
                      <li>
              <a
                href={CONTACT.snapchat}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-fg/72 transition-colors hover:text-fg"
              >
                <Ghost size={15} className="shrink-0 text-accent" />@{CONTACT.snapchatHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Powered by */}
      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-contrast/[0.07] bg-gradient-to-r from-brand-800/20 via-surface/60 to-brand-800/20 p-6 sm:flex-row sm:p-8">
          <div className="flex items-center gap-5">
            <Image
              src="/brand/gracegate-technologies-light.png"
              alt="GraceGate Technologies"
              width={1116}
              height={685}
              className="h-16 w-auto"
            />
            <div>
              <p className="text-xs text-fg/70">Powered by</p>
              <p className="mt-1 font-display text-lg font-semibold text-fg">GraceGate Technologies</p>
            </div>
          </div>
          <button
            onClick={() => openContact()}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent-weak transition-colors hover:text-fg"
          >
            Partner with us
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-xs text-fg/65 sm:flex-row">
        <p>© {year} GraceGate. All rights reserved.</p>
        <nav aria-label="Legal" className="flex items-center gap-5">
          <a href="/privacy" className="transition-colors hover:text-fg">Privacy</a>
          <a href="/terms" className="transition-colors hover:text-fg">Terms</a>
        </nav>
        <p>{CONTACT.location}</p>
      </div>

    </footer>
  );
}
