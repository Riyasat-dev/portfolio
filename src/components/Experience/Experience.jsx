import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TIMELINE } from '../../data/experience'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const timelineRef = useRef(null)
  const progressRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !timelineRef.current || !progressRef.current) return

    const ctx = gsap.context(() => {
      // Draws the connector line down the timeline as the section scrolls into view.
      gsap.fromTo(
        progressRef.current,
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      )
    }, timelineRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section id="experience" className="section experience">
      <div className="container section-inner">
        <div className="section-head">
          <span className="eyebrow">Experience &amp; Education</span>
          <h2 className="section-heading">
            My <span className="gradient">journey</span> so far
          </h2>
          <p className="section-subtext">
            From formal education to self-driven learning and freelance practice.
          </p>
        </div>

        <div className="timeline-wrap" ref={timelineRef}>
          <span className="timeline-track" aria-hidden="true">
            <span className="timeline-progress" ref={progressRef} />
          </span>
          <ol className="timeline">
          {TIMELINE.map((item, i) => (
            <motion.li
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot" />
              </div>
              <div className="timeline-content glass">
                <div className="timeline-meta">
                  <span className="timeline-year">{item.year}</span>
                  <span className="timeline-type">{item.type}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
