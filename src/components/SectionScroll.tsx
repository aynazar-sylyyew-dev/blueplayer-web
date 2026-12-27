import { useEffect } from 'react'

const DURATION = 1100
const SECTION_SELECTOR = '.hero, .showcase'
const GESTURE_GAP = 200
const TOLERANCE = 4
const EDGE = 2

function easeInOutCubic(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

type Block = { top: number; bottom: number }

export function SectionScroll() {
    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        let frame = 0
        let busy = false
        let targetY = window.scrollY
        let lastWritten = window.scrollY
        let lastDir = 0
        let gestureLock = false
        let gestureTimer = 0

        const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

        const blocks = (): Block[] => {
            const max = maxY()
            const list: Block[] = Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR)).map((el, i) => {
                const r = el.getBoundingClientRect()
                return {
                    top: i === 0 ? 0 : Math.min(r.top + window.scrollY, max),
                    bottom: r.bottom + window.scrollY,
                }
            })
            const footer = document.querySelector<HTMLElement>('footer.footer')
            if (footer) {
                const r = footer.getBoundingClientRect()
                list.push({ top: Math.min(r.top + window.scrollY, max), bottom: document.documentElement.scrollHeight })
            }
            return list
        }

        const stepFrom = (from: number, down: boolean): number | undefined => {
            const list = blocks()
            let idx = 0
            list.forEach((b, i) => {
                if (b.top <= from + EDGE) idx = i
            })
            const block = list[idx]
            const tall = block.bottom - block.top > window.innerHeight + EDGE
            if (down) {
                if (tall && block.bottom - window.innerHeight > from + EDGE) return undefined
            } else {
                if (tall && from > block.top + EDGE) return undefined
            }
            const points = Array.from(new Set([...list.map((b) => b.top), maxY()])).sort((a, b) => a - b)
            return down ? points.find((p) => p > from + EDGE) : [...points].reverse().find((p) => p < from - EDGE)
        }

        const scrollsInside = (el: Element | null, dir: number): boolean => {
            for (let node: Element | null = el; node && node !== document.documentElement; node = node.parentElement) {
                const style = getComputedStyle(node)
                if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1) {
                    const atEdge = dir > 0
                        ? node.scrollTop + node.clientHeight >= node.scrollHeight - 1
                        : node.scrollTop <= 0
                    if (!atEdge) return true
                }
            }
            return false
        }

        const stop = () => {
            if (frame) cancelAnimationFrame(frame)
            frame = 0
            busy = false
        }

        const tween = (to: number) => {
            stop()
            const from = window.scrollY
            const start = performance.now()
            targetY = to
            busy = true
            lastWritten = from
            const step = (now: number) => {
                const t = Math.min(1, (now - start) / DURATION)
                const y = from + (to - from) * easeInOutCubic(t)
                lastWritten = y
                window.scrollTo({ top: y, behavior: 'instant' })
                if (t < 1 && busy) {
                    frame = requestAnimationFrame(step)
                } else {
                    frame = 0
                    busy = false
                }
            }
            frame = requestAnimationFrame(step)
        }

        const armGestureTimer = () => {
            window.clearTimeout(gestureTimer)
            gestureTimer = window.setTimeout(() => {
                gestureLock = false
            }, GESTURE_GAP)
        }

        const onWheel = (e: WheelEvent) => {
            if (e.ctrlKey) return
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
            const dir = Math.sign(e.deltaY)
            if (!dir) return
            if (scrollsInside(e.target as Element, dir)) return
            if (busy) {
                if (dir === lastDir) {
                    e.preventDefault()
                    return
                }
                stop()
            } else if (gestureLock && dir === lastDir) {
                e.preventDefault()
                armGestureTimer()
                return
            }
            const next = stepFrom(window.scrollY, dir > 0)
            if (next === undefined) return
            e.preventDefault()
            lastDir = dir
            gestureLock = true
            armGestureTimer()
            tween(next)
        }

        const onKey = (e: KeyboardEvent) => {
            if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey) return
            const el = e.target as HTMLElement
            if (el.closest('input, textarea, select, [contenteditable]')) return
            if (e.key === ' ' && el.closest('button, [role="button"]')) return
            if (document.querySelector('.lang-menu, .libs-menu')) return
            const down = e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey)
            const up = e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey)
            if (!down && !up) {
                if (busy) stop()
                return
            }
            const next = stepFrom(busy ? targetY : window.scrollY, down)
            if (next === undefined) return
            e.preventDefault()
            lastDir = down ? 1 : -1
            tween(next)
        }

        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
            const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']")
            if (!a) return
            const url = new URL(a.href)
            if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return
            const el = document.getElementById(decodeURIComponent(url.hash.slice(1)))
            if (!el) return
            e.preventDefault()
            history.pushState(null, '', url.hash)
            const top = el.id === 'top' ? 0 : Math.min(el.getBoundingClientRect().top + window.scrollY, maxY())
            tween(top)
        }

        const onScroll = () => {
            if (busy && Math.abs(window.scrollY - lastWritten) > TOLERANCE) stop()
        }

        const onPointerDown = () => {
            if (busy) stop()
        }

        window.addEventListener('wheel', onWheel, { passive: false })
        window.addEventListener('keydown', onKey)
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('pointerdown', onPointerDown, { passive: true })
        window.addEventListener('blur', stop)
        document.addEventListener('visibilitychange', stop)
        document.addEventListener('click', onClick)

        return () => {
            stop()
            window.clearTimeout(gestureTimer)
            window.removeEventListener('wheel', onWheel)
            window.removeEventListener('keydown', onKey)
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('pointerdown', onPointerDown)
            window.removeEventListener('blur', stop)
            document.removeEventListener('visibilitychange', stop)
            document.removeEventListener('click', onClick)
        }
    }, [])

    return null
}