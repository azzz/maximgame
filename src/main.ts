import * as THREE from 'three'
import { LOCALES, pickLocale, translate, type Locale } from './i18n'
import type { MessageKey } from './i18n/types'
import './style.css'

const LANG_KEY = 'maxim-lang'

const readSaved = (): string | null => {
  try {
    return localStorage.getItem(LANG_KEY)
  } catch {
    return null
  }
}

let locale = pickLocale(readSaved(), navigator.languages)

/** Fills every [data-i18n] element with its message in the current locale. */
function applyLocale(): void {
  document.documentElement.lang = locale
  document.title = translate(locale, 'title')
  for (const el of document.querySelectorAll<HTMLElement>('[data-i18n]')) {
    el.textContent = translate(locale, el.dataset.i18n as MessageKey)
  }
  const nav = document.getElementById('lang')
  nav?.setAttribute('aria-label', translate(locale, 'language'))
  for (const b of nav?.querySelectorAll('button') ?? []) b.setAttribute('aria-pressed', String(b.value === locale))
}

function setLocale(next: Locale): void {
  locale = next
  try {
    localStorage.setItem(LANG_KEY, next)
  } catch {
    // Private mode: the choice lasts until reload.
  }
  applyLocale()
}

const nav = document.getElementById('lang')
for (const l of LOCALES) {
  const b = document.createElement('button')
  b.type = 'button'
  b.value = l
  b.textContent = l.toUpperCase()
  b.addEventListener('click', () => setLocale(l))
  nav?.append(b)
}
applyLocale()

// Placeholder scene until the prototype is ported.
const canvas = document.getElementById('scene') as HTMLCanvasElement
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
const scene = new THREE.Scene()
scene.background = new THREE.Color(0xd99a6c)
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 100)
camera.position.set(0, 1.2, 4)
scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 2))
const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1, 3), new THREE.MeshLambertMaterial({ color: 0xe9e4d8, flatShading: true }))
scene.add(box)

function resize(): void {
  renderer.setSize(innerWidth, innerHeight, false)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
addEventListener('resize', resize)
resize()

renderer.setAnimationLoop((ms) => {
  box.rotation.y = ms / 2000
  renderer.render(scene, camera)
})
