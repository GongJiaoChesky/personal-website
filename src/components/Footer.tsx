import { site } from '../content.ts'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>
          © {site.year} {site.name}
        </span>
        <span className="footer__meta">用 React + Vite 搭的 · 部署在云端</span>
      </div>
    </footer>
  )
}
