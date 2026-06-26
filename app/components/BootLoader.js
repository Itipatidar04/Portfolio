'use client';
import { useState, useEffect } from 'react';
import styles from './BootLoader.module.css';

const lines = [
  '> Initializing portfolio...',
  '> Loading Iti Patidar...',
  '> Skills: React, Node.js, Express, MySQL ✓',
  '> Projects: AI Code Reviewer, LeChalo, Shopping Bandhu ✓',
  '> CGPA: 9.07  |  LeetCode: 150+ solved ✓',
  '> Status: Open to opportunities ✓',
  '> All systems ready. Launching...',
];

export default function BootLoader({ onDone }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [fadeOut, setFadeOut] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Skip animation on return visits within the same session
    if (sessionStorage.getItem('booted')) {
      setDone(true);
      onDone();
      return;
    }

    let index = 0;

    // Add one line every 550ms
    const interval = setInterval(() => {
      if (index < lines.length) {
        const line = lines[index];
        setVisibleLines(prev => [...prev, line]);
        index++;
      } else {
        clearInterval(interval);
        // Start fade out after last line
        setTimeout(() => setFadeOut(true), 400);
        // Remove overlay and show site
        setTimeout(() => {
          sessionStorage.setItem('booted', '1');
          setDone(true);
          onDone();
        }, 900);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (done) return null;

  return (
    <div className={`${styles.overlay} ${fadeOut ? styles.fadeOut : ''}`}>
      <div className={styles.terminal}>
        <div className={styles.titleBar}>
          <div className={styles.dots}>
            <span className={styles.dot} style={{ background: '#ff5f57' }} />
            <span className={styles.dot} style={{ background: '#febc2e' }} />
            <span className={styles.dot} style={{ background: '#28c840' }} />
          </div>
          <span className={styles.termTitle}>iti@portfolio ~ bash</span>
        </div>
        <div className={styles.body}>
          {visibleLines.map((line, i) => (
            <div key={i} className={styles.line}>
              <span className={styles.lineText}>{line}</span>
            </div>
          ))}
          <span className={styles.cursor}>▋</span>
        </div>
      </div>
    </div>
  );
}
