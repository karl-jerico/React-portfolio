import PillButton from '@/components/ui/PillButton'
import { profile } from '@/data/content'
import '@/styles/sections/Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">{profile.greeting}</p>
          <h1 className="hero__headline">{profile.headline}</h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <PillButton href="#contact">Get in touch</PillButton>
            <a href="#projects" className="hero__secondary">
              View Works
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__blob hero__blob--green" aria-hidden="true" />
          <div className="hero__blob hero__blob--blue" aria-hidden="true" />
          <div className="hero__portrait">
            <img
              src={profile.photo}
              alt={profile.name}
              width="280"
              height="340"
              fetchPriority="high"
            />
          </div>
          {profile.heroTags.map((tag, i) => (
            <span key={tag} className={`hero__tag hero__tag--${i + 1}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
