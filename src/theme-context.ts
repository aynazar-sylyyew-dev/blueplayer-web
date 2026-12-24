import { createContext, useContext } from 'react'
import type { ResolvedTheme, ThemeMode } from './theme'

export interface ThemeContextValue {
    mode: ThemeMode
    setMode: (m: ThemeMode) => void
    resolved: ResolvedTheme
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
    return ctx
}