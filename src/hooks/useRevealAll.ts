import { useEffect } from 'react'

/**
 * 观察页面上所有 .reveal 元素，进入视口时加上 .is-visible 触发淡入。
 * 不依赖任何动画库，IntersectionObserver 原生就够。
 */
export function useRevealAll(): void {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (els.length === 0) return

    // 老浏览器或环境不支持时直接全部显示，别让内容被藏住。
    if (typeof IntersectionObserver === 'undefined') {
      for (const el of els) el.classList.add('is-visible')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
    )

    for (const el of els) io.observe(el)
    return () => io.disconnect()
  }, [])
}
