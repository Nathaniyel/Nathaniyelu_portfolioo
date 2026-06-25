import { useState } from 'react'
import Reveal from './Reveal'

const EMAIL = 'nathaniyeluinjamuri@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="contact-block">
          <h2>Always open to a good conversation about a good team.</h2>
          <p>
            If you're hiring for an entry-level Software Engineer role, or just want to
            talk shop, I'd like to hear from you.
          </p>
          <div className="contact-links">
            <a className="btn btn-primary" href={`mailto:${EMAIL}`} onClick={handleCopy}>
              {EMAIL}
            </a>
            <a
              className="btn btn-secondary"
              href="https://www.linkedin.com/in/nathaneyelu-injamuri-613719259/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="btn btn-secondary"
              href="https://github.com/Nathaniyel"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
          <div className="copy-hint">{copied ? 'Copied to clipboard ✓' : ''}</div>
        </Reveal>
      </div>
    </section>
  )
}
