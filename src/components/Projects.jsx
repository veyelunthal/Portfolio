import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Github, Info, Layers3 } from 'lucide-react';
import { PROJECTS } from '../data/projects';

const CATEGORIES = ['All', 'Full-Stack', 'AI & ML', 'Systems & Vision'];

export default function Projects({ onPlaceholderClick }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleLinkClick = (e, url, label, title) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderClick(
        `${label} link for "${title}" is an editable placeholder. Add the real URL in src/data/projects.js.`
      );
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-eyebrow">
            <FolderGit2 size={14} />
            <span>Featured Projects</span>
          </div>
          <h2 className="section-title">Building practical, intelligent applications.</h2>
          <p className="section-subtitle">
            Selected software, AI/ML, and IoT-enabled builds focused on real-world utility and
            clean architecture.
          </p>
        </motion.div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              className="glass-card project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="project-preview"
                style={{ background: project.previewGradient }}
              >
                <div className="project-preview-top">
                  <span className="project-category-badge">{project.category}</span>
                  <Layers3 size={18} color="rgba(255,255,255,0.8)" aria-hidden="true" />
                </div>
                <div className="project-preview-mock">
                  <code>{project.previewSnippet}</code>
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="project-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.githubUrl || '#projects'}
                    target={project.githubUrl ? '_blank' : undefined}
                    rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleLinkClick(e, project.githubUrl, 'GitHub', project.title)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    <Github size={15} />
                    <span>{project.githubUrl ? 'Source Code' : 'GitHub (Placeholder)'}</span>
                  </a>

                  <a
                    href={project.liveUrl || '#projects'}
                    target={project.liveUrl ? '_blank' : undefined}
                    rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleLinkClick(e, project.liveUrl, 'Live Demo', project.title)}
                    className="btn btn-ghost btn-sm"
                    style={{ flex: 1 }}
                  >
                    <ExternalLink size={15} />
                    <span>{project.liveUrl ? 'Live Demo' : 'Demo (Placeholder)'}</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="placeholder-notice">
          <Info size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
          <span>
            Project repository and demo URLs are intentionally left as editable placeholders in{' '}
            <code>src/data/projects.js</code> so no unverified links are fabricated.
          </span>
        </div>
      </div>
    </section>
  );
}
