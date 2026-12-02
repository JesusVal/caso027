import cesar from './assets/caso/cesar.jpg'
import valeria from './assets/caso/valeria.jpg'
import enigma from './assets/caso/enigma.jpg'
import alejandro from './assets/caso/alejandro.jpg'
import ev0 from './assets/caso/ev-0.png'
import ev1 from './assets/caso/ev-1.jpg'
import ev2 from './assets/caso/ev-2.png'
import ev3 from './assets/caso/ev-3.jpg'
import evidencias from './assets/caso/evidencias.jpg'
import pistas from './assets/caso/pistas.jpg'
import conceptos from './assets/caso/conceptos.jpg'
import neurodiversidad from './assets/caso/neurodiversidad.jpg'
import tdah from './assets/caso/tdah.jpg'
import barreras from './assets/caso/barreras.jpg'
import discriminacion from './assets/caso/discriminacion.jpg'
import inclusion from './assets/caso/inclusion.jpg'
import conclusion from './assets/caso/conclusion.jpg'

/* Contenido del Sitio A (sites.google.com/alumnos.udg.mx/caso-027), en el orden
   en que aparece en cada página. Los textos se conservan tal cual; donde el
   sitio no trae texto se usa Lorem ipsum. */

export const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

export type PageId = 'inicio' | 'interrogatorios' | 'evidencias' | 'resolucion'

export const NAV: { id: PageId; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'interrogatorios', label: 'Interrogatorios' },
  { id: 'evidencias', label: 'Evidencias' },
  { id: 'resolucion', label: 'Resolucion' },
]

export type Question = {
  id: string
  kicker: string
  question: string
  options: string[]
  answerLabel: string
  answerKey: string
  answer: string
  photo?: string
  photoAlt?: string
}

/* ------------------------------------------------------------------ INICIO */
export const HEADER = {
  caseNo: 'Caso 027',
  program: 'Prácticas Profesionales de Psicología en Educación Especial',
  presents: 'Presenta',
  title: 'Misterios universitarios',
  institution: 'Centro Universitario de Ciencias Económico Administrativas',
  institutionShort: 'CUCEA',
  institutionUrl: 'https://www.cucea.udg.mx/',
}

export const INVESTIGATORS = [
  { name: 'Investigador 1: Cesar', photo: cesar, role: 'Practicante de psicología en educación especial' },
  { name: 'Investigador 2: Valeria', photo: valeria, role: 'Practicante de psicología en educación especial' },
]

export const ENIGMA = { title: 'Un caso enigmático', photo: enigma, text: 'Situaciones de discriminación en CUCEA' }

export const MISSION = {
  title: 'Resolvamos juntos el misterioso caso en CUCEA',
  paragraphs: [
    '«Has sido asignado a una investigación dentro de la Universidad de Guadalajara en el Centro Universitario de Ciencias Económico Administrativas. Un estudiante ha reportado situaciones de discriminación por parte de uno de sus profesores.',
    'Los primeros informes señalan problemas de conducta y bajo rendimiento académico. Sin embargo, existen indicios de que el conflicto podría tener otro origen.',
    'Tu misión será investigar los hechos, reunir evidencias y descubrir qué está ocurriendo realmente».',
  ],
}

export const PROFILE = {
  name: 'Alejandro Ramírez',
  photo: alejandro,
  facts: [
    ['Edad', '20 años.'],
    ['Carrera', 'Contaduría Pública.'],
    ['Semestre', 'Cuarto.'],
    ['Condición', 'TDAH.'],
    ['Situación', 'Presenta dificultades para organizar algunas actividades y mantener la atención durante explicaciones prolongadas.'],
  ] as [string, string][],
}

export const FILE = {
  title: 'Archivo complementario: ¿Qué es el TDAH?',
  text: 'Es una condición del neurodesarrollo que puede influir en la regulación de la atención, la impulsividad y la actividad motora. Sus manifestaciones varían entre personas.',
}

