import { SKILL_GROUPS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="split-layout">
          <div className="split-aside">
            <p className="section-eyebrow">
              <span className="section-eyebrow-index">02</span>
              <span>Skills</span>
            </p>
            <h2 id="skills-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Technical stack &amp; fundamentals.
            </h2>
            <p className="section-subtitle" style={{ marginTop: '0.65rem' }}>
              Grouped by layer rather than arbitrary scores — spanning languages,
              frameworks, relational and in-memory stores, and core CS concepts.
            </p>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className={`skill-group${group.wide ? ' skill-group--wide' : ''}`}
              >
                <div className="skill-group-header">
                  <h3 className="skill-group-title">{group.category}</h3>
                  <span className="skill-group-count">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="skill-list" aria-label={group.category}>
                  {group.items.map((item) => (
                    <li key={item} className="skill-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
