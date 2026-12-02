import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Lenis from 'lenis'
import { NAV, TOTAL_QUESTIONS, type PageId } from './caso'
import { Interrogatorios, Inicio, Resolucion, Evidencias } from './pages'
import { CaseContext, Pin } from './ui'

const PAGES: Record<PageId, () => React.JSX.Element> = { inicio: Inicio, interrogatorios: Interrogatorios, evidencias: Evidencias, resolucion: Resolucion }

const fromHash = (): PageId => {
  const id = window.location.hash.replace(/^#\/?/, '') as PageId
  return id in PAGES ? id : 'inicio'
}

/* mismo hook que el Sitio B: respeta prefers-reduced-motion */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

export default function App() {
  const [page, setPage] = useState<PageId>(fromHash)
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set())
  const reduced = usePrefersReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const reveal = useCallback((id: string) => setRevealed((r) => (r.has(id) ? r : new Set(r).add(id))), [])

  /* navegación por hash: cada página del Sitio A es una ruta (#/interrogatorios, #/evidencias…) */
  useEffect(() => {
    const onHash = () => setPage(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useLayoutEffect(() => {
    document.title = `Caso 027 — ${NAV.find((n) => n.id === page)!.label}`
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [page])

  /* desplazamiento suave (Lenis), igual que el Sitio B */
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ lerp: 0.1 })
    lenisRef.current = lenis
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  /* entrada del encabezado */
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.cf-top > *, .cf-tabs a', { opacity: 0, y: -10, duration: 1, ease: 'expo.out', stagger: 0.07, delay: 0.1 })
    })
    return () => ctx.revert()
  }, [reduced])

  /* aparición de bloques al hacer scroll (propiedad `translate`, no pisa la rotación orgánica) */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [page, reduced])

  const Page = PAGES[page]
  const count = String(Math.min(revealed.size, TOTAL_QUESTIONS)).padStart(2, '0')

  return (
    <CaseContext.Provider value={{ revealed, reveal }}>
      <a className="skip" href="#contenido" onClick={(e) => { e.preventDefault(); mainRef.current?.focus() }}>Saltar al contenido</a>
      <div className="cf-desk">
        <header className="cf-top">
          <span className="cf-top__brand"><Pin className="pin--sm" /> Caso 027</span>
          <span className="cf-top__c">Misterios universitarios</span>
          <span className="cf-top__r" aria-live="polite">
            Pistas reveladas <b>{count}</b>/{String(TOTAL_QUESTIONS).padStart(2, '0')}
          </span>
        </header>

        <div className="cf-binder">
          <nav className="cf-tabs" aria-label="Secciones del expediente">
            {NAV.map((n, i) => (
              <a
                key={n.id}
                href={`#/${n.id}`}
                className={`cf-tab${page === n.id ? ' is-active' : ''}`}
                aria-current={page === n.id ? 'page' : undefined}
                style={{ '--i': i } as React.CSSProperties}
              >
                <small>CASE No. 027</small>
                <span>{n.label}</span>
              </a>
            ))}
          </nav>
          <main id="contenido" ref={mainRef} tabIndex={-1} className="cf-folder" key={page}>
            <Page />
          </main>
        </div>

        <footer className="cf-foot">
          <span>Caso 027 · Prácticas Profesionales de Psicología en Educación Especial</span>
          <span>CUCEA · Universidad de Guadalajara</span>
        </footer>
      </div>
    </CaseContext.Provider>
  )
}