export const Q1: Question = {
  id: 'q-tdah',
  kicker: 'Pregunta del investigador:',
  question: '¿Cuál afirmación es correcta?',
  options: [
    'A) El TDAH impide estudiar una carrera universitaria.',
    'B) El TDAH puede influir en distintas actividades académicas, pero no determina la capacidad de aprendizaje.',
    'C) El TDAH es un problema de disciplina.',
  ],
  answerLabel: 'Respuesta',
  answerKey: 'B).',
  answer: 'Ningún trastorno ni condición define hasta donde pueden llegar las capacidades y limitaciones de una persona',
  photo: alejandro,
  photoAlt: 'Ficha de Alejandro Ramírez',
}

export const SCENE = {
  title: 'Escena del incidente',
  paragraphs: [
    '«Durante una clase de Estadística, Alejandro se levantó para buscar sus materiales. El profesor interrumpió la actividad y lo reprendió frente al grupo, señalándolo como un estudiante irresponsable.',
    'Posteriormente, le asignó ejercicios adicionales como castigo».',
  ],
}

export const EVIDENCE = {
  title: 'Evidencia encontrada:',
  items: [
    { title: 'Llamadas de atención constante', photo: ev0, text: '' },
    { title: 'Comentarios negativos sobre su comportamiento.', photo: ev1, text: '' },
    { title: 'Cuestionamientos sobre su diagnóstico.', photo: ev2, text: '' },
    { title: 'Ausencia de estrategias de apoyo.', photo: ev3, text: '' },
  ],
}

export const Q2: Question = {
  id: 'q-aspectos',
  kicker: 'Pregunta',
  question: '¿Qué aspectos deberían investigarse?',
  options: [
    'A) El comportamiento del estudiante.',
    'B) La reacción del profesor.',
    'C) Las condiciones de enseñanza.',
    'D) Todos los anteriores.',
  ],
  answerLabel: 'Respuesta',
  answerKey: 'D).',
  answer: 'Es necesario analizar tanto el contexto como las interacciones entre los involucrados.',
  photo: ev0,
  photoAlt: 'Evidencia: llamadas de atención',
}

export const ENDING = 'Continuara'

/* ------------------------------------------------------------------ interrogatorios */
export const INTERROGATORIOS = {
  title: 'Interrogatorios',
  intro: '«Para reconstruir los hechos, será necesario escuchar a quienes estuvieron involucrados».',
  witnesses: [
    { who: 'Alejandro, el estudiante', quote: '«Me gusta mi carrera, pero algunas clases me cuestan trabajo. Cuando el profesor me señala frente a todos, prefiero no participar».', icon: 'student' },
    { who: 'El profesor', quote: '«Considero que necesita disciplina. Todos deben cumplir las mismas reglas y no creo que el diagnóstico justifique su comportamiento».', icon: 'teacher' },
    { who: 'Compañera de clase', quote: '«El profesor lo señala constantemente. Algunos compañeros se ríen y Alejandro participa cada vez menos».', icon: 'peer' },
    { who: 'Psicológa en educación especial', quote: '«Debemos analizar las barreras del entorno y buscar estrategias que favorezcan la participación del estudiante».', icon: 'psy' },
  ],
}

export const Q3: Question = {
  id: 'q-testimonio',
  kicker: 'Pregunta del investigador:',
  question: '¿Qué testimonio aporta información sobre las barreras educativas?',
  options: [
    'A) El del profesor.',
    'B) El de la compañera.',
    'C) El de la orientadora.',
    'D) Todos aportan información relevante desde diferentes perspectivas.',
  ],
  answerLabel: 'Respuesta',
  answerKey: 'D).',
  answer: 'Es importante conocer todas dimensiones de un caso',
}

/* ---------------------------------------------------------------- EVIDENCIAS */
export const HIDDEN = {
  title: 'Evidencias ocultas',
  intro: '«Los testimonios revelan que el conflicto podría estar relacionado con prejuicios y prácticas educativas poco flexibles. Es momento de relacionar las evidencias».',
  evidenceLabel: 'Evidencia',
  evidencePhoto: evidencias,
  conceptLabel: 'Concepto',
  conceptPhoto: pistas,
  pairs: [
    ['Comentarios negativos del docente', 'Barreras actitudinales'],
    ['Falta de estrategias de enseñanza flexibles', 'Barreras metodológicas'],
    ['Burlas de compañeros', 'Estigmatización'],
    ['Cuestionamiento del diagnóstico', 'Prejuicios sobre el TDAH'],
  ] as [string, string][],
}

