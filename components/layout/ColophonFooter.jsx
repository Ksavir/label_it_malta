import { FOOTER_COLUMNS } from '@/lib/navigation';
import BrandMark from '@/components/illustrations/BrandMark';

/**
 * ColophonFooter — magazine-style colophon at the bottom of the page.
 * Server component.
 */
export default function ColophonFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="colophon-footer">
      <div className="container colophon-grid">
        <div className="colophon-brand">
          <a href="#top" className="brand">
            <BrandMark size={36} />
            <span className="brand-name">Label <em>it</em></span>
          </a>
          <p>Personalised name labels, made with care for little explorers in Malta.</p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container colophon-bottom">
        <small>© {year} Label it · Malta. Made with care for little explorers.</small>
        <small>
          <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Colophon</a>
        </small>
      </div>
    </footer>
  );
}
