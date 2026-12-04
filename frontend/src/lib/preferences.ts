export type Theme = 'light' | 'dark'
export const storageKeys = { locale: 'portfolio.locale', theme: 'portfolio.theme' } as const
export const systemThemeQuery = '(prefers-color-scheme: dark)'

export function readPreference(key: keyof typeof storageKeys) {
  try {
    return window.localStorage.getItem(storageKeys[key])
  } catch {
    return null
  }
}

export function savePreference(key: keyof typeof storageKeys, value: string) {
  try {
    window.localStorage.setItem(storageKeys[key], value)
    return true
  } catch {
    return false
  }
}

export function parseTheme(value: string | null): Theme | undefined {
  return value === 'light' || value === 'dark' ? value : undefined
}

export function systemTheme(): Theme {
  return window.matchMedia?.(systemThemeQuery).matches ? 'dark' : 'light'
}
