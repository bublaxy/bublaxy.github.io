// Shared by the lobby and both editions of each game, before analytics starts.
;(() => {
  if (self !== top || new URLSearchParams(location.search).has('bubble')) return
  const key = 'bublaxy:language'
  const en = location.pathname.startsWith('/en/')
  const path = location.pathname.replace(/^\/en\//, '/').replace(/index\.html$/, '')
  const other = en ? path : '/en' + path
  const next = en ? 'zh' : 'en'
  function preference() {
    for (const store of ['localStorage', 'sessionStorage']) {
      try {
        const lang = window[store].getItem(key)
        if (lang === 'zh' || lang === 'en') return lang
      } catch {}
    }
  }
  function remember() {
    for (const store of ['localStorage', 'sessionStorage']) {
      try {
        window[store].setItem(key, next)
        return true
      } catch {}
    }
    return false
  }

  // Only explicit switches persist. English deep links work on a Chinese browser.
  const url = new URL(location.href)
  const once = url.searchParams.get('bublaxy_lang')
  if (once === 'zh' || once === 'en') {
    url.searchParams.delete('bublaxy_lang')
    history.replaceState(history.state, '', url)
  }
  const browser = navigator.languages?.[0] || navigator.language || 'zh'
  const desired = (once === 'zh' || once === 'en') ? once :
    preference() || (en || !/^zh(?:-|$)/i.test(browser) ? 'en' : 'zh')
  function redirect() {
    window.bublaxyRedirecting = true
    location.replace(other + location.search + location.hash)
  }
  if (desired === next) return redirect()

  document.addEventListener('click', event => {
    const control = event.target.closest('a[href],button')
    if (!control) return
    if (control.tagName === 'A' &&
        (control.origin !== location.origin || control.pathname !== other)) return
    // Pop also builds a separate switch each time the pause menu opens.
    if (control.tagName === 'BUTTON' && control.id !== 'lang' &&
        !(path === '/pop/' && control.closest('#menu') &&
          control.textContent.trim() === (en ? '中文' : 'English'))) return
    // Keep each game's own save-before-switch handler when storage is available.
    if (remember()) return
    event.preventDefault()
    event.stopImmediatePropagation()
    const target = new URL(other, location.origin)
    target.searchParams.set('bublaxy_lang', next)
    location.assign(target)
  }, true)
  addEventListener('pageshow', event => {
    if (event.persisted && preference() === next) redirect()
  })
})()
