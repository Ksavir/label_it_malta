import Link from 'next/link';
import Button from '@/components/ui/Button';
import ArrowRight from '@/components/illustrations/ArrowRight';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="outro section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="outro-card">
          <p className="section-num">№ 404 — Lost in the lost-property box</p>
          <h2 className="title">
            <span>We couldn&apos;t find that page.</span>
            <em>Try the cover story.</em>
          </h2>
          <p className="outro-dek">It might have lost its label.</p>
          <div className="outro-actions">
            <Button as={Link} href="/" variant="dark" size="lg">
              Back to home <ArrowRight size={22} />
            </Button>
            <Button as={Link} href="/#shop" variant="ghost" size="lg">See the packs</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
