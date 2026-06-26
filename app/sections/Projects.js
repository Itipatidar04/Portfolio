'use client';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'AI Code Reviewer',
    description: 'An AI-powered code review tool with a dual-panel interface providing real-time feedback to detect bugs, suggest optimizations, and improve code quality — reducing manual review effort by 40%.',
    tags: ['ReactJS', 'Node.js', 'Express.js', 'AI / LLM API', 'JavaScript'],
    github: 'https://github.com/Itipatidar04',
    demo: null,
    accent: '#00f5ff',
    emoji: '🤖',
    featured: true,
    stats: [
      { label: 'Review Effort', val: '−40%' },
      { label: 'Interface', val: 'Dual-panel' },
      { label: 'Feedback', val: 'Real-time' },
    ],
  },
  {
    title: 'LeChalo – Ride Sharing',
    description: 'A ride-sharing web application allowing users to offer and request rides on common routes with secure authentication and an efficient booking flow, reducing manual communication by 15%.',
    tags: ['ReactJS', 'Node.js', 'Express.js', 'MySQL', 'JavaScript'],
    github: 'https://github.com/Itipatidar04',
    demo: null,
    accent: '#8b5cf6',
    emoji: '🚗',
    featured: true,
    stats: [
      { label: 'Communication', val: '−15%' },
      { label: 'Auth', val: 'Secure JWT' },
      { label: 'Type', val: 'Full Stack' },
    ],
  },
  {
    title: 'Shopping Bandhu',
    description: 'An IoT-based automatic billing system enabling seamless, contactless checkout using RFID, sensors, and Arduino — reducing manual billing effort and checkout time by 30%.',
    tags: ['Arduino', 'RFID', 'IoT', 'C++', 'Sensors'],
    github: 'https://github.com/Itipatidar04',
    demo: null,
    accent: '#f59e0b',
    emoji: '🛒',
    featured: false,
    stats: null,
  },
];

export default function Projects() {
  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// my work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Real-world applications I&apos;ve designed and built from scratch</p>
        </div>

        {/* Featured Projects */}
        <div className={styles.featured}>
          {featured.map((project) => (
            <div className={`glass-card ${styles.featuredCard}`} key={project.title}
              style={{ '--accent': project.accent }}>
              <div className={styles.featuredTop}>
                <div className={styles.projectEmoji}>{project.emoji}</div>
                <div className={styles.featuredBadge}>Featured</div>
              </div>

              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>

              {project.stats && (
                <div className={styles.statsRow}>
                  {project.stats.map(({ label, val }) => (
                    <div className={styles.projectStat} key={label}>
                      <span className={styles.projectStatVal}>{val}</span>
                      <span className={styles.projectStatLabel}>{label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className={styles.tags}>
                {project.tags.map(tag => (
                  <span className={styles.tag} key={tag}>{tag}</span>
                ))}
              </div>

              <div className={styles.links}>
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className={`btn btn-outline ${styles.linkBtn}`}
                  id={`project-github-${project.title.replace(/\s+/g, '-').toLowerCase()}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  View on GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer"
                    className={`btn btn-primary ${styles.linkBtn}`}
                    id={`project-demo-${project.title.replace(/\s+/g, '-').toLowerCase()}`}>
                    Live Demo
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        {rest.length > 0 && (
          <>
            <h3 className={styles.othersTitle}>More Projects</h3>
            <div className={styles.grid}>
              {rest.map((project) => (
                <div className={`glass-card ${styles.card}`} key={project.title}
                  style={{ '--accent': project.accent }}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardEmoji}>{project.emoji}</span>
                    <div className={styles.cardLinks}>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                        id={`project-github-${project.title.replace(/\s+/g, '-').toLowerCase()}`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className={styles.iconLink}>
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.description}</p>
                  <div className={styles.tags}>
                    {project.tags.slice(0, 3).map(tag => (
                      <span className={styles.tag} key={tag}>{tag}</span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className={styles.tagMore}>+{project.tags.length - 3}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
