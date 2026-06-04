import { useEffect, useRef, useState, type ReactNode } from 'react'
import '@/styles/components/Reveal.css'

interface RevealProps {
  children: ReactNode
}

/** Fades + lifts children into view once when scrolled near the viewport. */
export default function Reveal({ children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal${visible ? ' reveal--visible' : ''}`}>
      {children}
    </div>
  )
}
