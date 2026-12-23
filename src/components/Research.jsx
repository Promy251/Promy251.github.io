import { papers } from '../data'

const MY_NAME = 'Tasnia Haque Promy'

// Shows the author list with my own name in bold
function Authors({ names }) {
  const [before, after] = names.split(MY_NAME)
  if (after === undefined) return <p className="paper-authors">{names}</p>
  return (
    <p className="paper-authors">
      {before}
      <strong>{MY_NAME}</strong>
      {after}
    </p>
  )
}

function Research() {
  return (
    <section className="section" id="research">
      <div className="container">
        <h2 className="section-title">Research</h2>

        <div className="paper-list">
          {papers.map((paper) => (
            <article key={paper.title} className="paper">
              <div className="paper-meta">
                <span className="venue">{paper.venue}</span>
                <span className="paper-role">{paper.role}</span>
                <span className="badge">{paper.status}</span>
              </div>

              <h3 className="paper-title">{paper.title}</h3>
              <Authors names={paper.authors} />

              <div className="tags paper-tags">
                {paper.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <details className="paper-more">
                <summary>What we found</summary>
                <p>{paper.summary}</p>
              </details>

              {paper.link && (
                <a className="paper-link" href={paper.link} target="_blank" rel="noreferrer">
                  Read on IEEE Xplore →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Research
