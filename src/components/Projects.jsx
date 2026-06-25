import { useMemo, useState } from 'react'
import Reveal from './Reveal'

const PROJECTS = [
  {
    title: 'Real-Time Chat Application',
    desc: 'A messaging app with live two-way communication, persistent chat history, and secure private/group channels.',
    tags: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
  },
  {
    title: 'Movie Ticket Booking System',
    desc: 'Seat booking with conflict prevention for simultaneous requests, plus separate admin and user roles.',
    tags: ['React', 'Express.js', 'MongoDB'],
  },
  {
    title: 'Banking Transaction System',
    desc: 'Deposit, withdrawal, and transfer logic with rollback handling, so a failed step never leaves data inconsistent.',
    tags: ['Python', 'MySQL'],
  },
  {
    title: 'Mini CRM — Opportunity Tracker',
    desc: 'A CRM where each user only sees and edits their own records, deployed live end to end.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
]

const ALL_TAGS = ['All', ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))]

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = useMemo(() => {
    if (active === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.tags.includes(active))
  }, [active])

  return (
    <section id="work">
      <div className="wrap">
        <div className="section-head">
          <span className="section-num">Work</span>
          <h2 className="section-title">Things I've built</h2>
        </div>

        <div className="filter-row" style={{ marginBottom: 12 }}>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActive(tag)}
              style={{
                fontFamily: 'inherit',
                fontSize: 13,
                color: active === tag ? '#f7f5f0' : '#8a8470',
                background: active === tag ? '#16140f' : 'transparent',
                border: '1px solid',
                borderColor: active === tag ? '#16140f' : '#ddd8c9',
                borderRadius: 20,
                padding: '6px 14px',
                marginRight: 8,
                marginBottom: 8,
                cursor: 'pointer',
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="proj-list">
          {filtered.map((p) => (
            <Reveal as="div" className="proj-item" key={p.title}>
              <div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              <div className="proj-tags">
                {p.tags.map((t) => (
                  <span className="proj-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
