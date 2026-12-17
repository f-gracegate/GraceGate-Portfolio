'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig } from 'motion/react';

// The request form is code-split so it doesn't weigh down first load, but we
// warm it in the background once the page is idle so opening it feels instant.
const loadModal = () => import('./ServiceRequestModal');
const ServiceRequestModal = dynamic(loadModal, { ssr: false });

type ContactContextValue = {
  openContact: (service?: string) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error('useContact must be used inside <Providers>');
  return ctx;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState('');
  const [used, setUsed] = useState(false);

  const openContact = useCallback((s?: string) => {
    setService(s ?? '');
    setUsed(true);
    setOpen(true);
  }, []);

  const closeContact = useCallback(() => setOpen(false), []);

  // Preload the modal chunk after the page settles and mount it (closed), so
  // the first "Start a project" / "Get a quote" click opens without a download.
  useEffect(() => {
    const warm = () => {
      loadModal()
        .then(() => setUsed(true))
        .catch(() => {});
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warm, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(warm, 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ContactContext.Provider value={{ openContact }}>
        {children}
        {used && <ServiceRequestModal isOpen={open} onClose={closeContact} preselectedService={service} />}
      </ContactContext.Provider>
    </MotionConfig>
  );
}
