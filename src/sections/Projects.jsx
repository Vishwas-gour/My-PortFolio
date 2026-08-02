import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiCalendar } from "react-icons/fi";
import { projects, profile, projectImages } from "../data/resumeData";
import "./Projects.css";

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            Full-stack platforms built for real users — from payment infrastructure to
            e-commerce, each shipped with secured REST APIs and production deployments.
          </p>
        </motion.div>

        <div className="projects__list">
          {projects.map((project, idx) => {
            const imgSrc = projectImages[project.name];
            return (
              <motion.article
                className="card card--hover project-card"
                key={project.name}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: idx * 0.07 }}
              >
                {/* ── Visual panel with real screenshot ── */}
                <div className="project-card__visual">
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={`${project.name} screenshot`}
                      className="project-card__img"
                      draggable={false}
                    />
                  ) : null}
                  {/* Overlay */}
                  <div className="project-card__overlay" aria-hidden="true">
                    <span className="project-card__visual-name">{project.name}</span>
                    <span className="project-card__visual-sub">{project.subtitle}</span>
                  </div>
                </div>

                {/* ── Content body ── */}
                <div className="project-card__body">
                  <div className="project-card__head">
                    <div>
                      <h3 className="project-card__name">{project.name}</h3>
                      <p className="project-card__subtitle">{project.subtitle}</p>
                    </div>
                    <span className="tag project-card__year">
                      <FiCalendar size={11} /> {project.year}
                    </span>
                  </div>

                  <p className="project-card__type">{project.type}</p>
                  <p className="project-card__desc">{project.description}</p>

                  <ul className="project-card__features">
                    {project.features.slice(0, 4).map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>

                  <div className="project-card__stack">
                    {project.stack.map((tech) => (
                      <span className="tag" key={tech}>{tech}</span>
                    ))}
                  </div>

                  <p className="project-card__resp">
                    <strong>Role:</strong> {project.responsibilities}
                  </p>

                  <div className="project-card__actions">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost"
                    >
                      <FiGithub size={14} /> GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
