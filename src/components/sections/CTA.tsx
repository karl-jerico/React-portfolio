import PillButton from '@/components/ui/PillButton'
import { siteCopy } from '@/data/content'
import '@/styles/sections/CTA.css'

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-band">
          <h2 className="cta-band__text">{siteCopy.ctaText}</h2>
          <PillButton href="#contact" variant="dark">
            {siteCopy.ctaButton}
          </PillButton>
        </div>
      </div>
    </section>
  )
}
