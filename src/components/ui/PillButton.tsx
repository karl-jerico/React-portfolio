import type { ReactNode } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import '@/styles/components/PillButton.css'

interface PillButtonProps {
  href: string
  children: ReactNode
  variant?: 'accent' | 'dark'
  external?: boolean
}

/** Pill-shaped CTA with a trailing circular arrow (reference "Hire Me!" style). */
export default function PillButton({
  href,
  children,
  variant = 'accent',
  external = false,
}: PillButtonProps) {
  return (
    <a
      href={href}
      className={`pill-button pill-button--${variant}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span className="pill-button__label">{children}</span>
      <span className="pill-button__icon" aria-hidden="true">
        <FiArrowRight />
      </span>
    </a>
  )
}
