import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Certifications() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="certifications"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="split-layout">
          <div className="split-aside">
            <p className="section-eyebrow">
              <span className="section-eyebrow-index">05</span>
              <span>Certifications</span>
            </p>
            <h2
              id="certifications-heading"
              className="section-title"
              style={{ marginTop: '0.65rem' }}
            >
              Verified credentials.
            </h2>
          </div>

          <ul className="cert-list">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title} className="credential-card">
                <div className="credential-card-head">
                  <h3
                    className="credential-title"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                    }}
                  >
                    <Award
                      size={17}
                      color="var(--accent)"
                      style={{ marginTop: '0.2rem' }}
                      aria-hidden="true"
                    />
                    <span>{cert.title}</span>
                  </h3>
                  <span className="credential-date">{cert.date}</span>
                </div>
                <p className="credential-desc">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
