import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Globe, Layers } from 'lucide-react';
import { PROJECTS, SITE_CONFIG } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ArchitecturePanel } from './ArchitecturePanel';
import { GitHubIcon } from './Icons';

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [expandedId, setExpandedId] = useState<string | null>('distributed-rate-limiter');

  const toggleProject = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">
            <span className="section-eyebrow-index">03</span>
            <span>Featured Projects</span>
          </p>
          <h2 id="projects-heading" className="section-title">
            Selected backend engineering work.
          </h2>
          <p className="section-subtitle">
            Systems built to understand rate limiting, concurrency, distributed
            state, relational schema design, and SQL query performance.
          </p>
        </div>

        <div className="projects-stack">
          {PROJECTS.map((project) => {
            const isExpanded = expandedId === project.id;
            const panelId = `arch-panel-${project.id}`;
            const hasBenchmarks = Boolean(project.benchmarks);

            return (
              <article key={project.id} className="project-card">
                <div className="project-card-body">
                  <div className="project-meta-row">
                    <span className="project-index">{project.index}</span>
                    <span className="project-domain">{project.domain}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <ul className="project-stack-row" aria-label={`${project.title} technologies`}>
                    {project.stack.map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`project-content-grid${
                      hasBenchmarks ? '' : ' project-content-grid--single'
                    }`}
                  >
                    <div>
                      <h4 className="project-subhead">Key Engineering Highlights</h4>
                      <ul
                        className={`highlight-list${
                          hasBenchmarks ? '' : ' highlight-list--two-col'
                        }`}
                      >
                        {project.highlights.map((item) => (
                          <li key={item} className="highlight-item">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.benchmarks && (
                      <aside
                        className="benchmark-panel"
                        aria-label="Measured local load test results"
                      >
                        <h4 className="project-subhead" style={{ marginBottom: '0.4rem' }}>
                          Local Load-Test Results
                        </h4>
                        <p className="benchmark-caption">{project.benchmarks.caption}</p>

                        <div className="benchmark-table">
                          {project.benchmarks.entries.map((entry) => {
                            const latencyWidth =
                              entry.barPct ??
                              Math.min(100, Math.round((entry.p95Ms / 12) * 100));
                            return (
                              <div key={entry.algorithm} className="benchmark-row">
                                <div className="benchmark-algo">
                                  <span>{entry.algorithm}</span>
                                </div>

                                <div className="benchmark-metrics">
                                  <div className="metric-cell">
                                    <span className="metric-label">
                                      {entry.leftLabel ?? 'Throughput'}
                                    </span>
                                    <span className="metric-value">{entry.rpsLabel}</span>
                                  </div>
                                  <div className="metric-cell">
                                    <span className="metric-label">
                                      {entry.rightLabel ?? 'P95 Latency'}
                                    </span>
                                    <span className="metric-value">{entry.p95Label}</span>
                                    <div className="metric-bar-track" aria-hidden="true">
                                      <div
                                        className={`metric-bar-fill${
                                          entry.barAccent === 'muted'
                                            ? ' metric-bar-fill--muted'
                                            : ''
                                        }`}
                                        style={{ width: `${latencyWidth}%` }}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </aside>
                    )}
                  </div>
                </div>

                <div className="project-footer">
                  <div className="project-links">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        <GitHubIcon size={15} />
                        <span>View Source on GitHub</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <>
                        <a
                          href={SITE_CONFIG.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          <GitHubIcon size={15} />
                          <span>GitHub Profile</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                        <span
                          className="repo-placeholder"
                          title="Set repoUrl in src/data/portfolio.ts to enable direct repository link"
                        >
                          {project.repoPlaceholderLabel}
                        </span>
                      </>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        <Globe size={15} aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleProject(project.id)}
                  >
                    <Layers size={14} aria-hidden="true" />
                    <span>{isExpanded ? 'Hide Architecture' : 'Inspect Architecture'}</span>
                    {isExpanded ? (
                      <ChevronUp size={14} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <ArchitecturePanel type={project.architectureType} panelId={panelId} />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
