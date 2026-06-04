import { useState } from 'react'
import { projects, type Project } from '@/data/content'
import Modal from '@/components/ui/Modal'
import '@/styles/sections/Projects.css'

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__head">
          <h2 className="section-heading">Latest Projects</h2>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <button
              type="button"
              key={project.title}
              className="project-card"
              onClick={() => setSelected(project)}
              aria-haspopup="dialog"
            >
              <div className="project-card__thumb">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                />
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>
              <ul className="project-card__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className="project-card__cta">View details →</span>
            </button>
          ))}
        </div>
      </div>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
      >
        {selected && (
          <div className="project-modal">
            <div className="project-modal__media">
              <img src={selected.image} alt={`${selected.title} screenshot`} />
            </div>
            <div className="project-modal__body">
              <h3 className="project-modal__title">{selected.title}</h3>
              <ul className="project-modal__tags">
                {selected.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <p className="project-modal__overview">{selected.overview}</p>
              <h4 className="project-modal__subhead">Highlights</h4>
              <ul className="project-modal__highlights">
                {selected.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
