import fs from 'fs-extra'
import slugify from '@sindresorhus/slugify'
import { marked } from 'marked'
import Prism from 'prismjs'

const LEVELS = {
  EASY: 0,
  MEDIUM: 1,
  HARD: 2,
  ERRORS: -1
}

const MAP_LEVELS = {
  principiante: LEVELS.EASY,
  intermedio: LEVELS.MEDIUM,
  avanzado: LEVELS.HARD,
  experto: LEVELS.HARD,
  'errores típicos en react': LEVELS.ERRORS
}

/**
 * Extracts metadata for the Cornell methodology: Summary, Key Concepts, and Quiz.
 * @param {Object[]} tokens - The tokens of the question content.
 * @param {string} title - The title of the question.
 * @returns {Object} The extracted metadata.
 */
const extractMetadata = (tokens, title) => {
  // 1. Summary: Extract the first sentence or a truncated version of the first paragraph
  const firstParagraphToken = tokens.find(t => t.type === 'paragraph')
  const firstParagraph = firstParagraphToken ? firstParagraphToken.text : ''
  let summary = firstParagraph.replace(/\*\*/g, '').replace(/`/g, '').trim()
  
  if (summary.includes('. ')) {
    summary = summary.split('. ')[0] + '.'
  } else if (summary.length > 160) {
    summary = summary.substring(0, 157) + '...'
  }

  // 2. Key Concepts: Recursively extract bold text and code spans
  // Only collect meaningful, multi-word or technical terms (not single short words)
  const concepts = new Set()
  const STOP_WORDS = new Set([
    'que', 'con', 'por', 'para', 'una', 'uno', 'los', 'las', 'del',
    'desde', 'esto', 'esta', 'ese', 'esa', 'como', 'pero', 'sobre',
    'cuando', 'donde', 'entre', 'cada', 'solo', 'bien', 'hace',
    'puede', 'debe', 'tienen', 'tiene', 'puede', 'hacer', 'mismo',
    'means', 'that', 'this', 'with', 'from', 'have', 'been'
  ])

  const processToken = (t) => {
    if (t.text) {
      // Bold text: must be ≥8 chars to be meaningful (avoids single words)
      const boldMatches = t.text.matchAll(/\*\*([^*]+)\*\*/g)
      for (const match of boldMatches) {
        const concept = match[1].trim()
        // Accept multi-word phrases or technical terms with length ≥8
        if (concept.length >= 8 && concept.length < 60) {
          concepts.add(concept)
        }
      }
      // Code spans like `useState`, `useEffect` — meaningful if ≥5 chars
      // and not trivial booleans/short vars
      const CODE_STOP = new Set(['true', 'false', 'null', 'undefined', 'off', 'on',
        'key', 'ref', 'id', 'el', 'fn', 'cb', 'ok', 'err', 'res', 'req',
        'count', 'index', 'value', 'state', 'props', 'event', 'e', 'i', 'n',
        'data', 'type', 'name', 'text', 'item', 'list', 'node', 'root'
      ])
      const codeMatches = t.text.matchAll(/`([^`]+)`/g)
      for (const match of codeMatches) {
        const concept = match[1].trim()
        const lower = concept.toLowerCase()
        // Accept code tokens with ≥5 chars that are not trivial stop words
        if (
          concept.length >= 5 &&
          concept.length < 50 &&
          !concept.includes('\n') &&
          !CODE_STOP.has(lower)
        ) {
          concepts.add(concept)
        }
      }
    }
    if (t.tokens) t.tokens.forEach(processToken)
    if (t.items) t.items.forEach(processToken)
  }

  tokens.forEach(processToken)

  // DO NOT add raw words from the title — they are too short and out of context

  const keyConcepts = Array.from(concepts)
    .filter(c => {
      const lower = c.toLowerCase()
      // Remove stop words as standalone concept
      if (STOP_WORDS.has(lower)) return false
      // Must have at least 3 chars
      if (c.length < 3) return false
      // Remove partial sentences (contains full stop mid-phrase)
      if (c.includes('. ')) return false
      return true
    })
    .slice(0, 10)

  // 3. Quiz: Only generate if we have substantive concepts (≥8 chars)
  //    This avoids meaningless questions with single words as answers.
  const validConcepts = keyConcepts.filter(c => c.length >= 8)

  const DISTRACTOR_POOL = [
    'Uso de selectores globales de CSS',
    'Manipulación directa del DOM real',
    'Programación orientada a objetos tradicional',
    'Compilación AOT (Ahead of Time)',
    'Uso exclusivo de clases ES6',
    'Inyección de dependencias automática',
    'Renderizado del lado del servidor únicamente',
    'Arquitectura MVC clásica',
    'Gestión de eventos nativos del navegador',
    'Modificación directa del estado mutable'
  ]

  const shuffle = (arr) => arr.slice().sort(() => 0.5 - Math.random())

  let quiz = []

  if (validConcepts.length >= 2) {
    const distractors = shuffle(DISTRACTOR_POOL).slice(0, 3)

    // Q1: which of these IS a key concept of the topic?
    const q1Options = shuffle([
      validConcepts[0],
      distractors[0],
      distractors[1],
      distractors[2]
    ])
    const q1Answer = q1Options.indexOf(validConcepts[0])

    quiz.push({
      question: `¿Cuál de las siguientes opciones es un concepto clave de "${title.replace(/[¿?]/g, '').trim()}"?`,
      options: q1Options,
      answer: q1Answer
    })

    if (validConcepts.length >= 3) {
      // Q2: which two concepts are related to the topic?
      const q2Distractors = shuffle(DISTRACTOR_POOL).slice(0, 3)
      const q2Options = shuffle([
        validConcepts[1],
        q2Distractors[0],
        q2Distractors[1],
        q2Distractors[2]
      ])
      const q2Answer = q2Options.indexOf(validConcepts[1])

      quiz.push({
        question: `¿Cuál de estas afirmaciones o elementos está directamente relacionado con el tema?`,
        options: q2Options,
        answer: q2Answer
      })
    }
  }
  // If not enough valid concepts, quiz stays empty — better no quiz than a misleading one

  return {
    summary: summary || 'No hay un resumen disponible para esta sección.',
    keyConcepts: keyConcepts.length > 0 ? keyConcepts : ['React', 'JavaScript'],
    quiz
  }
}

