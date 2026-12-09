import { PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          &copy; {year} {PROFILE.name}. Built with React, Vite &amp; Framer Motion.
        </p>
        <div className="footer-links">
          <a href="#home" className="footer-link">
            Home
          </a>
          <a href="#projects" className="footer-link">
            Projects
          </a>
          <a href="#achievements" className="footer-link">
            Achievements
          </a>
          <a href="#contact" className="footer-link">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
