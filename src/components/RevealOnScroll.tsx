import { useEffect } from 'react'

export default function RevealOnScroll({ selector = '.reveal' }: { selector?: string }) {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        if (!('IntersectionObserver' in window)) return

        const pending = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
            (el) => el.getBoundingClientRect().top > window.innerHeight,
        )
        if (!pending.length) return

        pending.forEach((el) => el.classList.add('pending'))

        const reveal = (el: HTMLElement) => {
            el.classList.remove('pending')
            io.unobserve(el)
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) reveal(e.target as HTMLElement)
                })
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
        )
        pending.forEach((el) => io.observe(el))

        let frame = 0
        const sweep = () => {
            frame = 0
            pending.forEach((el) => {
                if (!el.classList.contains('pending')) return
                const r = el.getBoundingClientRect()
                if (r.top < window.innerHeight && r.bottom > 0) reveal(el)
            })
        }
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(sweep)
        }
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)

        return () => {
            io.disconnect()
            window.removeEventListener('scroll', schedule)
            window.removeEventListener('resize', schedule)
            if (frame) cancelAnimationFrame(frame)
            pending.forEach((el) => el.classList.remove('pending'))
        }
    }, [selector])

    return null
}