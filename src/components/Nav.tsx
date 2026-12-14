import { useEffect, useState } from 'react'
import { navItems, site } from '../content.ts'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'nav nav--scrolled' : 'nav'}>
      <div className="nav__inner">
        <a className="nav__logo" href="#top" onClick={() => setOpen(false)}>
          <span className="nav__dot" aria-hidden="true" />
          {site.name}
        </a>

        <nav className={open ? 'nav__links is-open' : 'nav__links'} aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav__cta" href={`mailto:${site.email}`}>
            联系我
          </a>
        </nav>

        <button
          className={open ? 'nav__toggle is-open' : 'nav__toggle'}
          type="button"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
