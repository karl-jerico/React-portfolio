import type { IconType } from 'react-icons'
import {
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiPython,
  SiVuedotjs,
  SiLaravel,
  SiReact,
  SiMysql,
  SiGit,
  SiPostman,
  SiWordpress,
  SiGooglecloud,
} from 'react-icons/si'
import { skills } from '@/data/content'
import '@/styles/sections/Skills.css'

const featured: { name: string; Icon: IconType }[] = [
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Vue.js', Icon: SiVuedotjs },
  { name: 'Laravel', Icon: SiLaravel },
  { name: 'React', Icon: SiReact },
  { name: 'PHP', Icon: SiPhp },
  { name: 'Python', Icon: SiPython },
  { name: 'MySQL', Icon: SiMysql },
  { name: 'Git', Icon: SiGit },
  { name: 'Postman', Icon: SiPostman },
  { name: 'Google Cloud', Icon: SiGooglecloud },
  { name: 'WordPress', Icon: SiWordpress },
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-heading skills__heading">Skills &amp; Tech Stack</h2>

        <ul className="skills__wall">
          {featured.map(({ name, Icon }) => (
            <li key={name} className="skills__badge" title={name}>
              <Icon aria-hidden="true" />
              <span className="skills__badge-label">{name}</span>
            </li>
          ))}
        </ul>

        <div className="skills__groups">
          {skills.map((group) => (
            <div key={group.category} className="skills__group">
              <h3 className="skills__group-title">{group.category}</h3>
              <ul className="skills__chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
