/* cyber's link page — reads links.txt and builds the page. Edit links.txt, not this file. */
const $ = s => document.querySelector(s)
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const safeUrl = u => /^(https?:\/\/|mailto:)/i.test(u) ? u : '#'
const icon = n => 'ti-' + String(n || 'link').replace(/^ti-/, '').replace(/[^a-z0-9-]/gi, '')
const NOTES = ['coming soon', 'link needed', 'new']

/* ---------- read links.txt ---------- */
function parse(text) {
  const d = { profile: {}, tiles: [], buttons: [], icons: [], popups: {}, drawers: [] }
  let sec = null, cur = null
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('//')) continue
    const h = line.match(/^\[(.+)\]$/)
    if (h) {
      const name = h[1].trim(), low = name.toLowerCase()
      if (low === 'profile') sec = 'profile'
      else if (low === 'gold tiles') sec = 'tiles'
      else if (low === 'find me here') sec = 'buttons'
      else if (low === 'icons') sec = 'icons'
      else if (low.startsWith('popup ')) { sec = 'popup'; cur = d.popups[low.slice(6).trim()] = { title: '', sub: '', items: [] } }
      else if (low.startsWith('drawer ')) { sec = 'drawer'; cur = { name: name.slice(7).trim(), items: [] }; d.drawers.push(cur) }
      else sec = null
      continue
    }
    if (!sec) continue
    if (sec === 'profile') { const m = line.match(/^(\w+)\s*:\s*(.*)$/); if (m) d.profile[m[1].toLowerCase()] = m[2].replace(/\\n/g, '\n'); continue }
    const p = line.split('|').map(x => x.trim())
    if (!p[0]) continue
    const note = p.length > 1 && NOTES.includes(p[p.length - 1].toLowerCase()) ? p.pop().toLowerCase() : ''
    if (sec === 'tiles') d.tiles.push({ title: p[0], sub: p[1] || '', link: p[2] || '#', note })
    else if (sec === 'buttons') d.buttons.push({ title: p[0], link: p[1] || '#', note })
    else if (sec === 'icons') d.icons.push({ name: p[0], icon: p[1], link: p[2] || '#', note })
    else if (sec === 'popup') {
      if (!cur.title && p.length <= 2 && !/^https?:|^#$/.test(p[1] || '')) { cur.title = p[0]; cur.sub = p[1] || ''; continue }
      cur.items.push({ name: p[0], icon: p[1], link: p[2] || '#', side: p[3] || note })
    }
    else if (sec === 'drawer') cur.items.push({ name: p[0], icon: p[1], link: p[2] || '#', note })
  }
  return d
}

/* a link's attributes: a real address, or a pop-up */
function target(link) {
  const m = String(link).match(/^popup\s*:\s*(.+)$/i)
  if (m) return `href="#" data-pop="${esc(m[1].trim().toLowerCase())}"`
  const u = safeUrl(link)
  return u === '#' ? 'href="#" data-none' : `href="${esc(u)}" target="_blank" rel="noopener"`
}
const noteTag = n => n === 'new' ? '<span class="charm">new ✧</span>' : n ? ` <span class="ex">(${esc(n)})</span>` : ''

/* ---------- build the page ---------- */
let POPS = {}
function render(d) {
  const pr = d.profile
  if (pr.name) { $('#name').textContent = pr.name; document.title = pr.name + ' ♡' }
  $('#tagline').textContent = pr.tagline || ''
  $('#photo').innerHTML = /\.mp4$/i.test(pr.photo || '') ? `<video src="${esc(pr.photo)}" poster="${esc(pr.photo.replace(/\.mp4$/i, '.jpg'))}" muted loop playsinline ${matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'autoplay'} aria-label="${esc(pr.name || 'me')}, in 3D"></video>` : pr.photo ? `<img src="${esc(pr.photo)}" alt="${esc(pr.name || 'me')}">` : ''
  $('#note').innerHTML = esc(pr.letter || '').replace(/\n/g, '<br>')
  if (!pr.letter) { $('#letter').hidden = true; $('#lhint').hidden = true }

  $('#tiles').innerHTML = d.tiles.map(t => `<a class="folio" ${target(t.link)}><span class="gem">✧</span><span>${esc(t.title)}<small>${esc(t.sub)}</small>${t.note && t.note !== 'new' ? `<small class="ex">(${esc(t.note)})</small>` : ''}</span><span class="gem">✧</span></a>`).join('')

  $('#links').innerHTML = d.buttons.map(b => `<a class="lk${b.note === 'coming soon' ? ' soon' : ''}" ${target(b.link)}><svg class="bow" viewBox="0 0 64 40" aria-hidden="true"><use href="#bow"/></svg>${esc(b.title)}${b.note && b.note !== 'new' ? ` <span class="ex">(${esc(b.note)})</span>` : ''}<span class="tail" aria-hidden="true">♡</span><span class="band2"></span><span class="scal"></span></a>`).join('')

  $('#pearls').innerHTML = d.icons.map(i => `<a class="pearl" ${target(i.link)} aria-label="${esc(i.name)}"><i class="ti ${icon(i.icon)}" aria-hidden="true"></i><span class="tip">${esc(i.name)}</span></a>`).join('')

  $('#drawers').innerHTML = d.drawers.map((dr, n) => `<div class="drawer"><button aria-expanded="false" aria-controls="dr${n}"><span class="pull" aria-hidden="true"></span>${esc(dr.name)}<span class="n">${dr.items.length}</span><i class="ti ti-chevron-down chev" aria-hidden="true"></i></button>
    <div class="in" id="dr${n}"><div><ul>${groupItems(dr.items).map(g => g.kids ? `<li class="grp" data-name="${esc((g.name + ' ' + g.kids.map(k => k.name).join(' ') + ' ' + dr.name).toLowerCase())}"><details><summary><i class="ti ${icon(g.kids[0].icon)}" aria-hidden="true"></i>${esc(g.name)}<span class="cnt">${g.kids.length}</span><i class="ti ti-chevron-down gchev" aria-hidden="true"></i></summary><ul>${g.kids.map(k => `<li class="sub" data-name="${esc((k.full + ' ' + dr.name).toLowerCase())}"><a ${target(k.link)}>${esc(k.name)}${noteTag(k.note)}</a></li>`).join('')}</ul></details></li>` : `<li data-name="${esc((g.name + ' ' + dr.name).toLowerCase())}"><a ${target(g.link)}><i class="ti ${icon(g.icon)}" aria-hidden="true"></i>${esc(g.name)}${noteTag(g.note)}</a></li>`).join('')}</ul></div></div></div>`).join('')

  POPS = d.popups
  wireDrawers(); openFromLink()
}

