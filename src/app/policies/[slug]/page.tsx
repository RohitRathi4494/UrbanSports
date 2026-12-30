import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Footer from '@/components/gali/Footer';
import Gap from '@/components/gali/Gap';
import Header from '@/components/gali/Header';
import { getDelivery } from '@/lib/catalog';
import { policies } from '@/lib/policies';
import { business, chatApp, contact, messageLink } from '@/lib/site';

export const dynamic = 'force-dynamic';
type Props = PageProps<'/policies/[slug]'>;
const DEFAULT = { freeAbove: 999, charge: 79 };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = policies(DEFAULT)[slug];
  return p ? { title: p.title, alternates: { canonical: `/policies/${slug}` } } : {};
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = policies(slug === 'shipping' ? await getDelivery() : DEFAULT)[slug];
  if (!policy) notFound();
  return (
    <div className="site">
      <Header />
      <main id="main" className="room" style={{ '--bg': 'var(--paper)', '--ink': 'var(--green)' } as React.CSSProperties}>
        <div className="in pad prose" style={{ maxWidth: 780 }}>
          <h1 className="h2">{policy.title}</h1>
          <Gap show={slug === 'help' && !business.grievanceOfficer}>grievance officer’s name</Gap>
          {policy.body.map(([heading, blocks]) => (
            <section key={heading}><h2>{heading}</h2>
              {blocks.map((b, i) => (typeof b === 'string' ? <p key={i}>{b}</p> : <ul key={i}>{b.map((x) => <li key={x}>{x}</li>)}</ul>))}
            </section>
          ))}
          <p style={{ marginTop: 36 }}><a href={messageLink('Hi Urban Sports, ')}>Contact us on {chatApp}</a>{chatApp === 'WhatsApp' && <> or <a href={`mailto:${contact.email}`}>{contact.email}</a></>}</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
