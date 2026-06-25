import Reveal from './Reveal'

const ITEMS = [
  {
    num: '01',
    title: 'I build things end to end',
    desc: 'From a database schema to a working interface — I\'m comfortable owning a feature from idea to deployment, not just one layer of it.',
  },
  {
    num: '02',
    title: 'I care about the fundamentals',
    desc: 'Data structures, OOP, databases, networks. The stuff that doesn\'t go out of fashion, and the reason I can pick up new tools quickly.',
  },
  {
    num: '03',
    title: 'I automate what shouldn\'t be manual',
    desc: 'If a task is repetitive, I\'d rather spend a day building a workflow that removes it than do it by hand every week.',
  },
]

export default function WhatIDo() {
  return (
    <section id="approach">
      <div className="wrap">
        <Reveal className="do-grid">
          {ITEMS.map((item) => (
            <div className="do-item" key={item.num}>
              <div className="do-num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
