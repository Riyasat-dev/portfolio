import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { SERVICES } from '../../data/services'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container section-inner">
        <div className="section-head">
          <span className="eyebrow">Services</span>
          <h2 className="section-heading">
            What I Can <span className="gradient">Build</span>
          </h2>
          <p className="section-subtext">
            From a single landing page to a full application — here&apos;s where I can help.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = Icons[service.icon] ?? Icons.Sparkles
            return (
              <motion.div
                key={service.id}
                className="service-card glass"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="service-icon">
                  <Icon size={22} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
