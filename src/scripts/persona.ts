const root = document.documentElement
const motion = document.querySelector<HTMLButtonElement>('.motion')!
const preference = matchMedia('(prefers-reduced-motion: reduce)')
const heading = document.querySelector<HTMLElement>('.stage')!
let still = preference.matches

function pause(value: boolean) {
  still = value
  root.classList.toggle('still', still)
  if (still) heading.style.removeProperty('transform')
  motion.querySelector('span')!.textContent = still ? 'Motion off' : 'Motion on'
  motion.setAttribute('aria-label', still ? 'Resume motion' : 'Pause motion')
}
pause(still)
preference.addEventListener('change', () => pause(preference.matches))
motion.addEventListener('click', () => pause(!still))
root.classList.add('enhanced-page')

const cover = document.querySelector<HTMLElement>('.hero')!
cover.addEventListener('pointermove', event => {
  if (still || event.pointerType !== 'mouse') return
  const box = cover.getBoundingClientRect()
  const x = event.clientX / box.width - .5
  const y = (event.clientY - box.top) / box.height - .5
  heading.style.transform = `rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`
})
cover.addEventListener('pointerleave', () => heading.style.removeProperty('transform'))

const menu = document.querySelector<HTMLButtonElement>('.menu')!
const header = document.querySelector<HTMLElement>('.masthead')!
function toggleMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open))
  header.classList.toggle('open', open)
}
menu.addEventListener('click', () => toggleMenu(!header.classList.contains('open')))
document.addEventListener('click', event => {
  if (!(event.target as Element).closest('.menu')) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget as Node)) toggleMenu(false)
})
matchMedia('(max-width: 760px)').addEventListener('change', () => toggleMenu(false))

const links = [...header.querySelectorAll<HTMLAnchorElement>('nav a')]
const panels = links.map(link => document.querySelector<HTMLElement>(link.hash)!)
let active = -1
function highlight() {
  const cutoff = Math.min(innerHeight * .42, 320)
  const index = panels.reduce((idx, section, i) => section.getBoundingClientRect().top <= cutoff ? i : idx, -1)
  if (active === index) return
  links[active]?.removeAttribute('aria-current')
  links[index]?.setAttribute('aria-current', 'location')
  active = index
}
highlight()
window.addEventListener('scroll', highlight, { passive: true })
window.addEventListener('resize', highlight)
