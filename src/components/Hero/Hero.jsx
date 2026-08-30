import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import ThreeScene from "../ThreeScene/ThreeScene";
import { HERO_TECH_BADGES, STATS } from "../../data/site";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useWebGLSupport } from "../../hooks/useWebGLSupport";
import profilePhoto from "../../assets/riyasat-profile1.png";
import "./Hero.css";

function StatItem({ stat, index }) {
  return (
    <motion.div
      className="stat-item"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
    >
      <span className="stat-value">
        {stat.value}
        {stat.suffix}
      </span>
      <span className="stat-label">{stat.label}</span>
    </motion.div>
  );
}

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const frameRef = useRef(null);

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-x", `${py * -8}deg`);
    el.style.setProperty("--tilt-y", `${px * 10}deg`);
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section id="home" className="hero">
      <div className="bg-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />

      {webglSupported && <ThreeScene reducedMotion={reducedMotion} />}

      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="badge-pill">
            <span className="badge-dot" aria-hidden="true" />
            Available for freelance work
          </span>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient">Riyasat Ali</span>
          </h1>
          <p className="hero-role">Frontend Developer &amp; UI/UX Enthusiast</p>
          <p className="hero-description">
            I create modern, responsive and interactive web experiences that
            make an impact.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s Talk <MessageCircle size={17} />
            </a>
          </div>

          <ul className="hero-tech" aria-label="Technologies I work with">
            {HERO_TECH_BADGES.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="hero-stats">
            {STATS.map((stat, i) => (
              <StatItem key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        >
          <div
            ref={frameRef}
            className="portrait-frame"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="portrait-ring portrait-ring-a" aria-hidden="true" />
            <div className="portrait-ring portrait-ring-b" aria-hidden="true" />
            <div className="portrait-glass">
              <img
                src={profilePhoto}
                alt="Portrait of Riyasat Ali"
                className="portrait-img"
              />
            </div>
            <span className="portrait-particle p1" aria-hidden="true" />
            <span className="portrait-particle p2" aria-hidden="true" />
            <span className="portrait-particle p3" aria-hidden="true" />
            <span className="portrait-particle p4" aria-hidden="true" />
          </div>
        </motion.div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
