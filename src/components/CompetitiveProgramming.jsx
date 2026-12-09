import { motion } from 'framer-motion';
import { ExternalLink, Flame, Info, TerminalSquare } from 'lucide-react';
import { PROFILE } from '../data/profile';

const BADGE_CLASS_MAP = {
  purple: 'icon-badge',
  blue: 'icon-badge icon-badge-blue',
  cyan: 'icon-badge icon-badge-cyan',
};

export default function CompetitiveProgramming({ onPlaceholderClick }) {
  const handleProfileClick = (e, item) => {
    if (!item.profileUrl) {
      e.preventDefault();
      onPlaceholderClick(
        `${item.platform} profile URL is an editable placeholder. Update it in src/data/profile.js.`
      );
    }
  };

  return (
    <section id="competitive-programming" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-eyebrow">
            <TerminalSquare size={14} />
            <span>Competitive Programming</span>
          </div>
          <h2 className="section-title">Algorithmic practice &amp; contest platforms.</h2>
          <p className="section-subtitle">
            Dedicated profiles across major online judges. Ratings and problem counts are kept as
            editable placeholders until verified live stats are connected.
          </p>
        </motion.div>

        <div className="cp-grid">
          {PROFILE.competitiveProfiles.map((item, idx) => (
            <motion.article
              key={item.id}
              className="glass-card cp-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div className="cp-header">
                <div className="cp-platform">
                  <div className={BADGE_CLASS_MAP[item.accent] || 'icon-badge'}>
                    <Flame size={19} />
                  </div>
                  <div>
                    <h3 className="cp-platform-name">{item.platform}</h3>
                    <div className="cp-handle">{item.handle}</div>
                  </div>
                </div>
              </div>

              <div className="cp-stats">
                <div className="cp-stat-box">
                  <div className="cp-stat-label">{item.ratingLabel}</div>
                  <div className="cp-stat-value">{item.ratingValue}</div>
                </div>
                <div className="cp-stat-box">
                  <div className="cp-stat-label">{item.solvedLabel}</div>
                  <div className="cp-stat-value">{item.solvedValue}</div>
                </div>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{item.note}</p>

              <a
                href={item.profileUrl || '#competitive-programming'}
                target={item.profileUrl ? '_blank' : undefined}
                rel={item.profileUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleProfileClick(e, item)}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%' }}
              >
                <span>
                  {item.profileUrl ? `Visit ${item.platform}` : `${item.platform} (Editable URL)`}
                </span>
                <ExternalLink size={14} />
              </a>
            </motion.article>
          ))}
        </div>

        <div className="placeholder-notice">
          <Info size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
          <span>
            No ratings or problem counts are fabricated. Edit <code>competitiveProfiles</code> in{' '}
            <code>src/data/profile.js</code> to display your real handles, links, and statistics.
          </span>
        </div>
      </div>
    </section>
  );
}
