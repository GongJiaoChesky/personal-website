import { site } from '../content.ts'

export function Contact() {
  return (
    <section className="section section--contact" id="contact">
      <div className="contact reveal">
        <p className="contact__eyebrow">04 — 联系</p>
        <h2 className="contact__title">
          有想法，或者只是想聊聊？
          <br />
          <span className="gradient-text">发个消息给我。</span>
        </h2>

        <a className="contact__mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>

        <ul className="contact__socials">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
