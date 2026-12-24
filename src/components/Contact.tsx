import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable — mailto link remains functional.
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-surface">
          <div className="contact-grid">
            <div>
              <p className="section-eyebrow" style={{ marginBottom: '0.85rem' }}>
                <span className="section-eyebrow-index">06</span>
                <span>Contact</span>
              </p>
              <h2 id="contact-heading" className="contact-heading">
                Let&apos;s build something meaningful.
              </h2>
              <p className="contact-lead">
                I&apos;m graduating in 2027 and looking for Software Development
                Engineer / Backend Developer roles. Reach out directly by email
                or connect on GitHub and LinkedIn.
              </p>

              <div className="contact-primary-actions">
                <a href={`mailto:${SITE_CONFIG.email}`} className="btn btn-primary">
                  <Mail size={15} aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeDownloadName}
                  className="btn btn-secondary"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="contact-channels">
              <div className="contact-channel-row contact-channel-row--email">
                <div className="contact-email-wrap">
                  <span className="contact-channel-label">Email</span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="contact-channel-value contact-email-value"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`copy-btn${copied ? ' is-copied' : ''}`}
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                >
                  {copied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
              >
                <div>
                  <span className="contact-channel-label">GitHub</span>
                  <span className="contact-channel-value">
                    github.com/adityachillarge005
                  </span>
                </div>
                <ArrowUpRight size={17} color="var(--ink-muted)" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
              >
                <div>
                  <span className="contact-channel-label">LinkedIn</span>
                  <span className="contact-channel-value">
                    linkedin.com/in/adityachillarge
                  </span>
                </div>
                <ArrowUpRight size={17} color="var(--ink-muted)" aria-hidden="true" />
              </a>

              <div className="contact-channel-row">
                <div>
                  <span className="contact-channel-label">Location</span>
                  <span className="contact-channel-value">{SITE_CONFIG.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
