import './testimonials.css';
import { TESTIMONIALS } from '@/lib/testimonials';

export default function Testimonials() {
  return (
    <section className="testi">
      <div className="eyebrow">In Their Words</div>
      <h2 className="testi-title">
        Clients don&apos;t remember slides. <em>They remember results.</em>
      </h2>
      <div className="testi-grid">
        {TESTIMONIALS.map((t) => (
          <figure className="testi-card" key={t.quote}>
            <div className="testi-mark" aria-hidden="true">
              &ldquo;
            </div>
            <blockquote className="testi-quote">{t.quote}</blockquote>
            <figcaption className="testi-meta">
              <div className="testi-name">{t.name}</div>
              <div className="testi-role">{t.role}</div>
              <div className="testi-result">{t.result}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
