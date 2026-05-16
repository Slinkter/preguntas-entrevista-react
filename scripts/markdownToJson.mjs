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
  const concepts = new Set()
  const processToken = (t) => {
    if (t.text) {
      const boldMatches = t.text.matchAll(/\*\*([^*]+)\*\*/g)
      for (const match of boldMatches) {
        const concept = match[1].trim()
        if (concept.length > 2 && concept.length < 40) {
          concepts.add(concept)
        } else if (concept.length >= 40) {
          // If bold is too long, split it into words and pick relevant ones
          concept.split(' ').forEach(word => {
            const clean = word.replace(/[.,]/g, '').trim()
            if (clean.length > 4) concepts.add(clean)
          })
        }
      }
      const codeMatches = t.text.matchAll(/`([^`]+)`/g)
      for (const match of codeMatches) {
        const concept = match[1].trim()
        if (concept.length > 2 && concept.length < 40) concepts.add(concept)
      }
    }
    if (t.tokens) t.tokens.forEach(processToken)
    if (t.items) t.items.forEach(processToken)
  }

  tokens.forEach(processToken)

  // Add words from title as fallback or extra concepts
  title.replace(/[¿?`]/g, '').split(' ').forEach(word => {
    const clean = word.trim()
    if (clean.length > 4) concepts.add(clean)
  })

  const keyConcepts = Array.from(concepts)
    .filter(c => !c.toLowerCase().includes('volver a'))
    .slice(0, 10)

  // 3. Quiz: Simple auto-generated questions based on content
  const quiz = [
    {
      question: `¿Qué es un concepto fundamental en "${title.replace(/[¿?]/g, '')}"?`,
      options: [
        keyConcepts[0] || 'La biblioteca de React',
        'Uso de selectores globales de CSS',
        'Manipulación directa del DOM real',
        'Ninguna de las anteriores'
      ],
      answer: 0
    },
    {
      question: `¿Cuál de estas afirmaciones se relaciona con el tema expuesto?`,
      options: [
        'Es una técnica obsoleta en el desarrollo moderno',
        'No tiene impacto en el rendimiento de la aplicación',
        `Se vincula con el concepto de ${keyConcepts[1] || 'renderizado eficiente'}`,
        'Solo es aplicable en entornos de servidor'
      ],
      answer: 2
    }
  ]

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
