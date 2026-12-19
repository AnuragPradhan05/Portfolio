import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import "../styles/ProjectAccordion.css";

export default function ProjectAccordion({ projects }) {
  const [openIndex, setOpenIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.38, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="project-accordion">
      {projects.map((project, index) => {
        const isOpen = openIndex === index;
        const panelId = `project-accordion-panel-${index}`;

        return (
          <motion.article
            className={`project-accordion-item${isOpen ? " is-open" : ""}`}
            key={project.title}
            layout={!prefersReducedMotion}
            transition={transition}
          >
            <button
              className="project-accordion-trigger"
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="project-accordion-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-accordion-title">{project.title}</span>
              <span className="project-accordion-tech" aria-label="Technologies">
                {project.tech.slice(0, 3).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </span>
              <motion.span
                className="project-accordion-chevron"
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.25 }
                }
                aria-hidden="true"
              >
                <FaChevronDown />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  className="project-accordion-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={transition}
                >
                  <div className="project-accordion-panel-inner">
                    <ProjectCard
                      title={project.title}
                      description={project.desc}
                      tech={project.tech}
                      github={project.github}
                      live={project.live}
                      image={project.image}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}
