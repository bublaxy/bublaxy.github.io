(() => {
  if (self !== top || new URLSearchParams(location.search).has('bubble')) return
  const en = document.documentElement.lang.startsWith('en')
  const links = document.createElement('div')
  links.className = 'luna-links'
  links.setAttribute('role','navigation')
  links.setAttribute('aria-label',en ? 'Site links' : '站点导航')
  for (const [slug, label] of [
    ['luna', en ? '中文' : 'English'],
    ['guide', en ? 'Guide & About' : '玩法与关于'],
    ['privacy', en ? 'Privacy' : '隐私'],
    ['terms', en ? 'Terms' : '条款']
  ]) {
    const link = document.createElement('a')
    const other = slug === 'luna'
    link.href = ((other ? !en : en) ? '/en/' : '/') + slug + '/'
    if (other) link.lang = link.hreflang = en ? 'zh-CN' : 'en'
    link.textContent = label
    links.append(link)
  }
  document.body.append(links)
})()
