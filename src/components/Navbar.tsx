import { useEffect, useMemo, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 861px)');
    const handleChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="nav-brand" aria-label="Aditya Chillarge home">
            <span className="nav-brand-mark" aria-hidden="true">
              {SITE_CONFIG.initials}
            </span>
            <span>{SITE_CONFIG.name}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${activeId === item.id ? ' is-active' : ''}`}
                    aria-current={activeId === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeDownloadName}
              className="btn btn-primary btn-sm"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        className={`mobile-menu-backdrop${menuOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile drawer */}
      <aside
        id="mobile-navigation-drawer"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div>
          <div className="mobile-menu-head">
            <span className="nav-brand">
              <span className="nav-brand-mark" aria-hidden="true">
                {SITE_CONFIG.initials}
              </span>
              <span>{SITE_CONFIG.name}</span>
            </span>
            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>

          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-nav-link${activeId === item.id ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav-index">0{idx + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mobile-menu-footer">
          <a
            href={SITE_CONFIG.resumePath}
            download={SITE_CONFIG.resumeDownloadName}
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </aside>
    </>
  );
}
