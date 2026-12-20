'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { CONTACT } from '@/lib/data';

export default function FloatingActions() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 600));

  return (
    <aside
      aria-label="Quick actions"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-[calc(1.25rem+env(safe-area-inset-left))] z-40 flex flex-col items-center gap-2.5 max-md:hidden"
    >
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ y: -3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="glass grid h-11 w-11 place-items-center rounded-full text-fg/80 hover:text-fg"
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </motion.button>
        )}
      </AnimatePresence>
      {/* One clear contact channel; phone and email live in the menu and footer. */}
      <motion.a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative hidden h-14 w-14 place-items-center rounded-full bg-[linear-gradient(145deg,#a970ff,#7414e0)] text-white shadow-[0_10px_30px_-6px_rgba(139,44,245,0.6)] md:grid"
      >
        <MessageCircle size={24} className="relative" />
      </motion.a>
    </aside>
  );
}
