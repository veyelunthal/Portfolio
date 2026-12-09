import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOCUS_HIGHLIGHTS = [
  'Data Structures, Algorithms & Competitive Programming',
  'Applied Machine Learning & NLP Workflows',
  'Full-Stack Web Engineering with React & Python/Node',
  'Hackathon Rapid Prototyping & System Design',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">
            Engineering intelligent software with algorithmic clarity.
          </h2>
          <p className="section-subtitle">
            Bridging strong computer science fundamentals with practical AI and full-stack development.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.article
            className="glass-card about-narrative"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="about-paragraphs">
              <p>
                I&apos;m <strong>{PROFILE.name}</strong>, an undergraduate pursuing{' '}
                <strong>{PROFILE.branch}</strong> at <strong>{PROFILE.college}</strong>.
              </p>
              <p>
                My foundation is built on a deep passion for{' '}
                <strong>Data Structures and Algorithms</strong>. Solving timed algorithmic
                challenges sharpens how I break down complex constraints, reason about edge cases,
                and write clean, efficient code.
              </p>
              <p>
                Alongside competitive programming, I build end-to-end applications across{' '}
                <strong>Machine Learning</strong> and <strong>Full-Stack Development</strong>—from
                offline-first AI business assistants and computer-vision parking monitors to
                sentiment analytics dashboards and productivity platforms.
              </p>
              <p>
                I thrive in hackathons and collaborative engineering environments, driven by
                continuous learning and a commitment to solving real-world problems with reliable
                technology.
              </p>
            </div>
          </motion.article>

          <motion.div
            className="about-side-cards"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="glass-card info-card">
              <div className="info-card-header">
                <div className="icon-badge">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.06rem' }}>Education</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Undergraduate Degree
                  </p>
                </div>
              </div>
              <p style={{ fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.96rem' }}>
                {PROFILE.branch}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {PROFILE.college}
              </p>
            </div>

            <div className="glass-card info-card">
              <div className="info-card-header">
                <div className="icon-badge icon-badge-cyan">
                  <Cpu size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.06rem' }}>Core Focus Areas</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    What I practice &amp; build
                  </p>
                </div>
              </div>
              <ul className="focus-list">
                {FOCUS_HIGHLIGHTS.map((item) => (
                  <li key={item} className="focus-item">
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card info-card">
              <div className="info-card-header" style={{ marginBottom: '0.5rem' }}>
                <div className="icon-badge icon-badge-blue">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.06rem' }}>Engineering Mindset</h3>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Focused on continuous learning, clean architecture, and turning challenging ideas
                into usable, real-world software.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
