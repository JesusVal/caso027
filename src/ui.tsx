import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Question } from './caso'

/* ------------------------------------------------------------------ estado
   Las preguntas se "revelan" al girarlas (igual que las hojas leídas del Sitio B). */
type CaseState = { revealed: Set<string>; reveal: (id: string) => void }
export const CaseContext = createContext<CaseState>({ revealed: new Set(), reveal: () => {} })
export const useCase = () => useContext(CaseContext)

/* --------------------------------------------------------------- decoración */
export const Pin = ({ className = '' }: { className?: string }) => <i className={`pin ${className}`} aria-hidden="true" />

export const Tape = ({ className = '' }: { className?: string }) => <i className={`tape ${className}`} aria-hidden="true" />

export const Clip = ({ className = '' }: { className?: string }) => (
  <svg className={`clip ${className}`} viewBox="0 0 28 74" aria-hidden="true">
    <path
      d="M9 58V15a8 8 0 0 1 16 0v47a12 12 0 0 1-24 0V20"
      fill="none"
      stroke="#9aa0a6"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path d="M9 58V15a8 8 0 0 1 16 0v47a12 12 0 0 1-24 0V20" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1" strokeLinecap="round" />
  </svg>
)

export const Stamp = ({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <span className={`stamp ${className}`} style={style} aria-hidden="true">
    {children}
  </span>
)

export function Fingerprint({ className = '' }: { className?: string }) {
  const rings = Array.from({ length: 11 }, (_, i) => i)
  return (
    <svg className={`fingerprint ${className}`} viewBox="0 0 100 130" aria-hidden="true">
      {rings.map((i) => (
        <ellipse
          key={i}
          cx="50"
          cy="68"
          rx={6 + i * 4.2}
          ry={9 + i * 5.4}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray={`${40 + i * 7} ${6 + (i % 3) * 5}`}
          strokeDashoffset={i * 13}
        />
      ))}
    </svg>
  )
}

export function Magnifier({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="48" cy="48" r="32" fill="#fff8" stroke="#241c14" strokeWidth="5" />
      <path d="M32 40a18 18 0 0 1 18-12" fill="none" stroke="#241c14" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      <path d="m72 72 34 34" stroke="#241c14" strokeWidth="11" strokeLinecap="round" />
      <path d="m72 72 12 12" stroke="#b3201a" strokeWidth="11" strokeLinecap="round" />
    </svg>
  )
}

export function Detective({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 200 220" aria-hidden="true">
      <g fill="none" stroke="#241c14" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 92c0-34 22-58 50-58s50 24 50 58" fill="#c8a06a" />
        <path d="M38 96c20-10 104-10 124 0 6 3 4 10-4 11-30 5-86 5-116 0-8-1-10-8-4-11z" fill="#a97f4a" />
        <path d="M100 34c-8-8-14-12-22-12M100 34c8-8 14-12 22-12" />
        <circle cx="100" cy="132" r="42" fill="#f1d4a8" />
        <circle cx="84" cy="128" r="9" fill="#fff" />
        <circle cx="116" cy="128" r="9" fill="#fff" />
        <circle cx="85" cy="129" r="3.2" fill="#241c14" />
        <circle cx="115" cy="129" r="3.2" fill="#241c14" />
        <path d="M93 128h14" />
        <path d="M86 152q14 10 28 0" />
        <path d="M44 214c0-30 26-48 56-48s56 18 56 48" fill="#8a6f4e" />
        <path d="M82 170l18 24 18-24" fill="#f4ecd8" />
      </g>
    </svg>
  )
}

/** Silueta de testigo para los interrogatorios (no hay fotografías en el Sitio A). */
export function Silhouette({ kind }: { kind: string }) {
  const hair: Record<string, string> = {
    student: 'M30 52c0-22 12-34 30-34s30 12 30 34c-8-10-18-14-30-14s-22 4-30 14z',
    teacher: 'M32 44c2-16 12-26 28-26s26 10 28 26c-10-6-18-8-28-8s-18 2-28 8z',
    peer: 'M26 80c-6-30 6-62 34-62s40 32 34 62c-4-18-8-30-14-34-14 8-26 8-40 0-6 6-10 18-14 34z',
    psy: 'M28 70c-4-34 8-52 32-52s36 18 32 52c-2-14-6-26-12-30-12 8-28 8-40 0-6 4-10 16-12 30z',
  }
  return (
    <svg className="silhouette" viewBox="0 0 120 140" aria-hidden="true">
      <rect width="120" height="140" fill="#d8c6a0" />
      <path d="M8 140c0-28 22-44 52-44s52 16 52 44z" fill="#4a3d2d" />
      <ellipse cx="60" cy="62" rx="27" ry="31" fill="#6b5a44" />
      <path d={hair[kind] ?? hair.student} fill="#241c14" />
      {kind === 'teacher' && <path d="M40 64h40M40 64a8 8 0 1 0 16 0M64 64a8 8 0 1 0 16 0" fill="none" stroke="#d8c6a0" strokeWidth="2.4" />}
      {kind === 'psy' && <path d="M46 130l14 10 14-10" fill="none" stroke="#d8c6a0" strokeWidth="3" />}
    </svg>
  )
}

/* ------------------------------------------------------------- estructura */
export function Sec({
  id,
  label,
  className = '',
  children,
  labelledBy,
}: {
  id?: string
  label: string
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section id={id} className={`sec ${className}`} aria-labelledby={labelledBy}>
      <p className="sec__label" aria-hidden="true">
        <Pin className="pin--sm" /> {label}
      </p>
      {children}
    </section>
  )
}

/** Hilo rojo entre secciones: dos chinchetas y un cable con caída. En móvil se simplifica a un tramo corto. */
export function Thread({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`thread${flip ? ' thread--flip' : ''}`} aria-hidden="true">
      <Pin />
      <svg viewBox="0 0 100 60" preserveAspectRatio="none">
        <path d="M0 2C28 74 72 -22 100 56" fill="none" stroke="#b3201a" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
      </svg>
      <Pin />
    </div>
  )
}

