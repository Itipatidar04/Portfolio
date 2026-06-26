'use client';
import { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (const sec of sections.reverse()) {
        const el = document.getElementById(sec);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sec);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#hero" className={styles.logo} onClick={() => handleLinkClick('#hero')}>
          <span className={styles.logoSymbol}>&lt;</span>
          <span className={styles.logoName}>iti</span>
          <span className={styles.logoSymbol}>/&gt;</span>
        </a>

        <ul className={styles.links}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`${styles.link} ${activeSection === href.replace('#', '') ? styles.active : ''}`}
                onClick={(e) => { e.preventDefault(); handleLinkClick(href); }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className={`btn btn-primary ${styles.cta}`}
          onClick={(e) => { e.preventDefault(); handleLinkClick('#contact'); }}
        >
          Hire Me
        </a>

        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="nav-hamburger"
        >
          <span className={`${styles.bar} ${mobileOpen ? styles.bar1Open : ''}`} />
          <span className={`${styles.bar} ${mobileOpen ? styles.bar2Open : ''}`} />
          <span className={`${styles.bar} ${mobileOpen ? styles.bar3Open : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ''}`}>
        {navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={styles.mobileLink}
            onClick={(e) => { e.preventDefault(); handleLinkClick(href); }}
          >
            {label}
          </a>
        ))}
        <a
          href="#contact"
          className={`btn btn-primary ${styles.mobileCta}`}
          onClick={(e) => { e.preventDefault(); handleLinkClick('#contact'); }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}