const addCodeHighlight = async (markdown) => {
  const codeBlockRegex = /^```(\w+)\n([a-z]*[\s\S]*?)\n```/gm
  for (const match of markdown.matchAll(codeBlockRegex)) {
    let lang = match[1]
    const isPrismLanguageLoaded = Object.keys(Prism.languages).filter(id => typeof Prism.languages[id] === 'object').includes(lang)
    if (!isPrismLanguageLoaded) {
      try {
        // dynamically import the required component for languague
        const component = `prismjs/components/prism-${lang}.js`
        await import(component)
      } catch (error) {
        if (error instanceof Error && error.code === 'ERR_MODULE_NOT_FOUND') {
          lang = 'txt' // fallback to plain text if the language component is not found
        } else {
          throw error
        }
      }
    }
    const code = Prism.highlight(match[2], Prism.languages[lang], lang)
    const block = `<pre><code class="language-${lang}">${code}</code></pre>`
    markdown = markdown.replace(match[0], block)
  }
  return markdown
}

const readme = await fs.readFile('./README.md', 'utf-8')
const start = readme.indexOf('### ')

const cleaned = (await addCodeHighlight(readme))
  .replaceAll('**[⬆ Volver a índice](#índice)**', '')
  .replaceAll('](#', '](/')
  .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, '$1') // Strip all external links, keeping only text
  .slice(start)

fs.outputFile('./public/content/README.md', cleaned, { encoding: 'utf-8' })

const tree = marked.lexer(cleaned)

let previousId = null
let previousTitle = ''
const index = []
let levelLiteral = 'principiante'
let stack = []

const counter = {
  total: 0
}

const promises = tree.map((item, i) => {
  const { depth, type, text } = item

  const isHeading = type === 'heading' && depth === 4
  const isLevel = depth === 3
  const isLast = i === tree.length - 1

  if (isLevel) {
    levelLiteral = text.toLowerCase()
    return null
  }

  if (isHeading || isLast) {
    let id
    let level

    if (!isLast) {
      id = slugify(text)
      level = MAP_LEVELS[levelLiteral]
      index.push({ id, text, level })
    }

    counter.total++

    // only for the first one
    if (previousId === null) {
      previousId = id
      previousTitle = text
    }

    if (previousId !== id || isLast) {
      const content = marked.parser(stack)

      const { summary, keyConcepts, quiz } = extractMetadata(stack, previousTitle)

      content
        .replace('<h4 ', '<h1 ')
        .replace('</h4', '</h1')
        .replace('<hr>', '')

      const promise = fs.outputJSON(
        `./public/content/${previousId}.json`,
        {
          id: previousId,
          level,
          title: previousTitle,
          content,
          summary,
          keyConcepts,
          quiz
        }
      )

      stack = []
      previousId = id
      previousTitle = text

      return promise
    }
  }

  stack.push(item)
  return null
}).filter(Boolean)

Promise.all(promises).then(() => {
  fs.outputJSON('./public/content/counter.json', counter)
  fs.outputJSON('./public/content/index.json', index)
  console.log('All files generated')
})
