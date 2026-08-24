import { motion } from 'framer-motion'
import { Download, Sparkles, MonitorSmartphone, Wand2 } from 'lucide-react'
import './About.css'

const FOCUS_AREAS = [
  { icon: MonitorSmartphone, label: 'Responsive websites' },
  { icon: Sparkles, label: 'Modern interfaces' },
  { icon: Wand2, label: 'Smooth animations' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container section-inner about-grid">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">About Me</span>
          <h2 className="section-heading">
            Building interfaces that feel <span className="gradient">alive</span>
          </h2>
          <p className="about-text">
            I&apos;m a frontend developer focused on crafting modern interfaces and
            responsive websites with clean, maintainable code. My work sits at the
            intersection of UI/UX and engineering — I care as much about how an
            interface feels to use as how well it&apos;s built.
          </p>
          <p className="about-text">
            I bring interfaces to life with smooth animations and interactive
            experiences, using motion and depth to guide attention rather than
            distract from it. Every project starts with the same question: how do I
            make this simpler and more enjoyable to use?
          </p>

          <ul className="about-focus-list">
            {FOCUS_AREAS.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={18} />
                {label}
              </li>
            ))}
          </ul>

          <a href="/resume.pdf" className="btn btn-primary" download>
            <Download size={17} />
            Download CV
          </a>
        </motion.div>

        <motion.div
          className="about-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-visual-card glass">
            <div className="about-orbit" aria-hidden="true">
              <span className="orbit-ring r1" />
              <span className="orbit-ring r2" />
              <span className="orbit-core" />
            </div>
            <div className="about-tags">
              <span>UI/UX</span>
              <span>React</span>
              <span>Clean Code</span>
              <span>Motion</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
