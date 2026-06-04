import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { about, profile } from '@/data/content'
import '@/styles/sections/About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <h2 className="about__heading">{about.heading}</h2>

        <div className="about__body">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="about__education">
          <strong>{about.education.degree}</strong> — {about.education.school} (
          {about.education.period})
        </p>

        <div className="about__social">
          <span>Follow me on:</span>
          <a href={profile.links.github} aria-label="GitHub" target="_blank" rel="noreferrer">
            <FiGithub />
          </a>
          <a
            href={profile.links.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin />
          </a>
          <a href={profile.links.email} aria-label="Email">
            <FiMail />
          </a>
        </div>
      </div>
    </section>
  )
}
