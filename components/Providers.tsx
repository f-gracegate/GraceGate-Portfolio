'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig } from 'motion/react';

// The request form is only downloaded the first time someone opens it.
const ServiceRequestModal = dynamic(() => import('./ServiceRequestModal'), { ssr: false });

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

  return (
    <MotionConfig reducedMotion="user">
      <ContactContext.Provider value={{ openContact }}>
        {children}
        {used && <ServiceRequestModal isOpen={open} onClose={closeContact} preselectedService={service} />}
      </ContactContext.Provider>
    </MotionConfig>
  );
}
