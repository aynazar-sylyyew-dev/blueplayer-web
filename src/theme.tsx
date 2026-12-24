import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { readStorage, writeStorage } from './storage'
import { ThemeContext } from './theme-context'

export type ThemeMode = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

function isThemeMode(value: string | null): value is ThemeMode {
    return value === 'system' || value === 'light' || value === 'dark'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>(() => {
        const saved = readStorage('bp:theme')
        return isThemeMode(saved) ? saved : 'system'
    })
    const [systemLight, setSystemLight] = useState(() => window.matchMedia('(prefers-color-scheme: light)').matches)

    useEffect(() => {
        const mq = window.matchMedia('(prefers-color-scheme: light)')
        const onChange = (e: MediaQueryListEvent) => setSystemLight(e.matches)
        mq.addEventListener('change', onChange)
        return () => mq.removeEventListener('change', onChange)
    }, [])

    const resolved: ResolvedTheme = mode === 'system' ? (systemLight ? 'light' : 'dark') : mode

    useEffect(() => {
        writeStorage('bp:theme', mode)
    }, [mode])

    useEffect(() => {
        document.documentElement.dataset.theme = resolved
    }, [resolved])

    const value = useMemo(() => ({ mode, setMode, resolved }), [mode, resolved])

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}