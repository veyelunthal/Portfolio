import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ onPlaceholderClick }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedNote, setSubmittedNote] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedNote) {
      setSubmittedNote('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedNote(
      `Thanks, ${formData.name.trim()}! Your message passed frontend validation. Because this static portfolio does not have a backend email service configured yet, no email was transmitted — connect Formspree, EmailJS, or an API endpoint in Contact.jsx to enable live delivery.`
    );
    setFormData(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onPlaceholderClick(
        `Email placeholder: ${PROFILE.contact.email} (update it in src/data/profile.js).`
      );
    }
  };

  const handleSocialClick = (e, social) => {
    if (!social.url) {
      e.preventDefault();
      onPlaceholderClick(
        `${social.label} URL is an editable placeholder. Add your real link in src/data/profile.js.`
      );
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-eyebrow">
            <Mail size={14} />
            <span>Contact</span>
          </div>
          <h2 className="section-title">Let&apos;s connect and collaborate.</h2>
          <p className="section-subtitle">
            Open to software engineering internships, AI/ML collaborations, hackathons, and
            interesting technical discussions.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <h3 className="contact-cta-title gradient-text">
                {PROFILE.contact.ctaHeadline}
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.65rem', fontSize: '0.95rem' }}>
                Reach out via the contact channels below or validate a message using the form.
                Replace the placeholder contact handles in <code>src/data/profile.js</code> before
                deploying.
              </p>
            </div>

            <div className="contact-links-list">
              <div className="contact-link-item">
                <div className="contact-link-left">
                  <div className="icon-badge icon-badge-cyan">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-link-label">
                      Email {PROFILE.contact.emailIsPlaceholder ? '(Placeholder)' : ''}
                    </div>
                    <div className="contact-link-value">{PROFILE.contact.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="icon-btn"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check size={16} color="var(--accent-cyan)" /> : <Copy size={16} />}
                </button>
              </div>

              <a
                href={PROFILE.socials.linkedin.url || '#contact'}
                target={PROFILE.socials.linkedin.url ? '_blank' : undefined}
                rel={PROFILE.socials.linkedin.url ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, PROFILE.socials.linkedin)}
                className="contact-link-item"
              >
                <div className="contact-link-left">
                  <div className="icon-badge icon-badge-blue">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <div className="contact-link-label">
                      LinkedIn {PROFILE.socials.linkedin.isPlaceholder ? '(Placeholder)' : ''}
                    </div>
                    <div className="contact-link-value">{PROFILE.socials.linkedin.handle}</div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" />
              </a>

              <a
                href={PROFILE.socials.github.url || '#contact'}
                target={PROFILE.socials.github.url ? '_blank' : undefined}
                rel={PROFILE.socials.github.url ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, PROFILE.socials.github)}
                className="contact-link-item"
              >
                <div className="contact-link-left">
                  <div className="icon-badge">
                    <Github size={18} />
                  </div>
                  <div>
                    <div className="contact-link-label">
                      GitHub {PROFILE.socials.github.isPlaceholder ? '(Placeholder)' : ''}
                    </div>
                    <div className="contact-link-value">{PROFILE.socials.github.handle}</div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, internship, or inquiry"
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  required
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea or opportunity..."
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  required
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>

              {submittedNote && (
                <div className="form-feedback" role="status" aria-live="polite">
                  <CheckCircle2 size={18} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{submittedNote}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
