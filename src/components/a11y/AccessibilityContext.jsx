import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'prefs-acessibilidade'
const defaultPreferences = {
  fontScale: 1,
  highContrast: false,
  extraSpacing: false,
  reduceMotion: false,
}

const AccessibilityContext = createContext(null)

function clampFontScale(value) {
  return Number(Math.min(1.6, Math.max(0.8, Number(value.toFixed(1)))).toFixed(1))
}

function loadPreferences() {
  if (typeof window === 'undefined') {
    return defaultPreferences
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultPreferences

    const parsed = JSON.parse(stored)
    return {
      fontScale: clampFontScale(parsed.fontScale ?? 1),
      highContrast: Boolean(parsed.highContrast),
      extraSpacing: Boolean(parsed.extraSpacing),
      reduceMotion: Boolean(parsed.reduceMotion),
    }
  } catch {
    return defaultPreferences
  }
}

function applyRootAttributes(state) {
  const root = document.documentElement
  root.dataset.fontScale = String(state.fontScale)
  root.dataset.highContrast = String(state.highContrast)
  root.dataset.extraSpacing = String(state.extraSpacing)
  root.dataset.reduceMotion = String(state.reduceMotion)
  root.style.setProperty('--font-scale', String(state.fontScale))
  root.style.fontSize = `${state.fontScale * 100}%`
}

export function AccessibilityProvider({ children }) {
  const [preferences, setPreferences] = useState(loadPreferences)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      // ignore storage errors
    }
    applyRootAttributes(preferences)
  }, [preferences])

  useEffect(() => {
    applyRootAttributes(preferences)
  }, [])

  const value = useMemo(
    () => ({
      ...preferences,
      increaseFontScale: () =>
        setPreferences((current) => ({
          ...current,
          fontScale: clampFontScale(current.fontScale + 0.1),
        })),
      decreaseFontScale: () =>
        setPreferences((current) => ({
          ...current,
          fontScale: clampFontScale(current.fontScale - 0.1),
        })),
      toggleHighContrast: () =>
        setPreferences((current) => ({
          ...current,
          highContrast: !current.highContrast,
        })),
      toggleExtraSpacing: () =>
        setPreferences((current) => ({
          ...current,
          extraSpacing: !current.extraSpacing,
        })),
      toggleReduceMotion: () =>
        setPreferences((current) => ({
          ...current,
          reduceMotion: !current.reduceMotion,
        })),
      resetPreferences: () => setPreferences(defaultPreferences),
    }),
    [preferences],
  )

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider')
  }
  return context
}
