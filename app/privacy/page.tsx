import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { CONTACT } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How GraceGate collects, uses and protects the information you share through this site, including the project enquiry form.',
  alternates: { canonical: '/privacy' },
};

const UPDATED = '7 December 2026';

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated={UPDATED}>
      <section>
        <p>
          This policy explains what information GraceGate — the studio of Francis Amoako, based in {CONTACT.location} —
          collects when you use this website, how it is used, and the choices you have. By using the site or sending an
          enquiry, you agree to this policy.
        </p>
      </section>

      <section>
        <h2>Information I collect</h2>
        <p>I only collect information you choose to give me. When you use the project enquiry form, that is:</p>
        <ul>
          <li>your name;</li>
          <li>your email address;</li>
          <li>the service you are interested in, and an optional budget range and timeline;</li>
          <li>any project details you type in the optional message field.</li>
        </ul>
        <p>
          The site does not use advertising or tracking cookies and does not build a profile of you. Aggregate,
          anonymous usage statistics (such as which pages are viewed) and standard server logs may be collected to keep
          the site reliable and understand overall traffic; these do not identify you personally.
        </p>
      </section>

      <section>
        <h2>How I use it</h2>
        <p>
          I use the details from the enquiry form solely to reply to you, discuss your project and, if we agree to work
          together, to deliver the service. I do not use them for unrelated marketing.
        </p>
      </section>

      <section>
        <h2>How it is stored and shared</h2>
        <p>
          Enquiries are stored securely using Supabase, a database and hosting provider acting on my behalf, and the
          site is hosted on Vercel. These providers may process data on servers located outside Ghana. Access to
          enquiries is restricted to me.
        </p>
        <p>
          When you choose &ldquo;Continue on WhatsApp&rdquo;, your enquiry is first saved as described above, and then
          WhatsApp opens with the details you selected pre-filled so you can send them to me. Any conversation you then
          have takes place on WhatsApp and is handled under WhatsApp&rsquo;s (Meta&rsquo;s) own privacy terms.
        </p>
        <p>
          I do not sell your information or share it with third parties, except where it is necessary to provide a
          service you have requested or where I am required to do so by law.
        </p>
      </section>

      <section>
        <h2>How long it is kept</h2>
        <p>
          I keep enquiry details for as long as needed to respond to and manage your project, and for a reasonable
          period afterwards for my records. You can ask me to delete your information at any time.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can ask to see the information I hold about you, correct it, or have it deleted. To make a request, email{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          I may update this policy from time to time. Any changes will appear on this page with a new &ldquo;last
          updated&rdquo; date.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about this policy or your information? Email{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{' '}
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