export function Note({
  tone = 'yellow',
  rot = 0,
  className = '',
  children,
  as: Tag = 'div',
}: {
  tone?: 'yellow' | 'pink' | 'blue' | 'green' | 'paper'
  rot?: number
  className?: string
  children: ReactNode
  as?: 'div' | 'li' | 'article'
}) {
  return (
    <Tag className={`note note--${tone} ${className}`} style={{ '--r': `${rot}deg` } as CSSProperties}>
      <Pin />
      {children}
    </Tag>
  )
}

export function Polaroid({ src, alt, caption, sub, rot = 0 }: { src: string; alt: string; caption: string; sub?: string; rot?: number }) {
  return (
    <figure className="polaroid" style={{ '--r': `${rot}deg` } as CSSProperties}>
      <Clip />
      <div className="polaroid__img">
        <img src={src} alt={alt} loading="lazy" draggable={false} />
      </div>
      <figcaption>
        <span className="polaroid__name">{caption}</span>
        {sub && <span className="polaroid__sub">{sub}</span>}
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------- pregunta interactiva (flip)
   Mismo patrón que las hojas del Sitio B: clase `is-flipped`, botón nativo con
   aria-pressed (teclado: Enter / Espacio) y marcado de "leída" al girar. */
export function FlipQuestion({ q, no, doodle, rot = 0 }: { q: Question; no: number; doodle?: ReactNode; rot?: number }) {
  const { revealed, reveal } = useCase()
  const [flipped, setFlipped] = useState(false)
  const flip = useCallback(() => {
    setFlipped((f) => !f)
    reveal(q.id)
  }, [q.id, reveal])
  const seen = revealed.has(q.id)

  return (
    <div className={`q-card${flipped ? ' is-flipped' : ''}${seen ? ' is-seen' : ''}`} style={{ '--r': `${rot}deg` } as CSSProperties}>
      <div className="q-card__inner">
        {/* frente: la pregunta y su fotografía */}
        <div className="q-face q-front" aria-hidden={flipped}>
          <span className="q-fold" aria-hidden="true" />
          <Tape className="tape--tl" />
          <p className="q-no">Pregunta {String(no).padStart(2, '0')}</p>
          <div className="q-body">
            <figure className="q-photo">
              {q.photo ? <img src={q.photo} alt="" loading="lazy" draggable={false} /> : doodle}
            </figure>
            <div className="q-text">
              <p className="q-kicker">{q.kicker}</p>
              <h3 className="q-title">{q.question}</h3>
              <ul className="q-options">
                {q.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="q-hint">
            <span aria-hidden="true">↻</span> Gira la ficha para ver la respuesta
          </p>
        </div>

        {/* reverso: la respuesta */}
        <div className="q-face q-back" aria-hidden={!flipped}>
          <Pin />
          <Stamp className="stamp--back">Verificado</Stamp>
          <p className="q-no">Pregunta {String(no).padStart(2, '0')} · reverso</p>
          <h4 className="q-answer-label">{q.answerLabel}</h4>
          <p className="q-answer">
            <b>{q.answerKey}</b> {q.answer}
          </p>
          <p className="q-hint">
            <span aria-hidden="true">↺</span> Vuelve a hacer clic para regresar a la pregunta
          </p>
        </div>
      </div>

      <button
        type="button"
        className="q-card__key"
        aria-pressed={flipped}
        aria-label={flipped ? `Volver a la pregunta: ${q.question}` : `Girar la ficha para ver la respuesta a: ${q.question}`}
        onClick={flip}
      />
      <span className="sr-only" aria-live="polite">
        {flipped ? `${q.answerLabel}: ${q.answerKey} ${q.answer}` : ''}
      </span>
    </div>
  )
}

/* ------------------------------------------------ evidencias ↔ conceptos
   Dos columnas de notas unidas por hilos rojos (SVG medido en el cliente). */
export function PairBoard({
  pairs,
  evidenceLabel,
  evidencePhoto,
  conceptLabel,
  conceptPhoto,
}: {
  pairs: [string, string][]
  evidenceLabel: string
  evidencePhoto: string
  conceptLabel: string
  conceptPhoto: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const left = useRef<(HTMLElement | null)[]>([])
  const right = useRef<(HTMLElement | null)[]>([])
  const [geo, setGeo] = useState<{ w: number; h: number; d: string[] }>({ w: 0, h: 0, d: [] })

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const calc = () => {
      const b = el.getBoundingClientRect()
      const d = pairs.map((_, i) => {
        const a = left.current[i]?.getBoundingClientRect()
        const c = right.current[i]?.getBoundingClientRect()
        if (!a || !c) return ''
        const x1 = a.left + a.width / 2 - b.left
        const y1 = a.top + a.height / 2 - b.top
        const x2 = c.left + c.width / 2 - b.left
        const y2 = c.top + c.height / 2 - b.top
        const sag = 26 + Math.abs(x2 - x1) * 0.05
        return `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + sag} ${x2} ${y2}`
      })
      setGeo({ w: b.width, h: b.height, d })
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(el)
    window.addEventListener('load', calc)
    document.fonts?.ready.then(calc)
    return () => {
      ro.disconnect()
      window.removeEventListener('load', calc)
    }
  }, [pairs])

  return (
    <div className="pairs" ref={wrap}>
      <div className="pairs__head">
        <figure className="pairs__tag pairs__tag--ev">
          <img src={evidencePhoto} alt="" loading="lazy" draggable={false} />
          <figcaption>{evidenceLabel}</figcaption>
        </figure>
        <figure className="pairs__tag pairs__tag--co">
          <img src={conceptPhoto} alt="" loading="lazy" draggable={false} />
          <figcaption>{conceptLabel}</figcaption>
        </figure>
      </div>
      <ol className="pairs__list">
        {pairs.map(([ev, co], i) => (
          <li className="pairs__row" key={ev}>
            <div className={`note note--${i % 2 ? 'pink' : 'yellow'} pairs__note`} style={{ '--r': `${i % 2 ? 1.6 : -1.8}deg` } as CSSProperties}>
              <i className="pin" ref={(n) => { left.current[i] = n }} aria-hidden="true" />
              <span className="pairs__ev">{ev}</span>
            </div>
            <div className="pairs__link" aria-hidden="true">
              <span>↔</span>
            </div>
            <div className={`note note--${i % 2 ? 'green' : 'blue'} pairs__note`} style={{ '--r': `${i % 2 ? -1.4 : 2}deg` } as CSSProperties}>
              <i className="pin" ref={(n) => { right.current[i] = n }} aria-hidden="true" />
              <span className="pairs__co">{co}</span>
            </div>
          </li>
        ))}
      </ol>
      {geo.w > 0 && (
        <svg className="pairs__svg" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
          {geo.d.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="#00000030" strokeWidth="3" transform="translate(2 3)" />
              <path d={d} fill="none" stroke="#b3201a" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      )}
    </div>
  )
}
