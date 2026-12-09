import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Code2,
  Cpu,
  Layout,
  Server,
  Wrench,
  BrainCircuit,
};

const BADGE_CLASS_MAP = {
  purple: 'icon-badge',
  blue: 'icon-badge icon-badge-blue',
  cyan: 'icon-badge icon-badge-cyan',
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-eyebrow">
            <Layers size={14} />
            <span>Technical Skills</span>
          </div>
          <h2 className="section-title">A versatile stack across systems, web, and AI.</h2>
          <p className="section-subtitle">
            Technologies and computer science foundations I work with across algorithmic problem
            solving, backend services, interactive interfaces, and machine learning pipelines.
          </p>
        </motion.div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const IconComponent = ICON_MAP[category.icon] || Code2;
            const badgeClass = BADGE_CLASS_MAP[category.accent] || 'icon-badge';

            return (
              <motion.article
                key={category.id}
                className="glass-card skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div className="skill-card-top">
                  <div className="skill-card-title-wrap">
                    <div className={badgeClass}>
                      <IconComponent size={19} />
                    </div>
                    <h3 className="skill-card-title">{category.title}</h3>
                  </div>
                  <span className="skill-count">{category.items.length}</span>
                </div>

                <div className="skill-pills">
                  {category.items.map((skill) => (
                    <span key={skill} className="skill-pill">
                      <span className="skill-dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
