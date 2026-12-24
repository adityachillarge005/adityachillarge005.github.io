import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { PROFILE_SHEET_ROWS, SITE_CONFIG } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="availability-pill" role="status">
              <span className="availability-dot" aria-hidden="true" />
              <span>{SITE_CONFIG.availability}</span>
            </div>

            <h1 id="hero-heading" className="hero-greeting">
              Hi, I&apos;m Aditya.
            </h1>

            <p className="hero-role">
              Backend Developer building scalable systems with{' '}
              <span className="hero-role-accent">Python</span>,{' '}
              <span className="hero-role-accent">Django</span> and{' '}
              <span className="hero-role-accent">PostgreSQL</span>.
            </p>

            <p className="hero-lead">
              Final-year Information Science student passionate about backend
              engineering, database systems, distributed systems and building
              reliable software.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>View My Projects</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              <a href="#contact" className="btn btn-secondary">
                <Mail size={15} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-social-row">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label="Aditya Chillarge on GitHub"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label="Aditya Chillarge on LinkedIn"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <span className="hero-social-meta">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={13} aria-hidden="true" />
                  {SITE_CONFIG.location}
                </span>
              </span>
            </div>
          </div>

          {/* Minimal typographic profile sheet — no avatar or placeholder image */}
          <aside className="profile-sheet" aria-label="Candidate snapshot">
            <div className="profile-sheet-header">
              <span className="profile-sheet-label">Engineering Profile</span>
              <span className="profile-sheet-tag">Class of {SITE_CONFIG.graduationYear}</span>
            </div>
            <dl className="profile-dl">
              {PROFILE_SHEET_ROWS.map((row) => (
                <div key={row.label} className="profile-row">
                  <dt>{row.label}</dt>
                  <dd>
                    {row.value}
                    <span className="profile-row-sub">{row.sub}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
