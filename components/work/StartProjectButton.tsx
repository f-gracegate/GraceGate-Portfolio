'use client';

import { ArrowUpRight } from 'lucide-react';
import { useContact } from '@/components/Providers';

/**
 * Opens the contact form from a case-study page, optionally preselecting a
 * service so the enquiry arrives with context.
 */
export default function StartProjectButton({
  service,
  label = 'Start a project',
}: {
  service?: string;
  label?: string;
}) {
  const { openContact } = useContact();

  return (
    <button
      onClick={() => openContact(service)}
      className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
    >
      {label}
      <ArrowUpRight
        size={17}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </button>
  );
}
