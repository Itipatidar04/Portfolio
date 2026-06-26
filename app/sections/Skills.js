'use client';
import styles from './Skills.module.css';

const skillCategories = [
  {
    category: 'Languages',
    icon: '💻',
    skills: [
      { name: 'JavaScript', level: 88, color: '#F7DF1E' },
      { name: 'Python', level: 78, color: '#3776AB' },
      { name: 'C++', level: 72, color: '#00599C' },
      { name: 'C', level: 70, color: '#A8B9CC' },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'ReactJS', level: 85, color: '#61DAFB' },
      { name: 'HTML & CSS', level: 92, color: '#E34F26' },
      { name: 'Tailwind CSS', level: 82, color: '#06B6D4' },
      { name: 'Bootstrap', level: 80, color: '#7952B3' },
    ],
  },
  {
    category: 'Backend & Database',
    icon: '🖥️',
    skills: [
      { name: 'Node.js', level: 82, color: '#68A063' },
      { name: 'Express.js', level: 80, color: '#00f5ff' },
      { name: 'MySQL', level: 75, color: '#4479A1' },
      { name: 'REST APIs', level: 85, color: '#8b5cf6' },
    ],
  },
  {
    category: 'Tools & Others',
    icon: '🔧',
    skills: [
      { name: 'Git & GitHub', level: 88, color: '#F05032' },
      { name: 'Arduino / IoT', level: 70, color: '#00979D' },
      { name: 'RFID / Sensors', level: 65, color: '#f59e0b' },
      { name: 'VS Code', level: 95, color: '#007ACC' },
    ],
  },
];

const techBadges = [
  'JavaScript', 'ReactJS', 'Node.js', 'Express.js',
  'Python', 'C', 'C++', 'HTML5', 'CSS3',
  'Tailwind CSS', 'Bootstrap', 'MySQL',
  'Git', 'GitHub', 'REST APIs',
  'Arduino', 'RFID', 'IoT',
  'VS Code', 'Linux',
];

export default function Skills() {
  return (
    <section className={`section ${styles.section}`} id="skills">
      <div className={`orb orb-cyan ${styles.orb}`} />
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// tech stack</span>
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">Technologies I use to design, build and deploy web applications</p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map(({ category, icon, skills }) => (
            <div className={`glass-card ${styles.card}`} key={category}>
              <div className={styles.cardHeader}>
                <span className={styles.categoryIcon}>{icon}</span>
                <h3 className={styles.categoryName}>{category}</h3>
              </div>
              <div className={styles.skillList}>
                {skills.map(({ name, level, color }) => (
                  <div className={styles.skill} key={name}>
                    <div className={styles.skillMeta}>
                      <span className={styles.skillName}>{name}</span>
                      <span className={styles.skillLevel}>{level}%</span>
                    </div>
                    <div className={styles.bar}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${level}%`,
                          background: `linear-gradient(90deg, ${color}aa, ${color})`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Badges */}
        <div className={styles.badgesSection}>
          <h3 className={styles.badgesTitle}>Full tech stack at a glance</h3>
          <div className={styles.badges}>
            {techBadges.map((tech) => (
              <span className={styles.badge} key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
