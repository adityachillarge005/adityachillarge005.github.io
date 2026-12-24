import { EDUCATION } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="split-layout">
          <div className="split-aside">
            <p className="section-eyebrow">
              <span className="section-eyebrow-index">04</span>
              <span>Education</span>
            </p>
            <h2 id="education-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Academic background.
            </h2>
          </div>

          <ol className="education-list">
            {EDUCATION.map((item) => (
              <li key={item.institution} className="education-row">
                <span className="education-period">{item.period}</span>
                <div>
                  <h3 className="education-institution">
                    {item.institution}, {item.location}
                  </h3>
                  <p className="education-degree">{item.degree}</p>
                </div>
                {item.score && <span className="education-score">{item.score}</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