// "instagram · @a", "instagram · @b" → one instagram row that opens
function groupItems(items) {
  const by = {}; items.forEach(i => { const m = i.name.split(' · '); if (m.length > 1) (by[m[0]] = by[m[0]] || []).push(i) })
  const out = [], done = {}
  for (const i of items) {
    const k = i.name.split(' · ')[0]
    if (i.name.includes(' · ') && by[k].length > 1) { if (!done[k]) { done[k] = 1; out.push({ name: k, kids: by[k].map(x => ({ ...x, full: x.name, name: x.name.split(' · ').slice(1).join(' · ') })) }) } }
    else out.push(i)
  }
  return out
}

/* ---------- sparkles ---------- */
const pop = (x, y, chars = ['♡', '✧', '⋆']) => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (let i = 0; i < 6; i++) { const e = document.createElement('div'); e.className = 'fx'; e.textContent = chars[i % chars.length]; e.style.left = x + (Math.random() * 50 - 25) + 'px'; e.style.top = y + (Math.random() * 20 - 10) + 'px'; e.style.color = Math.random() < .5 ? '#CDBFA6' : '#D6C6A2'; document.body.append(e); setTimeout(() => e.remove(), 1100) } }

/* ---------- pop-ups ---------- */
let lastFocus = null
function openPop(k) {
  const p = POPS[k]; if (!p) return
  lastFocus = document.activeElement
  $('#popt').textContent = p.title || k; $('#popp').textContent = p.sub || ''
  $('#popl').innerHTML = p.items.map(i => `<a ${target(i.link)}><i class="ti ${icon(i.icon)}" aria-hidden="true"></i>${esc(i.name)}${i.side ? `<small>${esc(i.side)}</small>` : ''}</a>`).join('')
  $('#pop').classList.add('open'); $('#pop .x').focus()
}
function closePop() { if (!$('#pop').classList.contains('open')) return; $('#pop').classList.remove('open'); lastFocus?.focus?.() }
document.addEventListener('click', e => {
  const a = e.target.closest('[data-pop]'); if (a) { e.preventDefault(); openPop(a.dataset.pop); pop(e.clientX, e.clientY, ['✧', '♡']); return }
  if (e.target.closest('[data-none]')) { e.preventDefault(); pop(e.clientX, e.clientY, ['✧']) }
})
$('#pop').onclick = e => { if (e.target.id === 'pop' || e.target.closest('.x')) closePop() }
addEventListener('keydown', e => { if (e.key === 'Escape') closePop() })

