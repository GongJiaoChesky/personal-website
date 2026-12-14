import { site } from '../content.ts'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow hero__glow--a" aria-hidden="true" />
      <div className="hero__glow hero__glow--b" aria-hidden="true" />

      <div className="hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__pulse" aria-hidden="true" />
          你好，我是
        </p>

        <h1 className="hero__title">
          <span className="gradient-text">{site.name}</span>
        </h1>

        <p className="hero__role">{site.role}</p>
        <p className="hero__tagline">{site.tagline}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            看看我做了什么
          </a>
          <a className="btn btn--ghost" href={`mailto:${site.email}`}>
            发封邮件
          </a>
        </div>

        <dl className="hero__stats">
          {site.stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a className="hero__scroll" href="#about" aria-label="向下滚动">
        <span />
      </a>
    </section>
  )
}
