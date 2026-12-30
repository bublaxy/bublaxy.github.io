(() => {
  if (self !== top || new URLSearchParams(location.search).has('bubble')) return
  const [, language, game] = location.pathname.match(/^\/(en\/)?([^/]+)\//) || []
  if (!game || document.querySelector('.game-links')) return
  const en = !!language
  const links = document.createElement('div')
  links.className = 'game-links'
  links.setAttribute('role','navigation')
  links.setAttribute('aria-label',en ? 'Site links' : '站点导航')
  for (const [slug,label] of [
    [game,en?'中文':'English'],
    ['guide',en?'Guide & About':'玩法与关于'],
    ['privacy',en?'Privacy':'隐私'],
    ['terms',en?'Terms':'条款']
  ]) {
    const a = document.createElement('a')
    const switchLanguage = slug === game
    a.href = ((switchLanguage ? !en : en) ? '/en/' : '/') + slug + '/'
    if (switchLanguage) a.lang = a.hreflang = en ? 'zh-CN' : 'en'
    a.textContent = label
    links.append(a)
  }
  document.body.dataset.linksGame = game
  const parent = game === 'pop' ? document.querySelector('main section') : document.body
  const slot = parent || document.body
  const menu = game === 'pop' && document.querySelector('#menu')
  function placeLinks() {
    const target = menu && menu.open ? menu : slot
    if (links.parentElement !== target) target.append(links)
  }
  // The merge game rebuilds the pause dialog when switching its panels.
  if (menu) new MutationObserver(placeLinks).observe(menu, {
    childList:true, attributes:true, attributeFilter:['open']
  })
  placeLinks()
})()
