'use client';
import styles from './Experience.module.css';

const education = [
  {
    degree: 'Master of Computer Application (5 Years)',
    school: 'IIPS, DAVV — Indore',
    period: '2022 – Present',
    detail: 'CGPA: 9.07',
    logo: '🎓',
    accent: '#00f5ff',
  },
  {
    degree: 'Class XII (PCM)',
    school: 'Sacred Heart School, Indore',
    period: '2021 – 2022',
    detail: 'Percentage: 86%',
    logo: '🏫',
    accent: '#8b5cf6',
  },
  {
    degree: 'Class X',
    school: 'Sacred Heart School, Indore',
    period: '2019 – 2020',
    detail: 'Percentage: 92.4%',
    logo: '📚',
    accent: '#f59e0b',
  },
];

const certifications = [
  {
    title: 'Applications of AI for Anomaly Detection',
    issuer: 'NVIDIA',
    period: 'Feb 2026',
    desc: 'Workshop focused on AI-based techniques for identifying anomalies in data patterns.',
    icon: '🤖',
    color: '#76b900',
  },
  {
    title: 'IoT Workshop – Shopping Bandhu',
    issuer: 'Hands-on Workshop',
    period: 'Nov 2024',
    desc: 'Covered sensors, RFID, Arduino, and real-time data flow concepts through hands-on projects.',
    icon: '🔌',
    color: '#00979D',
  },
  {
    title: 'Application Developer – Web & Mobile',
    issuer: 'NCVET / PMKVY Certified',
    period: 'May 2023',
    desc: 'Comprehensive full-stack training covering frontend, backend, REST APIs, and deployment workflows.',
    icon: '🌐',
    color: '#8b5cf6',
  },
];

const achievements = [
  { icon: '🏆', text: 'Placement Cell Coordinator at IIPS@DAVV — managed placement drives and HR coordination' },
  { icon: '💻', text: 'Solved 150+ coding problems on LeetCode and multiple competitive programming platforms' },
  { icon: '⚡', text: 'Participated in WittyHacks — a 36-hour hackathon organized by NMIMS' },
  { icon: '⭐', text: 'CGPA of 9.07 — consistently among top performers in MCA program' },
];

export default function Experience() {
  return (
    <section className={`section ${styles.section}`} id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// my journey</span>
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-subtitle">Academic background, certifications, and what drives me forward</p>
        </div>

        <div className={styles.layout}>
          {/* Left Column: Education + Achievements */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>
              <span className={styles.columnIcon}>🎓</span>
              Education
            </h3>

            <div className={styles.timeline}>
              {education.map((edu, i) => (
                <div className={styles.timelineItem} key={edu.degree}>
                  <div className={styles.timelineLine}>
                    <div className={styles.timelineDot} style={{ borderColor: edu.accent }}>
                      {edu.logo}
                    </div>
                    {i < education.length - 1 && <div className={styles.timelineConnector} />}
                  </div>
                  <div className={`glass-card ${styles.card}`}>
                    <h4 className={styles.role}>{edu.degree}</h4>
                    <div className={styles.meta}>
                      <span className={styles.company} style={{ color: edu.accent }}>{edu.school}</span>
                    </div>
                    <div className={styles.eduMeta}>
                      <span className={styles.period}>📅 {edu.period}</span>
                      <span className={styles.detail}>✨ {edu.detail}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className={`${styles.columnTitle} ${styles.achieveTitle}`}>
              <span className={styles.columnIcon}>🏆</span>
              Achievements
            </h3>
            <div className={styles.achieveList}>
              {achievements.map(({ icon, text }) => (
                <div className={styles.achieve} key={text}>
                  <span>{icon}</span>
                  <span className={styles.achieveText}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>
              <span className={styles.columnIcon}>📜</span>
              Certifications & Workshops
            </h3>
            <div className={styles.certList}>
              {certifications.map((cert) => (
                <div className={`glass-card ${styles.certCard}`} key={cert.title}
                  style={{ '--cert-color': cert.color }}>
                  <div className={styles.certTop}>
                    <div className={styles.certIconWrap}>
                      <span className={styles.certIcon}>{cert.icon}</span>
                    </div>
                    <div>
                      <h4 className={styles.certTitle}>{cert.title}</h4>
                      <div className={styles.certMeta}>
                        <span className={styles.certIssuer}>{cert.issuer}</span>
                        <span className={styles.certPeriod}>{cert.period}</span>
                      </div>
                    </div>
                  </div>
                  <p className={styles.certDesc}>{cert.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
