const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'achievements', label: 'Achievements' },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  return (
    <nav>
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => scrollTo('top')} aria-label="Back to top">
          Nathaniyelu
        </button>
        <div className="nav-links nav-mobile-hide">
          {LINKS.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
        <button className="nav-cta" onClick={() => scrollTo('contact')}>
          Get in touch
        </button>
      </div>
    </nav>
  )
}
