'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { Lang } from '@/lib/i18n'

const STORAGE_KEY = 'lang'

const LanguageContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
}>({ lang: 'es', setLang: () => {} })

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es')

  // Restore the saved choice, or follow the browser the first time (client only,
  // after hydration, so server and client render the same initial markup)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem(STORAGE_KEY)
      } catch {}
      if (saved === 'es' || saved === 'en') setLangState(saved)
      else if (!navigator.language.toLowerCase().startsWith('es')) setLangState('en')
    })
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {}
  }, [])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}

export function useLang() {
  return useContext(LanguageContext)
}
