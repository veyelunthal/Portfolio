import { motion } from 'framer-motion';
import { Award, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-eyebrow">
            <Trophy size={14} />
            <span>Achievements &amp; Recognition</span>
          </div>
          <h2 className="section-title">Milestones in programming &amp; hackathons.</h2>
          <p className="section-subtitle">
            Highlights from national hackathons, competitive coding contests, and collegiate
            recognition.
          </p>
        </motion.div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.highlight ? Trophy : idx % 2 === 0 ? Award : Medal;

            return (
              <motion.article
                key={item.id}
                className="glass-card achievement-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
              >
                <div className="achievement-top">
                  <div className={item.highlight ? 'icon-badge icon-badge-cyan' : 'icon-badge'}>
                    <Icon size={19} />
                  </div>
                  <span className={`achievement-badge ${item.highlight ? 'highlight' : ''}`}>
                    {item.badge}
                  </span>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-detail">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
