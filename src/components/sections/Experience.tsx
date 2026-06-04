import { experience } from '@/data/content'
import '@/styles/sections/Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-heading">Experience</h2>

        <ol className="timeline">
          {experience.map((item) => (
            <li key={`${item.company}-${item.period}`} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__content">
                <div className="timeline__head">
                  <h3 className="timeline__role">{item.role}</h3>
                  <span className="timeline__period">{item.period}</span>
                </div>
                <p className="timeline__company">
                  {item.company} · {item.location}
                </p>
                {item.points.length > 0 && (
                  <ul className="timeline__points">
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
