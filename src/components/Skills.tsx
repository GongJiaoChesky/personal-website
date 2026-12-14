import { site } from '../content.ts'

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section__head reveal">
        <span className="section__index">03</span>
        <h2 className="section__title">技能</h2>
        <p className="section__desc">用得上、能交付的那部分。</p>
      </div>

      <div className="skills">
        {site.skills.map((group) => (
          <div className="skills__group reveal" key={group.group}>
            <h3 className="skills__name">{group.group}</h3>
            <ul className="skills__list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
