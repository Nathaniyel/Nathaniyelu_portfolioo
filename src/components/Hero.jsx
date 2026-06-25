const JOURNEY = [
  { year: '2021', label: 'Started B.Tech CSE' },
  { year: '2024', label: 'Software Dev Intern' },
  { year: '2025', label: 'Graduated · CGPA 7.79' },
  { year: 'Now', label: 'Looking for my first SDE role' },
]

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-eyebrow">Software Engineer · Hyderabad, India</div>
        <h1 className="hero-name">Nathaniyelu Injamuri</h1>
        <p className="hero-role">writes code that solves real problems.</p>
        <p className="hero-sub">
          A 2025 Computer Science graduate who likes the unglamorous part of
          engineering — figuring out why something breaks, and building it so it
          doesn't break again.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            See my work
          </a>
          <a className="btn btn-secondary" href="mailto:nathaniyeluinjamuri@gmail.com">
            Email me
          </a>
        </div>

        <div className="journey">
          <div className="journey-track">
            {JOURNEY.map((j) => (
              <div className="jpoint" key={j.year}>
                <strong>{j.year}</strong>
                {j.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
