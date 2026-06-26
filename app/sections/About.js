'use client';
import styles from './About.module.css';

const highlights = [
  { icon: '⚛️', title: 'React & Frontend', desc: 'Building interactive UIs with ReactJS, JavaScript, Tailwind CSS and Bootstrap' },
  { icon: '🖥️', title: 'Backend Dev', desc: 'Creating RESTful APIs and server-side logic with Node.js and Express.js' },
  { icon: '🤖', title: 'AI Integration', desc: 'Developing AI-powered tools like code reviewers using modern LLM APIs' },
  { icon: '🔌', title: 'IoT & Hardware', desc: 'Building real-world solutions with Arduino, RFID sensors and real-time automation' },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className={`orb orb-violet ${styles.orb}`} />
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// about me</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-subtitle">A curious builder who loves turning ideas into impactful digital experiences</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.textBlock}>
            <p className={styles.lead}>
              Hi! I&apos;m <strong>Iti Patidar</strong>, a <strong>Full Stack Developer</strong> and
              MCA student at <strong>IIPS, DAVV</strong>, Indore, maintaining a CGPA of{' '}
              <strong>9.07</strong>.
            </p>
            <p className={styles.body}>
              I&apos;m passionate about crafting <strong>modern web applications</strong> that solve
              real-world problems. My stack spans the entire spectrum — from designing sleek
              frontends with <strong>React &amp; Tailwind CSS</strong> to building robust backend
              systems with <strong>Node.js, Express.js, and MySQL</strong>.
            </p>
            <p className={styles.body}>
              Beyond web dev, I&apos;ve explored <strong>IoT with Arduino &amp; RFID</strong> and
              AI-powered tooling. I&apos;ve solved <strong>150+ coding problems</strong> on LeetCode,
              participated in <strong>hackathons</strong>, and co-ordinate placement drives as
              a <strong>Placement Cell Coordinator</strong> at my institute.
            </p>

            <div className={styles.funFacts}>
              <div className={styles.funFact}>
                <span className={styles.funIcon}>📍</span>
                <span>Indore, Madhya Pradesh, India</span>
              </div>
              <div className={styles.funFact}>
                <span className={styles.funIcon}>🎓</span>
                <span>MCA (5 Years) at IIPS, DAVV — Class of 2027</span>
              </div>
              <div className={styles.funFact}>
                <span className={styles.funIcon}>🎯</span>
                <span>Currently: Open to internship &amp; full-time roles</span>
              </div>
            </div>
          </div>

          <div className={styles.cards}>
            {highlights.map(({ icon, title, desc }) => (
              <div className={`glass-card ${styles.card}`} key={title}>
                <span className={styles.cardIcon}>{icon}</span>
                <div>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
