'use client';
import styles from './Currently.module.css';

// ✏️ UPDATE THESE anytime your situation changes!
const currently = {
  learning: 'Next.js & TypeScript',
  building: 'AI Code Reviewer v2',
  reading: 'Clean Code — Robert C. Martin',
  listeningTo: 'Lo-fi beats while coding 🎵',
  openTo: 'Internships & Full-time roles',
};

export default function Currently() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.pulse} />
        <span className={styles.title}>Currently</span>
      </div>
      <ul className={styles.list}>
        <li className={styles.item}>
          <span className={styles.emoji}>📖</span>
          <span className={styles.label}>Learning</span>
          <span className={styles.value}>{currently.learning}</span>
        </li>
        <li className={styles.item}>
          <span className={styles.emoji}>🛠️</span>
          <span className={styles.label}>Building</span>
          <span className={styles.value}>{currently.building}</span>
        </li>
        <li className={styles.item}>
          <span className={styles.emoji}>📚</span>
          <span className={styles.label}>Reading</span>
          <span className={styles.value}>{currently.reading}</span>
        </li>
        <li className={styles.item}>
          <span className={styles.emoji}>🎯</span>
          <span className={styles.label}>Open to</span>
          <span className={`${styles.value} ${styles.highlight}`}>{currently.openTo}</span>
        </li>
      </ul>
    </div>
  );
}
