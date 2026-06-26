'use client';
import { useEffect, useState } from 'react';
import styles from './Hero.module.css';
import Currently from '../components/Currently';

const roles = [
  'Full Stack Developer',
  'React Developer',
  'Web Application Builder',
  'Problem Solver',
  'AI Enthusiast',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (!isDeleting) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 70);
      } else {
        setIsPaused(true);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, isPaused, roleIndex]);

  return (
    <section className={styles.hero} id="hero">
      {/* Background orbs */}
      <div className={`${styles.orb} ${styles.orbTop}`} />
      <div className={`${styles.orb} ${styles.orbBottom}`} />

      <div className={`container ${styles.content}`}>
        <div className={styles.left}>
          <div className={styles.greeting}>
            <span className={styles.greetingIcon}>👋</span>
            <span>Hello, World!</span>
          </div>

          <h1 className={styles.name}>
            I&apos;m{' '}
            <span className={styles.nameHighlight}>Iti Patidar</span>
          </h1>

          <div className={styles.roleRow}>
            <span className={styles.roleBracket}>&lt;</span>
            <span className={styles.roleText}>{displayed}</span>
            <span className={styles.cursor}>|</span>
            <span className={styles.roleBracket}>/&gt;</span>
          </div>

          <p className={styles.bio}>
            A passionate <strong>Full Stack Developer</strong> pursuing MCA at IIPS, DAVV.
            I love building <strong>modern web applications</strong>, exploring AI-powered tools,
            and turning creative ideas into real, impactful software.
          </p>

          <div className={styles.stats}>
            {[
              { val: '9.07', label: 'CGPA' },
              { val: '3+', label: 'Projects' },
              { val: '150+', label: 'DSA Solved' },
            ].map(({ val, label }) => (
              <div className={styles.stat} key={label}>
                <span className={styles.statVal}>{val}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <a href="#projects" className="btn btn-primary" id="hero-view-work" onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-outline" id="hero-contact" onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Get In Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/Itipatidar04" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub" id="hero-github">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/iti-patidar" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn" id="hero-linkedin">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:patidariti02@gmail.com" className={styles.socialLink} aria-label="Email" id="hero-email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
          </div>

          {/* Currently card */}
          <Currently />

        </div>

        <div className={styles.right}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatarRing} />
            <div className={styles.avatarRing2} />
            <img
              src="/formal_photo.jpeg"
              alt="Iti Patidar - Full Stack Developer"
              className={styles.avatar}
              width={340}
              height={340}
            />
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} />
              Open to opportunities
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll to explore</span>
        <div className={styles.scrollArrow} />
      </div>
    </section>
  );
}
