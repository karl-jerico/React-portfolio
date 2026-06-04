/**
 * Single source of truth for portfolio content (from resume).
 * Edit here to update what renders across all sections.
 */

import heroImg from '@/assets/hero.webp'
import realestateImg from '@/assets/realestate.webp'
import hrisImg from '@/assets/hris.webp'
import cmsImg from '@/assets/cms.webp'
import landingImg from '@/assets/landing-pages.webp'
import weatherImg from '@/assets/weather-app.webp'
import microblogImg from '@/assets/microblog.webp'

export const profile = {
  name: 'Karl Jerico De La Peña',
  role: 'Software Engineer',
  tagline: 'Vue.js & Laravel',
  greeting: 'Hi, I’m Karl Jerico 👋',
  headline: 'I build reliable, modern web applications.',
  intro:
    'I’m a software engineer who turns complex, legacy systems into clean, maintainable Vue.js and Laravel applications. I care about reliability, thoughtful architecture, and helping the people I work with do their best work.',
  email: 'jerico.jeks@gmail.com',
  phone: '+63 928 601 7928',
  photo: heroImg,
  heroTags: ['Vue.js', 'Laravel', 'Full-Stack'],
  links: {
    github: import.meta.env.VITE_GITHUB_URL || '#',
    linkedin: import.meta.env.VITE_LINKEDIN_URL || '#',
    email: 'mailto:jerico.jeks@gmail.com',
  },
}

export const about = {
  heading: 'I build software that’s simple, reliable, and made to last.',
  paragraphs: [
    'I’m a Computer Engineering graduate and software engineer who enjoys turning complex, legacy systems into clean, maintainable web applications. Most of my work lives in the Vue.js and Laravel ecosystem, where I focus on decoupled, modern architectures.',
    'Day to day, I work across system modernization, REST API design, third-party integrations, and automation — always backed by thorough end-to-end, unit, and feature testing so the things I ship stay dependable.',
    'I also genuinely enjoy the team side of engineering: onboarding new developers, sharing what I’ve learned, and helping the people around me grow.',
  ],
  education: {
    degree: 'BS in Computer Engineering',
    school: 'Batangas State University — The National Engineering University',
    period: '2019 – 2023',
  },
}

/** Short marketing copy used across sections. */
export const siteCopy = {
  ctaText: 'Let’s build something great together.',
  ctaButton: 'Get in touch',
  contactHeading: 'Let’s connect',
  contactIntro:
    'Whether you’re hiring, have a project in mind, or simply want to say hello, I’d be glad to hear from you — and I’ll do my best to reply promptly.',
  footerTagline: ['Be Reliable,', 'Be Resourceful'],
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Software Engineer',
    company: 'HIPE Japan Inc.',
    location: 'Quezon City, Philippines',
    period: 'Mar 2024 – Present',
    points: [
      'Part of the team that migrated a legacy real estate management UI from Laravel Blade to a decoupled Vue.js + Laravel stack, improving both performance and maintainability.',
      'Designed and maintained RESTful APIs that bridge legacy components with modern architecture.',
      'Built automated data-collection workflows and notification systems with Google Apps Script and Chatwork.',
      'Integrated third-party services — SendGrid for email and MediaSMS for messaging — to extend what the product could do.',
      'Established end-to-end, unit, and feature testing to keep the system reliable as it evolved.',
      'Onboarded and mentored new engineers as the team grew.',
    ],
  },
  {
    role: 'Associate Software Engineer',
    company: 'HIPE Japan Inc.',
    location: 'Quezon City, Philippines',
    period: 'Sep 2023 – Mar 2024',
    points: [
      'Co-developed a custom Human Resource Information System (HRIS) with a Laravel backend and a Vue.js frontend.',
      'Built a scalable Content Management System (CMS) that streamlined updates to the corporate website.',
      'Designed and shipped two responsive client landing pages, each tailored to the client’s branding.',
    ],
  },
  {
    role: 'Intern — Computer Engineering Department',
    company: 'Batangas State University',
    location: 'Batangas City, Philippines',
    period: 'Feb 2023 – Apr 2023',
    points: [],
  },
]

export interface Project {
  title: string
  /** Short summary shown on the card. */
  description: string
  /** Longer overview shown in the modal. */
  overview: string
  /** Key points shown in the modal. */
  highlights: string[]
  tags: string[]
  image: string
}

