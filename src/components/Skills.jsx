import Reveal from './Reveal'

const ROWS = [
  { label: 'Languages', vals: 'Java, Python, JavaScript, SQL' },
  { label: 'Frameworks', vals: 'React, Node.js, Express.js' },
  { label: 'Databases', vals: 'MongoDB, MySQL' },
  { label: 'Also use', vals: 'REST APIs, JWT, Socket.IO, n8n, Git' },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <span className="section-num">Toolbox</span>
          <h2 className="section-title">What I work with</h2>
        </div>
        <Reveal className="skill-rows">
          {ROWS.map((r) => (
            <div className="skill-row" key={r.label}>
              <span className="skill-row-label">{r.label}</span>
              <span className="skill-row-vals">{r.vals}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
