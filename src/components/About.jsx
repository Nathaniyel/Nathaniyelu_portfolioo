import Reveal from './Reveal'

const STATS = [
  { num: '7.79', label: 'CGPA / 10' },
  { num: '400+', label: 'LeetCode solved' },
  { num: '3', label: 'Hackathon podiums' },
  { num: '4', label: 'Months of internship' },
]

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head">
          <span className="section-num">About</span>
          <h2 className="section-title">A bit of background</h2>
        </div>
        <Reveal className="about-text">
          <p>
            I graduated in <strong>2025 with a B.Tech in Computer Science</strong> from
            Kallam Haranadhareddy Institute of Technology. Since then I've been
            building full projects on my own — a chat app, a booking system, a banking
            engine — to get comfortable with the kind of problems that don't show up in
            a syllabus.
          </p>
          <p>
            Before that, I spent four months as a <strong>Software Development Intern
            at SmartInternz</strong>, building REST API modules, working with
            databases, and shipping inside Agile sprints — planning, reviews, testing,
            deployment, the whole cycle.
          </p>
          <p>
            I'm currently looking for my <strong>first full-time Software Engineer
            role</strong>, somewhere I can keep learning from people more experienced
            than me while doing real, useful work.
          </p>
        </Reveal>
        <Reveal className="stat-strip">
          {STATS.map((s) => (
            <div className="stat-cell" key={s.label}>
              <span className="num">{s.num}</span>
              <span className="label">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
