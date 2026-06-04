import { useState } from 'react'
import { FiMail, FiPhone } from 'react-icons/fi'
import { profile, siteCopy } from '@/data/content'
import '@/styles/sections/Contact.css'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  )

  async function submitForm(form: HTMLFormElement) {
    const data = new FormData(form)

    // No access key configured yet → fall back to a mailto draft.
    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${data.get('name')}`,
      )
      const body = encodeURIComponent(String(data.get('message')))
      window.location.href = `${profile.links.email}?subject=${subject}&body=${body}`
      return
    }

    // Honeypot: if the hidden field is filled, it's a bot — silently succeed.
    if (data.get('botcheck')) {
      setStatus('sent')
      return
    }

    try {
      setStatus('sending')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      const result = await res.json()
      setStatus(result.success ? 'sent' : 'error')
      if (result.success) form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div className="contact__intro">
          <h2 className="section-heading">{siteCopy.contactHeading}</h2>
          <p>{siteCopy.contactIntro}</p>
          <ul className="contact__details">
            <li>
              <FiMail aria-hidden="true" />
              <a href={profile.links.email}>{profile.email}</a>
            </li>
            <li>
              <FiPhone aria-hidden="true" />
              <span>{profile.phone}</span>
            </li>
          </ul>
        </div>

        <form
          className="contact__form"
          onSubmit={(e) => {
            e.preventDefault()
            void submitForm(e.currentTarget)
          }}
        >
          {/* Web3Forms control fields */}
          <input type="hidden" name="access_key" value={ACCESS_KEY} />
          <input
            type="hidden"
            name="subject"
            value="New message from your portfolio"
          />
          <input type="hidden" name="from_name" value={profile.name} />
          {/* Honeypot anti-spam field — hidden from real users */}
          <input
            type="checkbox"
            name="botcheck"
            className="contact__honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <label>
            Name
            <input type="text" name="name" required autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button
            type="submit"
            className="contact__submit"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && (
            <p className="contact__feedback contact__feedback--ok">
              Thanks! Your message has been sent.
            </p>
          )}
          {status === 'error' && (
            <p className="contact__feedback contact__feedback--err">
              Something went wrong. Please email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
