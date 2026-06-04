import { profile, siteCopy } from '@/data/content'
import '@/styles/layout/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <h3>Navigation</h3>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#projects">Works</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h3>Social</h3>
          <ul>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h3>Information</h3>
          <ul>
            <li>
              <a href={profile.links.email}>{profile.email}</a>
            </li>
            <li>{profile.phone}</li>
          </ul>
        </div>
        <p className="footer__tagline">
          {siteCopy.footerTagline.map((line, i) => (
            <span key={i}>
              {line}
              {i < siteCopy.footerTagline.length - 1 && <br />}
            </span>
          ))}
        </p>
      </div>
    </footer>
  )
}
