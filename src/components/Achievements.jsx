import Reveal from './Reveal'

const ACH = [
  { mark: '1st', text: 'Codetantra Hackathon', sub: 'Full-stack solution built and shipped within 24 hours.' },
  { mark: '1st', text: 'Codesprint Challenge', sub: 'Competitive programming contest, solved under time pressure.' },
  { mark: '2nd', text: 'CodeCipher Competition', sub: 'Multi-round algorithmic problem-solving challenge.' },
  { mark: '400+', text: 'LeetCode problems', sub: 'Arrays, dynamic programming, graphs, trees, binary search.' },
]

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="wrap">
        <div className="section-head">
          <span className="section-num">Achievements</span>
          <h2 className="section-title">A few things I'm proud of</h2>
        </div>
        <Reveal className="ach-list">
          {ACH.map((a) => (
            <div className="ach-item" key={a.text}>
              <span className="ach-mark">{a.mark}</span>
              <div className="ach-body">
                <strong>{a.text}</strong>
                <span>{a.sub}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
