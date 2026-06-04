import '@/styles/sections/Marquee.css'

const WORDS = ['Develop', 'Architect', 'Automate', 'Test']

export default function Marquee() {
  // Duplicated track so the loop is seamless.
  const track = [...WORDS, ...WORDS, ...WORDS, ...WORDS]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {track.map((word, i) => (
          <span key={i} className="marquee__item">
            {word}
            <span className="marquee__star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
