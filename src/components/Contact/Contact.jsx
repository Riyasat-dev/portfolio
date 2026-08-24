import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  ArrowUpRight,
  Download,
  BriefcaseBusiness,
} from "lucide-react";
import { CONTACT_INFO, SOCIAL_LINKS } from "../../data/site";
import "./Contact.css";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  x: Twitter,
  mail: Mail,
};

const QUICK_LINKS = [
  {
    label: "View My Work",
    href: "#projects",
    icon: "📂",
  },
  {
    label: "My Skills",
    href: "#skills",
    icon: "⚡",
  },
  {
    label: "Experience",
    href: "#experience",
    icon: "📜",
  },
  {
    label: "About Me",
    href: "#about",
    icon: "👤",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container section-inner contact-grid">
        {/* LEFT — CONTACT INFO */}
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Contact</span>

          <h2 className="section-heading">
            Let&apos;s Build Something <span className="gradient">Amazing</span>
          </h2>

          <p className="section-subtext">
            Have a project in mind or just want to say hi? My inbox is open.
            Let&apos;s create something meaningful together.
          </p>

          <ul className="contact-info">
            <li>
              <Mail size={18} />
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_INFO.email}`}
                target="_blank"
                rel="noreferrer"
              >
                {CONTACT_INFO.email}
              </a>
            </li>

            <li>
              <MapPin size={18} />
              <span>{CONTACT_INFO.location}</span>
            </li>
          </ul>

          <ul className="contact-socials">
            {SOCIAL_LINKS.map((link) => {
              const Icon = ICONS[link.icon] ?? Mail;

              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* RIGHT — FREELANCE CARD */}
        <motion.div
          className="contact-freelance-card glass"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="freelance-glow" aria-hidden="true" />

          <div className="freelance-header">
            <div className="freelance-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <span className="availability-badge">
              <span className="availability-dot" />
              Available for work
            </span>
          </div>

          <h3>
            Available for <span className="gradient">Freelance</span>
          </h3>

          <p className="freelance-description">
            I&apos;m currently available for freelance work and exciting
            projects. Let&apos;s build something amazing together!
          </p>

          <div className="quick-links">
            <h4>Quick Links</h4>

            <div className="quick-links-list">
              {QUICK_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="quick-link">
                  <span className="quick-link-left">
                    <span className="quick-link-icon">{link.icon}</span>

                    <span>{link.label}</span>
                  </span>

                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </div>

          <a
            href="/resume.pdf"
            className="btn btn-primary resume-button"
            download
          >
            <Download size={17} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
