import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import nl from './nl.json'
import zh from './zh.json'

export type Lang = 'en' | 'nl' | 'zh'

/** The Windows language decides unless the user picked one in Settings. */
export function systemLanguage(): Lang {
  const l = navigator.language.toLowerCase()
  if (l.startsWith('zh')) return 'zh'
  return l.startsWith('nl') ? 'nl' : 'en'
}

export function resolveLanguage(saved: string | null | undefined): Lang {
  return saved === 'nl' || saved === 'en' || saved === 'zh' ? saved : systemLanguage()
}

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, nl: { translation: nl }, zh: { translation: zh } },
  lng: systemLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
})

export function setLanguage(lang: Lang) {
  void i18n.changeLanguage(lang)
  document.documentElement.lang = lang
}

export default i18n