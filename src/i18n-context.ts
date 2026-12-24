import { createContext, useContext } from 'react'
import type { Dict } from './i18n'
import type { LangCode } from './languages'

export interface I18nContextValue {
    t: Dict
    lang: LangCode
    setLang: (l: LangCode) => void
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useLang() {
    const ctx = useContext(I18nContext)
    if (!ctx) throw new Error('useLang must be used within I18nProvider')
    return ctx
}