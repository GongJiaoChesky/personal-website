import { site } from '../content.ts'

export function About() {
  return (
    <section className="section" id="about">
      <div className="section__head reveal">
        <span className="section__index">01</span>
        <h2 className="section__title">关于我</h2>
      </div>

      <div className="about">
        <div className="about__text reveal">
          {site.about.map((paragraph) => (
            <p key={paragraph.slice(0, 12)}>{paragraph}</p>
          ))}
        </div>

        <aside className="about__card reveal">
          <div className="about__card-row">
            <span>现在在</span>
            <strong>做自己的产品</strong>
          </div>
          <div className="about__card-row">
            <span>偏好</span>
            <strong>简单、可用、快</strong>
          </div>
          <div className="about__card-row">
            <span>常在</span>
            <strong>深夜的编辑器里</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
