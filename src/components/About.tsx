import { FOCUS_AREAS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="split-layout">
          <div className="split-aside">
            <p className="section-eyebrow">
              <span className="section-eyebrow-index">01</span>
              <span>About</span>
            </p>
            <h2 id="about-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Focused on reliable backend foundations.
            </h2>
          </div>

          <div>
            <div className="about-prose">
              <p>
                I&apos;m a final-year <strong>Information Science and Engineering</strong>{' '}
                student at SJB Institute of Technology, Bengaluru (graduating in
                2027, CGPA 8.24/10). My work centers on designing clear,
                maintainable backend systems using <strong>Python</strong>,{' '}
                <strong>Django</strong>, and <strong>Django REST Framework</strong>.
              </p>
              <p>
                On the data side, I enjoy working close to{' '}
                <strong>PostgreSQL</strong> and relational schema design —
                knowing when Django&apos;s ORM keeps code clean and when raw SQL
                delivers better retrieval and analytical control. I&apos;ve also
                explored <strong>Redis</strong> for shared state, background job
                queues, and distributed rate limiting using atomic Lua scripts
                and sorted sets.
              </p>
              <p>
                Alongside backend development, I maintain a solid foundation in{' '}
                <strong>C++</strong> and{' '}
                <strong>Data Structures and Algorithms</strong>, along with core
                systems subjects like DBMS, Operating Systems, and Computer
                Networks. I&apos;m looking to start my career as a Software
                Development Engineer or Backend Developer on a product-based
                engineering team.
              </p>
            </div>

            <div className="focus-grid">
              {FOCUS_AREAS.map((area) => (
                <div key={area.index} className="focus-item">
                  <span className="focus-index">{area.index}</span>
                  <h3 className="focus-title">{area.title}</h3>
                  <p className="focus-desc">{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
