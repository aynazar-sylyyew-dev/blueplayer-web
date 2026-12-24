import { useEffect, useId, useRef, useState } from 'react'
import { LANGS } from '../languages'
import { useLang } from '../i18n-context'

export default function LanguageSwitcher({ dropUp = false }: { dropUp?: boolean }) {
    const { lang, setLang } = useLang()
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    const menuId = useId()

    useEffect(() => {
        if (!open) return
        const onPointer = (e: PointerEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false)
        }
        document.addEventListener('pointerdown', onPointer)
        document.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('pointerdown', onPointer)
            document.removeEventListener('keydown', onKey)
        }
    }, [open])

    const current = LANGS.find((l) => l.code === lang) ?? LANGS[0]

    return (
        <div className={'lang-switch' + (dropUp ? ' up' : '')} ref={ref}>
            <button
                type="button"
                className="lang-toggle"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={menuId}
            >
                <svg className="globe" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path
                        d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9s1.3-6.4 3.8-9z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                    />
                </svg>
                <span>{current.code.toUpperCase()}</span>
            </button>
            {open && (
                <ul className="lang-menu" id={menuId}>
                    {LANGS.map((l) => (
                        <li key={l.code}>
                            <button
                                type="button"
                                className={'lang-option' + (l.code === lang ? ' active' : '')}
                                aria-current={l.code === lang ? 'true' : undefined}
                                onClick={() => {
                                    setLang(l.code)
                                    setOpen(false)
                                }}
                            >
                                {l.label}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}