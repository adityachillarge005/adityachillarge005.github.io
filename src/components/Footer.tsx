import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <span className="footer-name">{SITE_CONFIG.name}</span>
          <span className="footer-role">{SITE_CONFIG.roleTitle}</span>
        </div>

        <div className="footer-right">
          <div className="footer-links">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a href="#top" className="footer-link" aria-label="Back to top">
              <ArrowUp size={14} aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>

          <p className="footer-copy">
            &copy; {year} {SITE_CONFIG.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
