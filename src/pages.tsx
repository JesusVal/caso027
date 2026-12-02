import type { CSSProperties } from 'react'
import {
  ANALYSIS, CONCEPTS, CONCLUSION, ENDING, ENIGMA, EVIDENCE, FILE, HEADER, HIDDEN, INTERROGATORIOS, INVESTIGATORS,
  MISSION, PLAN, PROFILE, Q1, Q2, Q3, Q4, Q5, RESOLUTION, SCENE, SOLVED,
} from './caso'
import {
  Clip, Detective, Fingerprint, FlipQuestion, Magnifier, Note, PairBoard, Pin, Polaroid, Sec, Silhouette, Stamp, Tape, Thread,
} from './ui'

const TONES = ['yellow', 'pink', 'blue', 'green'] as const
const ROTS = [-2, 1.6, -1.2, 2.3, -1.8]

const Ending = () => (
  <p className="ending reveal">
    <span>{ENDING}</span>
    <i aria-hidden="true">…</i>
  </p>
)

/* ================================================================ INICIO */
export function Inicio() {
  return (
    <>
      {/* ---- portada del expediente */}
      <Sec label="Portada del expediente" className="sec--cover">
        <article className="sheet cover reveal">
          <Clip className="clip--top" />
          <Fingerprint className="fp fp--a" />
          <Stamp className="stamp--classified">Classified</Stamp>
          <p className="cover__program">{HEADER.program}</p>
          <p className="cover__presents">{HEADER.presents}</p>
          <h1 className="cover__title">{HEADER.title}</h1>
          <p className="cover__inst">
            {HEADER.institution}
            <a className="label-link" href={HEADER.institutionUrl} target="_blank" rel="noreferrer">
              {HEADER.institutionShort} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
          <Detective className="cover__doodle" />
          <p className="cover__no" aria-hidden="true">{HEADER.caseNo}</p>
        </article>
      </Sec>

      <Thread />

      {/* ---- investigadores y caso enigmático */}
      <Sec label="Investigadores asignados" className="sec--team" labelledBy="h-team">
        <h2 id="h-team" className="sr-only">Investigadores y caso enigmático</h2>
        <div className="team">
          <div className="reveal"><Polaroid src={INVESTIGATORS[0].photo} alt="Retrato ilustrado de Cesar con gorra de detective" caption={INVESTIGATORS[0].name} sub={INVESTIGATORS[0].role} rot={-3} /></div>
          <div className="reveal"><Polaroid src={INVESTIGATORS[1].photo} alt="Retrato ilustrado de Valeria con gorra de detective" caption={INVESTIGATORS[1].name} sub={INVESTIGATORS[1].role} rot={2.2} /></div>
          <article className="indexcard enigma reveal" style={{ '--r': '1.4deg' } as CSSProperties}>
            <Tape className="tape--tl" />
            <h3 className="indexcard__title">{ENIGMA.title}</h3>
            <img src={ENIGMA.photo} alt="Archivero con expedientes antiguos" loading="lazy" draggable={false} />
            <p className="indexcard__text">{ENIGMA.text}</p>
          </article>
        </div>
      </Sec>

      <Thread flip />

      {/* ---- misión */}
      <Sec label="Misión" className="sec--mission" labelledBy="h-mission">
        <article className="notebook reveal">
          <Clip className="clip--side" />
          <h2 id="h-mission" className="notebook__title">{MISSION.title}</h2>
          {MISSION.paragraphs.map((p) => (
            <p key={p} className="notebook__p">{p}</p>
          ))}
          <Stamp className="stamp--open">Caso abierto</Stamp>
        </article>
      </Sec>

      <Thread />

      {/* ---- ficha del involucrado + archivo complementario + pregunta 1 */}
      <Sec label="Ficha del involucrado" className="sec--profile" labelledBy="h-profile">
        <div className="profile">
          <article className="indexcard profile__card reveal" style={{ '--r': '-1deg' } as CSSProperties}>
            <Tape className="tape--tl" />
            <Tape className="tape--tr" />
            <div className="profile__photo">
              <img src={PROFILE.photo} alt="Fotografía de archivo de Alejandro Ramírez" loading="lazy" draggable={false} />
              <Fingerprint className="fp fp--b" />
            </div>
            <div className="profile__data">
              <h2 id="h-profile" className="profile__name">{PROFILE.name}</h2>
              <dl className="facts">
                {PROFILE.facts.map(([k, v]) => (
                  <div key={k} className={k === 'Situación' ? 'facts__row facts__row--wide' : 'facts__row'}>
                    <dt>{k}:</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          <aside className="folder-mini reveal" aria-labelledby="h-file">
            <span className="folder-mini__tab" id="h-file">{FILE.title}</span>
            <div className="folder-mini__body">
              <Pin />
              <p>{FILE.text}</p>
            </div>
          </aside>
        </div>
        <div className="q-slot reveal"><FlipQuestion q={Q1} no={1} rot={-0.8} /></div>
      </Sec>

      <Thread flip />

      {/* ---- escena del incidente y evidencia */}
      <Sec label="Escena del incidente" className="sec--scene" labelledBy="h-scene">
        <article className="sheet torn scene reveal">
          <Stamp className="stamp--evidence">Evidencia</Stamp>
          <h2 id="h-scene" className="sheet__title">{SCENE.title}</h2>
          {SCENE.paragraphs.map((p) => (
            <p key={p} className="sheet__quote">{p}</p>
          ))}
        </article>

        <h3 className="evidence__title reveal">{EVIDENCE.title}</h3>
        <ul className="evidence">
          {EVIDENCE.items.map((it, i) => (
            <Note as="li" key={it.title} tone={TONES[i % 4]} rot={ROTS[i % 5]} className="evidence__item reveal">
              <img src={it.photo} alt="" loading="lazy" draggable={false} />
              <p className="evidence__name">{it.title}</p>
              {it.text && <p>{it.text}</p>}
            </Note>
          ))}
        </ul>
        <div className="q-slot reveal"><FlipQuestion q={Q2} no={2} rot={0.8} /></div>
      </Sec>

      <Ending />
    </>
  )
}

/* ================================================================ interrogatorios */
export function Interrogatorios() {
  return (
    <>
      <Sec label="Interrogatorios" className="sec--cover" labelledBy="h-interro">
        <article className="sheet cover cover--short reveal">
          <Clip className="clip--top" />
          <Fingerprint className="fp fp--a" />
          <Stamp className="stamp--classified">Classified</Stamp>
          <h1 id="h-interro" className="cover__title cover__title--md">{INTERROGATORIOS.title}</h1>
          <p className="sheet__quote">{INTERROGATORIOS.intro}</p>
        </article>
      </Sec>

      <Thread />

      <Sec label="Declaraciones de los involucrados" className="sec--witnesses" labelledBy="h-wit">
        <h2 id="h-wit" className="sr-only">Declaraciones</h2>
        <ul className="witnesses">
          {INTERROGATORIOS.witnesses.map((w, i) => (
            <li key={w.who} className="witness reveal" style={{ '--r': `${ROTS[(i + 1) % 5]}deg` } as CSSProperties}>
              <Pin />
              <div className="witness__photo"><Silhouette kind={w.icon} /></div>
              <div className="witness__text">
                <h3 className="witness__who">{w.who}</h3>
                <p className="witness__quote">{w.quote}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="q-slot reveal"><FlipQuestion q={Q3} no={3} rot={-0.8} doodle={<Magnifier />} /></div>
      </Sec>
    </>
  )
}

/* ================================================================ EVIDENCIAS */
export function Evidencias() {
  return (
    <>
      <Sec label="Evidencias ocultas" className="sec--cover" labelledBy="h-hidden">
        <article className="sheet cover cover--short reveal">
          <Clip className="clip--top" />
          <Fingerprint className="fp fp--a" />
          <h1 id="h-hidden" className="cover__title cover__title--md">{HIDDEN.title}</h1>
          <p className="sheet__quote">{HIDDEN.intro}</p>
        </article>
        <div className="reveal">
          <PairBoard
            pairs={HIDDEN.pairs}
            evidenceLabel={HIDDEN.evidenceLabel}
            evidencePhoto={HIDDEN.evidencePhoto}
            conceptLabel={HIDDEN.conceptLabel}
            conceptPhoto={HIDDEN.conceptPhoto}
          />
        </div>
      </Sec>

      <Thread />

      <Sec label="Análisis" className="sec--analysis" labelledBy="h-analysis">
        <article className="notebook notebook--sm reveal">
          <Clip className="clip--side" />
          <Magnifier className="notebook__doodle" />
          <h2 id="h-analysis" className="notebook__title">{ANALYSIS.title}</h2>
          <p className="notebook__p">{ANALYSIS.intro}</p>
        </article>
        <div className="q-slot reveal"><FlipQuestion q={Q4} no={4} rot={0.8} doodle={<Magnifier />} /></div>
      </Sec>

      <Thread flip />

      <Sec label="Conceptos clave" className="sec--concepts" labelledBy="h-concepts">
        <div className="concepts-head">
          <figure className="polaroid polaroid--sm reveal" style={{ '--r': '-2deg' } as CSSProperties}>
            <Clip />
            <div className="polaroid__img"><img src={CONCEPTS.photo} alt="" loading="lazy" draggable={false} /></div>
          </figure>
          <Note tone="yellow" rot={1.4} className="concepts-list reveal">
            <h2 id="h-concepts" className="note__title">{CONCEPTS.title}</h2>
            <ul>
              {CONCEPTS.list.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Note>
        </div>
        <ul className="concept-cards">
          {CONCEPTS.cards.map((c, i) => (
            <li key={c.title} className="indexcard concept reveal" style={{ '--r': `${ROTS[i % 5]}deg` } as CSSProperties}>
              <Pin />
              <img src={c.photo} alt="" loading="lazy" draggable={false} />
              <h3 className="indexcard__title">{c.title}</h3>
              <p className="indexcard__text">{c.text}</p>
            </li>
          ))}
        </ul>
      </Sec>

      <Ending />
    </>
  )
}

/* ================================================================ RESOLUCION */
export function Resolucion() {
  return (
    <>
      <Sec label="Resolución" className="sec--cover" labelledBy="h-res">
        <article className="sheet cover cover--short reveal">
          <Clip className="clip--top" />
          <Fingerprint className="fp fp--a" />
          <h1 id="h-res" className="cover__title cover__title--md">{RESOLUTION.title}</h1>
          <p className="sheet__quote">{RESOLUTION.intro}</p>
        </article>
        <div className="q-slot reveal"><FlipQuestion q={Q5} no={5} rot={-0.8} doodle={<Fingerprint className="fp--doodle" />} /></div>
      </Sec>

      <Thread />

      <Sec label="Plan de acción" className="sec--plan" labelledBy="h-plan">
        <article className="notebook reveal">
          <Clip className="clip--side" />
          <h2 id="h-plan" className="notebook__title">{PLAN.title}</h2>
          <ol className="plan">
            {PLAN.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ol>
        </article>
      </Sec>

      <Thread flip />

      <Sec label="Conclusión" className="sec--conclusion" labelledBy="h-concl">
        <article className="sheet torn conclusion reveal">
          <Tape className="tape--tl" />
          <figure className="conclusion__photo">
            <img src={CONCLUSION.photo} alt="" loading="lazy" draggable={false} />
          </figure>
          <div>
            <h2 id="h-concl" className="sheet__title">{CONCLUSION.title}</h2>
            {CONCLUSION.paragraphs.map((p) => (
              <p key={p} className="sheet__quote">{p}</p>
            ))}
          </div>
        </article>
      </Sec>

      <Thread />

      <Sec label="Veredicto" className="sec--solved" labelledBy="h-solved">
        <article className="verdict reveal">
          <Pin />
          <Stamp className="stamp--solved">Archivado</Stamp>
          <h2 id="h-solved" className="verdict__title">{SOLVED.title}</h2>
          <p className="verdict__text">{SOLVED.text}</p>
        </article>
      </Sec>
    </>
  )
}
