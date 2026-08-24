import { motion } from 'framer-motion'
import { SKILL_GROUPS } from '../../data/skills'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container section-inner">
        <div className="section-head">
          <span className="eyebrow">Skills</span>
          <h2 className="section-heading">
            Tools I build <span className="gradient">with</span>
          </h2>
          <p className="section-subtext">
            A snapshot of the languages, frameworks and tools I use to design and
            build interactive web experiences.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.id}
              className="skill-card glass"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <h3 className="skill-card-title">{group.title}</h3>
              <p className="skill-card-desc">{group.description}</p>
              <ul className="skill-tags">
                {group.skills.map((skill) => (
                  <li key={skill} tabIndex={0}>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