/* ---------- drawers + search ---------- */
function wireDrawers() {
  document.querySelectorAll('.drawer > button').forEach(b => b.onclick = e => {
    const d = b.parentElement, was = d.classList.contains('open')
    if (!$('#q').value) document.querySelectorAll('.drawer').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false') })
    d.classList.toggle('open', !was); b.setAttribute('aria-expanded', String(!was))
    if (!was) pop(e.clientX, e.clientY, ['✧', '⋆'])
  })
}
// a link ending in #all-my-socials (any drawer's name with dashes) opens that drawer
function openFromLink() {
  const want = location.hash.slice(1).toLowerCase(); if (!want) return
  const all = [...document.querySelectorAll('.drawer')]
  const d = all.find(x => x.firstElementChild.childNodes[1].textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') === want); if (!d) return
  all.forEach(x => { x.classList.toggle('open', x === d); x.firstElementChild.setAttribute('aria-expanded', String(x === d)) })
  // scroll again once the drawer, fonts and page have settled, unless they already started scrolling themselves
  d.id = want; d.style.scrollMarginTop = '16px'; let mine = false
  const stop = () => { mine = true }; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, stop, { once: true, passive: true }))
  const go = () => { if (!mine) d.scrollIntoView({ block: 'start', behavior: 'instant' }) }
  go(); [450, 1000].forEach(t => setTimeout(go, t)); document.fonts?.ready.then(go)
  if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(go, 100), { once: true })
}
addEventListener('hashchange', openFromLink)
$('#q').oninput = () => {
  const q = $('#q').value.trim().toLowerCase(); let any = false
  document.querySelectorAll('.drawer').forEach(d => {
    let hits = 0
    d.querySelectorAll('li').forEach(li => { const ok = !q || li.dataset.name.includes(q); li.style.display = ok ? '' : 'none'; if (!li.classList.contains('grp')) hits += ok; else { const dt = li.querySelector('details'); if (q) dt.open = ok; else dt.open = false } })
    d.style.display = q && !hits ? 'none' : ''
    d.classList.toggle('open', !!q && hits > 0); d.firstElementChild.setAttribute('aria-expanded', String(!!q && hits > 0))
    d.querySelector('.n').textContent = q ? hits : d.querySelectorAll('li:not(.grp)').length
    any = any || hits > 0
  })
  $('#none').style.display = q && !any ? 'block' : 'none'
}

/* ---------- little toys ---------- */
const saved = localStorage.getItem('ribbon')
function setRibbon(c) { document.body.dataset.rib = c; document.querySelectorAll('.ribbons button').forEach(x => x.classList.toggle('on', x.dataset.c === c)); try { localStorage.setItem('ribbon', c) } catch {} }
if (saved) setRibbon(saved)
document.querySelectorAll('.ribbons button').forEach(b => b.onclick = e => { setRibbon(b.dataset.c); pop(e.clientX, e.clientY) })
$('#cameo').onclick = e => pop(e.clientX, e.clientY, ['♡', '♡', '✧'])
const toggleLetter = () => { const o = $('#letter').classList.toggle('open'); $('#lhint').textContent = o ? 'tap to tuck it back in' : 'a letter for you… tap to open'; $('#letter').setAttribute('aria-label', o ? 'Close the letter' : 'Open the letter'); if (o) { const r = $('#letter').getBoundingClientRect(); pop(r.left + r.width / 2, r.top, ['♡', '♡', '✉']) } }
$('#letter').onclick = toggleLetter
$('#letter').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLetter() } }
let wound = 0, spinT
$('#mbox').onclick = () => { wound = Math.min(wound + 1, 5); $('#mbox .key').style.transform = `rotate(${wound * 72}deg)`; $('#mbox').classList.add('spin'); clearTimeout(spinT); spinT = setTimeout(() => { $('#mbox').classList.remove('spin'); wound = 0; $('#mbox .key').style.transform = '' }, wound * 1500) }

/* drifting pearls, hearts and sparkles */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cv = $('#float'), cx = cv.getContext('2d'); let bits = []
  const mk = any => ({ x: Math.random() * innerWidth, y: any ? Math.random() * innerHeight : -20, r: 2 + Math.random() * 4, v: .2 + Math.random() * .5, s: Math.random() * 6, k: Math.random() < .55 ? 'pearl' : Math.random() < .6 ? 'heart' : 'star' })
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; bits = Array.from({ length: Math.round(innerWidth / 40) }, () => mk(true)) }
  size(); addEventListener('resize', size)
  ;(function tick(t) {
    cx.clearRect(0, 0, cv.width, cv.height)
    for (const b of bits) {
      b.y += b.v; b.x += Math.sin(t / 1400 + b.s) * .3
      if (b.y > cv.height + 20) Object.assign(b, mk(false))
      cx.globalAlpha = .7
      if (b.k === 'pearl') { const g = cx.createRadialGradient(b.x - b.r / 3, b.y - b.r / 3, .5, b.x, b.y, b.r); g.addColorStop(0, '#fff'); g.addColorStop(1, ['#ff2bd6','#22c8ff','#c6ff3d','#9b30ff'][Math.floor(b.r*7)%4]); cx.fillStyle = g; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 7); cx.fill() }
      else { cx.fillStyle = b.k === 'heart' ? '#ff2bd6' : '#c6ff3d'; cx.font = (b.r * 4) + 'px serif'; cx.fillText(b.k === 'heart' ? '♡' : '✧', b.x, b.y) }
    }
    requestAnimationFrame(tick)
  })(0)
  let last = 0
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const n = performance.now(); if (n - last < 70) return; last = n; const d = document.createElement('div'); d.className = 'fx'; d.textContent = '♡'; d.style.fontSize = '11px'; d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; d.style.color = '#CDBFA6'; document.body.append(d); setTimeout(() => d.remove(), 1100) })
}

/* ---------- go ---------- */
fetch('links.txt', { cache: 'no-store' }).then(r => { if (!r.ok) throw 0; return r.text() }).then(t => render(parse(t)))
  .catch(() => { $('#links').innerHTML = '<p class="loading">couldn’t load the links… try refreshing ♡</p>' })
