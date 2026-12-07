import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { CONTACT } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms that apply when you use the GraceGate website and engage GraceGate for design, development, motion or cybersecurity work.',
  alternates: { canonical: '/terms' },
};

const UPDATED = '7 December 2026';

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updated={UPDATED}>
      <section>
        <p>
          These terms apply to your use of this website and to work carried out by GraceGate — the studio of Francis
          Amoako, based in {CONTACT.location}. Each project is also governed by the specific written quote or agreement
          we confirm for it; where that agreement and these terms differ, the project agreement applies.
        </p>
      </section>

      <section>
        <h2>Services</h2>
        <p>
          GraceGate offers UI/UX and graphic design, websites and mobile apps, motion graphics and cybersecurity
          services. The exact scope, deliverables and timeline for any engagement are set out in the quote or agreement
          for that project.
        </p>
      </section>

      <section>
        <h2>Quotes and pricing</h2>
        <p>
          Prices shown on this site are starting points to give you a sense of cost. The final price is confirmed in a
          written quote and depends on the size and requirements of your project. Quotes are given in Ghana cedis (GHS)
          and can be provided in US dollars (USD) for international clients on request.
        </p>
      </section>

      <section>
        <h2>Payment</h2>
        <p>
          Payment terms, including any deposit required before work begins, are agreed in the project quote. Work may be
          paused if an agreed payment is overdue.
        </p>
      </section>

      <section>
        <h2>Revisions and scope</h2>
        <p>
          The number of revisions and what counts as in-scope are defined in the project agreement. Work beyond the
          agreed scope may be quoted separately.
        </p>
      </section>

      <section>
        <h2>Intellectual property</h2>
        <p>
          Unless we agree otherwise in writing, ownership of the final deliverables transfers to you once the project is
          paid for in full. I may display completed work in my portfolio and marketing unless we have agreed to keep the
          work confidential.
        </p>
      </section>

      <section>
        <h2>Your responsibilities</h2>
        <p>
          You agree to provide the content, access and feedback needed to complete the work on time, and to use the
          deliverables lawfully. You confirm that any material you supply does not infringe anyone else&rsquo;s rights.
        </p>
      </section>

      <section>
        <h2>Confidentiality</h2>
        <p>
          Each of us agrees to keep confidential any non-public information the other shares in the course of a project.
        </p>
      </section>

      <section>
        <h2>Warranties and liability</h2>
        <p>
          I take care to deliver work to a professional standard. To the extent permitted by law, services and this
          website are provided &ldquo;as is&rdquo; without other warranties, and my total liability for any claim
          arising from a project is limited to the fees you paid for that project. I am not liable for issues caused by
          third-party platforms or services outside my control.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of Ghana.</p>
      </section>

      <section>
        <h2>Changes to these terms</h2>
        <p>
          I may update these terms from time to time. The version shown here, with its &ldquo;last updated&rdquo; date,
          is the one that applies.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{' '}
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
