"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import en from "@/messages/en.json"
import ka from "@/messages/ka.json"

type Lang = "en" | "ka"
type Messages = typeof en

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Messages
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en")
  const t = lang === "en" ? en : ka

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider")
  return ctx
}
