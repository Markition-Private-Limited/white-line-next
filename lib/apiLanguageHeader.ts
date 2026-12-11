// Patches window.fetch so every request to our own /api/* routes carries an
// Accept-Language header matching the site's currently selected language,
// instead of relying on the browser's default locale.
// Installed at module-evaluation time (not inside a useEffect): child components'
// effects (e.g. FleetContext's on-mount fetch) can run before a parent provider's
// own effect, so patching lazily from an effect risks missing those early requests.
// The language itself is read straight from localStorage rather than
// document.documentElement.lang: LanguageContext only syncs that attribute from
// its own effect, which for the same reason can still run after the first fetch.
function currentLang(): string {
  try {
    const saved = localStorage.getItem('wl_lang')
    if (saved) return saved
  } catch {}
  return document.documentElement.lang || 'en'
}

type PatchableFetch = typeof window.fetch & { __wlLanguagePatched?: boolean }

if (typeof window !== 'undefined' && !(window.fetch as PatchableFetch).__wlLanguagePatched) {
  const originalFetch = window.fetch.bind(window)

  const patchedFetch: PatchableFetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' || input instanceof URL ? input.toString() : input.url
    const isApiRequest = url.startsWith('/api/') || url.startsWith(`${window.location.origin}/api/`)

    if (isApiRequest) {
      const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined))
      if (!headers.has('Accept-Language')) {
        headers.set('Accept-Language', currentLang())
      }
      init = { ...init, headers }
    }

    return originalFetch(input, init)
  }
  patchedFetch.__wlLanguagePatched = true
  window.fetch = patchedFetch
}
