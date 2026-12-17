// One pageview per load. Language switches and in-page links are actions.
;(() => {
  const websiteId = document.currentScript.dataset.websiteId
  const host = 'seanj1ang.github.io'
  if (!websiteId || location.origin !== 'https://' + host || window.top !== window) return

  function disabled() {
    if (navigator.globalPrivacyControl || ['1', 'yes'].includes(navigator.doNotTrack)) return true
    try { return !!localStorage.getItem('umami.disabled') } catch { return true }
  }
  if (disabled()) return

  // Only keep predefined channel tags. Drop hashes, private query strings and referring paths.
  const page = new URL('/', location.origin)
  const query = new URLSearchParams(location.search)
  const channels = {
    utm_source: ['academic_cv', 'phd_application', 'job_cv', 'portfolio', 'wechat', 'conference',
      'google_scholar', 'github', 'linkedin', 'email', 'cv', 'site_check'],
    utm_medium: ['email', 'pdf', 'qr', 'social', 'referral', 'link', 'test'],
    utm_campaign: ['phd', 'research', 'design', 'jobs', '2026', '2027', '2028']
  }
  for (const [key, allowed] of Object.entries(channels)) {
    const value = query.get(key)
    if (allowed.includes(value)) page.searchParams.set(key, value)
  }
  let referrer = ''
  try {
    const from = new URL(document.referrer)
    if (/^https?:$/.test(from.protocol) && from.hostname !== host) referrer = from.origin + '/'
  } catch { /* Direct visit */ }

  const tracker = document.createElement('script')
  tracker.src = 'https://cloud.umami.is/script.js'
  tracker.referrerPolicy = 'no-referrer'
  Object.assign(tracker.dataset, {
    websiteId, domains: host, autoTrack: 'false', doNotTrack: 'true',
    excludeHash: 'true', excludeSearch: 'true'
  })

  // Keep the first actions in memory while the tracker downloads. Never block navigation.
  let pending = []
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'zh'
  function send(event) {
    if (disabled()) return
    if (pending) {
      if (pending.length < 20) pending.push(event)
      return
    }
    if (!window.umami?.track) return
    window.umami.track(props => ({...props, url: page.href, referrer, ...event}))
  }
  tracker.onload = () => {
    const queue = pending
    pending = null
    queue.forEach(send)
  }
  tracker.onerror = () => { pending = null }
  send({title: document.title})
  document.head.append(tracker)

  // Stable labels across both languages, including two Applied Sciences papers in 2024.
  const items = {
    p1: 'IJHCI · 触屏三维操作', p2: 'Appl. Sci. · 告警界面', p3: '欧洲赤松端铣',
    p5: 'Appl. Sci. · 移动增强现实', p6: 'Sensors · 仪表盘',
    p7: 'Appl. Sci. · 图形符号', p8: 'Forests · 胡桃木铣削',
    anchor: 'ANCHOR', meituan: '美团', nsfc: '国家自然科学基金',
    CN221578492U: '担架轮椅', CN221330576U: '智能办公桌'
  }
  for (const work of works) items[work.id] = work.name
  const sections = {publications: '论文', projects: '研究与实践项目', patents: '专利',
    design: '设计竞赛', education: '教育与荣誉', top: '首页'}
  function record(action, id, extra = {}) {
    const item = items[id] || sections[id] || ''
    const data = {action, lang: lang(), ...extra}
    if (item) Object.assign(data, {item, item_id: id})
    const detail = item || extra.target
    send({name: detail ? action + ' · ' + detail : action, data})
  }

  // Capture before a filter or language change replaces the clicked DOM node.
  let dialogItem
  function click(e) {
    const el = e.target.closest('a, button')
    if (!el || (e.type === 'auxclick' && (e.button !== 1 || !el.matches('a')))) return
    const id = el.closest('article')?.id || (el.closest('dialog') && dialogItem)
    const {key, index, pic, award, illustration} = el.dataset
    if (el.id === 'language') return record('切换语言', null, {target: lang() === 'en' ? 'zh' : 'en'})
    if (key === 'topic') return record('筛选论文', null, {target: topics[index][0]})
    if (key === 'view') return record('论文视图', null, {target: index === '1' ? '按方向分组' : '列表'})
    if (el.matches('.cite[aria-expanded="false"]')) return record('展开引用', id)
    if (pic || award || illustration) {
      dialogItem = id
      const action = pic ? '放大论文图' : award ? '查看作品' :
        id.startsWith('CN') ? '查看专利附图' : '放大项目配图'
      return record(action, id)
    }
    if (!el.matches('a') || el.id === 'privacy') return
    if (el.getAttribute('href').startsWith('#')) {
      return record(el.closest('#news') ? '近期动态跳转' : '站内跳转', el.hash.slice(1))
    }
    if (el.hostname === 'scholar.google.com') return record('打开 Google Scholar')
    if (el.hostname === 'creativecommons.org' || !items[id]) return
    if (id.startsWith('p')) return record('点击论文原文', id)
    if (id.startsWith('CN')) return record('点击专利原文', id)
    if (el.hostname === 'dna.paris') return record('点击 DNA Paris', id)
    if (el.hostname === 'design.museaward.com') return record('点击 MUSE', id)
    record('点击项目来源', id)
  }
  document.addEventListener('click', click, true)
  document.addEventListener('auxclick', click, true)

  // A visibility signal, not proof of reading. Count each item once per page load.
  const seen = new Set()
  let current, timer, frame
  function measure() {
    frame = null
    const main = document.querySelector('main')
    const bounds = main.getBoundingClientRect()
    const x = bounds.width ? bounds.left + bounds.width / 2 : innerWidth / 2
    const id = !document.hidden && document.hasFocus() && !document.querySelector('dialog[open]')
      && document.elementFromPoint(x, innerHeight / 2)?.closest('article[id]')?.id
    if (current === id) return
    clearTimeout(timer)
    current = id
    if (items[id] && !seen.has(id)) {
      timer = setTimeout(() => {
        measure()
        if (current !== id) return
        seen.add(id)
        record('展示满6秒', id)
      }, 6000)
    }
  }
  function update() {
    if (!frame) frame = requestAnimationFrame(measure)
  }
  for (const type of ['scroll', 'resize', 'focus', 'pageshow']) window.addEventListener(type, update)
  for (const type of ['blur', 'pagehide']) window.addEventListener(type, measure)
  document.addEventListener('visibilitychange', measure)
  document.addEventListener('click', update)
  document.addEventListener('close', update, true)
  if (window.ResizeObserver) new ResizeObserver(update).observe(document.body)
  update()
})()
