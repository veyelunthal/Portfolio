import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero({ onPlaceholderClick, onResumeClick }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  const handleSocialClick = (e, social) => {
    if (!social.url) {
      e.preventDefault();
      onPlaceholderClick(
        `${social.label} URL is currently a placeholder. Add your ${social.label} link in src/data/profile.js.`
      );
    }
  };

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="hero-badge">
            <span className="status-pulse" aria-hidden="true" />
            <span>B.E. CSE (AI &amp; ML) · Sri Eshwar College of Engineering</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}.</span>
          </h1>

          <div className="hero-typing-row" aria-live="polite">
            <span className="typing-prefix">&gt;</span>
            <span className="typing-dynamic">{displayedText}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-tagline">&ldquo;{PROFILE.tagline}&rdquo;</p>

          <p className="hero-description">{PROFILE.heroDescription}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
            <a
              href={PROFILE.resume.url}
              download={PROFILE.resume.fileName}
              onClick={onResumeClick}
              className="btn btn-ghost"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.socials.github.url || '#contact'}
              target={PROFILE.socials.github.url ? '_blank' : undefined}
              rel={PROFILE.socials.github.url ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleSocialClick(e, PROFILE.socials.github)}
              className="social-pill"
              aria-label="GitHub profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.socials.linkedin.url || '#contact'}
              target={PROFILE.socials.linkedin.url ? '_blank' : undefined}
              rel={PROFILE.socials.linkedin.url ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleSocialClick(e, PROFILE.socials.linkedin)}
              className="social-pill"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.socials.leetcode.url || '#competitive-programming'}
              target={PROFILE.socials.leetcode.url ? '_blank' : undefined}
              rel={PROFILE.socials.leetcode.url ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleSocialClick(e, PROFILE.socials.leetcode)}
              className="social-pill"
              aria-label="LeetCode profile"
            >
              <Code2 size={16} />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots" aria-hidden="true">
                <span className="terminal-dot" style={{ background: '#ef4444' }} />
                <span className="terminal-dot" style={{ background: '#f59e0b' }} />
                <span className="terminal-dot" style={{ background: '#10b981' }} />
              </div>
              <span className="terminal-filename">
                <Terminal size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                veyelunthal.profile.ts
              </span>
            </div>

            <pre className="code-block">
              <code>
                <span className="code-kw">const</span>{' '}
                <span className="code-fn">developer</span> = {'{\n'}
                {'  '}<span className="code-key">name</span>:{' '}
                <span className="code-str">&quot;Veyelunthal&quot;</span>,{'\n'}
                {'  '}<span className="code-key">degree</span>:{' '}
                <span className="code-str">&quot;B.E. CSE (AI &amp; ML)&quot;</span>,{'\n'}
                {'  '}<span className="code-key">campus</span>:{' '}
                <span className="code-str">&quot;Sri Eshwar College of Engg.&quot;</span>,{'\n'}
                {'  '}<span className="code-key">focus</span>: [{'\n'}
                {'    '}<span className="code-str">&quot;Algorithms &amp; DSA&quot;</span>,{'\n'}
                {'    '}<span className="code-str">&quot;Machine Learning&quot;</span>,{'\n'}
                {'    '}<span className="code-str">&quot;Full-Stack Systems&quot;</span>{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="code-key">team</span>:{' '}
                <span className="code-str">&quot;ICPC · Team Algo Phoenix&quot;</span>{'\n'}
                {'};'}
              </code>
            </pre>

            <div className="hero-mini-grid">
              <div className="hero-mini-stat">
                <div className="hero-mini-label">Core Strength</div>
                <div className="hero-mini-value">DSA &amp; Problem Solving</div>
              </div>
              <div className="hero-mini-stat">
                <div className="hero-mini-label">Engineering Focus</div>
                <div className="hero-mini-value">AI/ML + Full-Stack</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