export const ANALYSIS = {
  title: 'Análisis de caso',
  intro: '«Después de reunir las pistas, es momento de interpretar los acontecimientos»',
}

export const Q4: Question = {
  id: 'q-responsable',
  kicker: 'Pregunta central',
  question: '¿Quién es responsable del conflicto?',
  options: [
    'A) Alejandro, porque debe adaptarse a las reglas.',
    'B) Es necesario analizar las responsabilidades individuales y las barreras presentes en el entorno educativo.',
    'C) El docente, por sus prejuicios y prácticas discriminatorias.',
  ],
  answerLabel: 'Respuesta',
  answerKey: 'B).',
  answer: 'No hay que olvidar que se requiere conocer el contexto de una persona ya que afecta las problemáticas a las que se enfrenta',
}

export const CONCEPTS = {
  title: 'Conceptos que debes identificar',
  photo: conceptos,
  list: ['Neurodiversidad.', 'TDAH.', 'Barreras para el aprendizaje y la participación.', 'Discriminación.', 'Inclusión educativa.'],
  cards: [
    { title: 'Neurodiversidad', photo: neurodiversidad, text: 'Es una forma diferente en la que funciona el cerebro, por lo que se pueden percibir diferencias al aprender, comportarse, relacionarse y responder ante diversas situaciones.' },
    { title: 'TDAH', photo: tdah, text: 'Es un trastorno del neurodesarrollo, pueden tener dificultades para mantener la atención, controlar impulsos, organizarse y regular su comportamiento.' },
    { title: 'Barreras para el aprendizaje y la participación', photo: barreras, text: 'Son aquellos obstáculos o dificultades que surgen en el entorno educativo y que pueden impedir o limitar que un estudiante participe, aprenda y desarrolle plenamente sus habilidades.' },
    { title: 'Discriminación', photo: discriminacion, text: 'Es el trato desigual, injusto o excluyente que recibe una persona o grupo debido a sus características, condiciones, capacidades, identidad o forma de ser, lo que puede limitar sus derechos, oportunidades y participación en la sociedad.' },
    { title: 'Inclusión educativa', photo: inclusion, text: 'Implica reconocer la diversidad del alumnado y generar condiciones que permitan que todas las personas puedan acceder, participar y aprender.' },
  ],
}

/* ------------------------------------------------------------------- RESOLUCION */
export const RESOLUTION = {
  title: 'Resolución del caso',
  intro: '«La investigación ha identificado prejuicios, dificultades de comunicación y ausencia de estrategias inclusivas. Ahora debes proponer una solución».',
}

export const Q5: Question = {
  id: 'q-acciones',
  kicker: 'Pregunta del investigador:',
  question: '¿Qué acciones recomendarías a la universidad?',
  options: [
    'A) Capacitar docentes, sensibilizar estudiantes e implementar estrategias educativas flexibles.',
    'B) Sancionar al estudiante para evitar interrupciones.',
    'C) Exigir que Alejandro modifique su comportamiento.',
  ],
  answerLabel: 'Respuesta',
  answerKey: 'A).',
  answer: 'La psicoeducación es clave para mejorar las situaciones donde la desinformación genera ambientes de discriminación.',
}

export const PLAN = {
  title: 'Plan de acción',
  items: [
    'Capacitación docente sobre TDAH y neurodiversidad.',
    'Sensibilización para prevenir la discriminación.',
    'Instrucciones claras y actividades estructuradas.',
    'Acompañamiento y diálogo con el estudiante.',
    'Seguimiento de las medidas inclusivas.',
  ],
}

export const CONCLUSION = {
  title: 'Conclusión del investigador',
  photo: conclusion,
  paragraphs: [
    '«El problema no radicaba exclusivamente en las características del estudiante, sino también en un entorno educativo que no reconocía sus necesidades y reproducía prejuicios sobre el TDAH.',
    'La inclusión requiere reconocer las diferencias individuales, eliminar barreras y construir espacios donde todas las personas puedan aprender y participar».',
  ],
}

export const SOLVED = {
  title: 'Caso resuelto',
  text: '¿Realmente era Alejandro quien no encajaba en la universidad, o era la universidad la que no estaba preparada para reconocer sus diferentes maneras de aprender?',
}

export const TOTAL_QUESTIONS = 5
