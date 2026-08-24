import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "../../data/projects";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container section-inner">
        <div className="section-head">
          <span className="eyebrow">Projects</span>

          <h2 className="section-heading">
            Selected <span className="gradient">work</span>
          </h2>

          <p className="section-subtext">
            A selection of projects showcasing modern interfaces, responsive
            experiences, animations, and frontend development.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              className="project-card glass"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: (i % 3) * 0.1,
              }}
            >
              {/* Project Image */}
              <div className="project-preview">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="project-image"
                  />
                ) : (
                  <div className="project-placeholder">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <strong>
                      {project.title
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)}
                    </strong>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="project-body">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <ul className="project-tech">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      className="project-link project-live"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  )}

                  {project.githubUrl !== "#" && (
                    <a
                      href={project.githubUrl}
                      className="project-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl === "#" && project.githubUrl === "#" && (
                    <span className="project-coming-soon">Coming Soon</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
