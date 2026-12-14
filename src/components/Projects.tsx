import { site } from '../content.ts'

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section__head reveal">
        <span className="section__index">02</span>
        <h2 className="section__title">作品</h2>
        <p className="section__desc">最近一段时间认真做过的东西。</p>
      </div>

      <div className="projects">
        {site.projects.map((project) => (
          <a
            className="card reveal"
            key={project.title}
            href={project.href ?? '#'}
            target={project.href?.startsWith('http') ? '_blank' : undefined}
            rel={project.href?.startsWith('http') ? 'noreferrer' : undefined}
          >
            <div className="card__top">
              <h3 className="card__title">{project.title}</h3>
              <span className="card__year">{project.year}</span>
            </div>
            <p className="card__desc">{project.description}</p>
            <ul className="card__tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <span className="card__arrow" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