export const projects: Project[] = [
  {
    title: 'Real Estate Management UI',
    description:
      'Modernized a legacy management UI from Laravel Blade to a decoupled Vue.js + Laravel stack.',
    overview:
      'I’m part of the team modernizing a legacy real estate management platform, migrating the interface from server-rendered Laravel Blade templates to a decoupled Vue.js single-page application backed by a Laravel REST API. The result is a faster, more responsive UI and a clean separation of concerns that makes the codebase far easier to maintain and extend.',
    highlights: [
      'Helped migrate the UI from Laravel Blade to a Vue.js SPA',
      'Designed REST APIs bridging legacy components and modern architecture',
      'Improved page performance and overall maintainability',
      'Integrated SendGrid (email) and MediaSMS (messaging) for notifications',
    ],
    tags: ['Vue.js', 'Laravel', 'REST API'],
    image: realestateImg,
  },
  {
    title: 'HRIS',
    description:
      'Custom Human Resource Information System with a Laravel backend and Vue.js frontend.',
    overview:
      'Co-developed a custom Human Resource Information System from the ground up, pairing a Laravel backend that exposes secure APIs with a Vue.js frontend. The system centralizes employee records and HR workflows into a single internal tool.',
    highlights: [
      'Laravel backend with a Vue.js frontend',
      'Centralized employee records and HR workflows',
      'MySQL data layer',
      'Backed by E2E, unit, and feature testing for reliability',
    ],
    tags: ['Laravel', 'Vue.js', 'MySQL'],
    image: hrisImg,
  },
  {
    title: 'Corporate CMS',
    description:
      'Scalable content management system to streamline corporate website updates.',
    overview:
      'Built a scalable content management system that lets non-technical staff update the corporate website without developer involvement. Designed for reusability and straightforward content modeling.',
    highlights: [
      'Self-service content editing for non-technical users',
      'Scalable, reusable architecture',
      'Streamlined corporate website updates',
    ],
    tags: ['Laravel', 'CMS'],
    image: cmsImg,
  },
  {
    title: 'Client Landing Pages',
    description:
      'Two responsive, branded landing pages tailored to client requirements.',
    overview:
      'Designed and deployed two responsive marketing landing pages, each tailored to a client’s branding and technical requirements, with clean, conversion-oriented layouts that render well across devices.',
    highlights: [
      'Two branded pages built to client specifications',
      'Fully responsive across devices',
      'Conversion-oriented layouts',
    ],
    tags: ['HTML', 'CSS', 'Responsive'],
    image: landingImg,
  },
  {
    title: 'Weather App',
    description:
      'A self-initiated app that surfaces live weather from a third-party API in a clean interface.',
    overview:
      'A self-initiated project where I integrated a third-party weather API to display current conditions and forecasts through a clean, responsive interface — a focused exercise in building data-driven UIs.',
    highlights: [
      'Integrated a third-party weather API',
      'Clean, responsive interface',
      'Self-initiated to explore data-driven UIs',
    ],
    tags: ['JavaScript', 'API'],
    image: weatherImg,
  },
  {
    title: 'Microblogging Platform',
    description:
      'A self-initiated full-stack app covering authentication, posts, and feeds.',
    overview:
      'A self-initiated full-stack project that explores the core patterns behind social apps — user authentication, CRUD posts, and feed rendering — built end to end with Vue.js and Laravel.',
    highlights: [
      'User authentication and full CRUD on posts',
      'Dynamic feed rendering',
      'Built end to end with Vue.js and Laravel',
    ],
    tags: ['Vue.js', 'Laravel'],
    image: microblogImg,
  },
]

export interface SkillGroup {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      'JavaScript',
      'TypeScript',
      'PHP',
      'Python',
      'Java',
      'C++',
      'HTML',
      'CSS',
    ],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['Laravel', 'Vue.js', 'ReactJS'],
  },
  {
    category: 'Tools & Databases',
    items: ['MySQL', 'Git', 'Jira', 'Postman', 'Google Cloud', 'WordPress'],
  },
  {
    category: 'Testing & Automation',
    items: ['Playwright', 'Locust', 'E2E Testing', 'Unit Testing', 'Apps Script'],
  },
]
