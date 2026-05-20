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

const LEVEL_DIR_MAPPING = {
  'principiante': LEVELS.EASY,
  'intermedio': LEVELS.MEDIUM,
  'experto': LEVELS.HARD,
  'errores-tipicos': LEVELS.ERRORS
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
        if (concept.length >= 8 && concept.length < 60) {
          concepts.add(concept)
        }
      }
      // Code spans like `useState`, `useEffect` — meaningful if ≥5 chars
      const CODE_STOP = new Set(['true', 'false', 'null', 'undefined', 'off', 'on',
        'key', 'ref', 'id', 'el', 'fn', 'cb', 'ok', 'err', 'res', 'req',
        'count', 'index', 'value', 'state', 'props', 'event', 'e', 'i', 'n',
        'data', 'type', 'name', 'text', 'item', 'list', 'node', 'root'
      ])
      const codeMatches = t.text.matchAll(/`([^`]+)`/g)
      for (const match of codeMatches) {
        const concept = match[1].trim()
        const lower = concept.toLowerCase()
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

  const keyConcepts = Array.from(concepts)
    .filter(c => {
      const lower = c.toLowerCase()
      if (STOP_WORDS.has(lower)) return false
      if (c.length < 3) return false
      if (c.includes('. ')) return false
      return true
    })
    .slice(0, 10)

  // 3. Quiz: Only generate if we have substantive concepts (≥8 chars)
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

  return {
    summary: summary || 'No hay un resumen disponible para esta sección.',
    keyConcepts: keyConcepts.length > 0 ? keyConcepts : ['React', 'JavaScript'],
    quiz
  }
}

const addCodeHighlight = async (markdown, level) => {
  const LEVEL_ACCENTS = {
    0: {
      border: 'border-l-4 border-l-emerald-500 dark:border-l-emerald-400 border-y-zinc-200 border-r-zinc-200 dark:border-y-zinc-800 dark:border-r-zinc-800',
      labelBg: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30'
    },
    1: {
      border: 'border-l-4 border-l-blue-500 dark:border-l-blue-400 border-y-zinc-200 border-r-zinc-200 dark:border-y-zinc-800 dark:border-r-zinc-800',
      labelBg: 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/30'
    },
    2: {
      border: 'border-l-4 border-l-purple-500 dark:border-l-purple-400 border-y-zinc-200 border-r-zinc-200 dark:border-y-zinc-800 dark:border-r-zinc-800',
      labelBg: 'bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-900/30'
    },
    [-1]: {
      border: 'border-l-4 border-l-amber-500 dark:border-l-amber-400 border-y-zinc-200 border-r-zinc-200 dark:border-y-zinc-800 dark:border-r-zinc-800',
      labelBg: 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30'
    }
  }

  const accent = LEVEL_ACCENTS[level] || LEVEL_ACCENTS[0]

  const codeBlockRegex = /^```(\w+)\n([a-z]*[\s\S]*?)\n```/gm
  for (const match of markdown.matchAll(codeBlockRegex)) {
    let lang = match[1]
    const isPrismLanguageLoaded = Object.keys(Prism.languages).filter(id => typeof Prism.languages[id] === 'object').includes(lang)
    if (!isPrismLanguageLoaded) {
      try {
        const component = `prismjs/components/prism-${lang}.js`
        await import(component)
      } catch (error) {
        if (error instanceof Error && error.code === 'ERR_MODULE_NOT_FOUND') {
          lang = 'txt'
        } else {
          throw error
        }
      }
    }
    const code = Prism.highlight(match[2], Prism.languages[lang], lang)
    const langName = lang.toUpperCase()

    const block = `
<section class="code-section-wrapper my-12 rounded-2xl overflow-hidden bg-white dark:bg-[#070a13] shadow-md border border-zinc-200 dark:border-zinc-850/80 transition-all hover:shadow-lg ${accent.border}">
  <div class="flex items-center justify-between px-6 py-3.5 bg-zinc-50/50 dark:bg-[#0d111d]/50 border-b border-zinc-200 dark:border-zinc-800/80">
    <div class="flex items-center gap-3">
      <div class="flex gap-2">
        <div class="w-3 h-3 rounded-full bg-rose-400/80"></div>
        <div class="w-3 h-3 rounded-full bg-amber-400/80"></div>
        <div class="w-3 h-3 rounded-full bg-emerald-400/80"></div>
      </div>
      <span class="text-[11px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 ml-2">${langName}</span>
      <span class="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${accent.labelBg}">CÓDIGO</span>
    </div>
    <button class="copy-button flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0d111d] border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm active:scale-95">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
      <span class="text-[11px] font-bold uppercase tracking-wide label">Copiar</span>
    </button>
  </div>
  <pre class="language-${lang}"><code class="language-${lang}">${code}</code></pre>
</section>
`
    markdown = markdown.replace(match[0], block)
  }
  return markdown
}

async function compileContent() {
  console.log('Iniciando compilación de contenido modular directamente desde README.md...')
  const readmeExists = await fs.pathExists('./README.md')
  if (!readmeExists) {
    console.error('El archivo README.md no existe en el directorio raíz.')
    return
  }

  const readmeContent = await fs.readFile('./README.md', 'utf-8')
  const lines = readmeContent.split('\n')

  const index = []
  const counter = { total: 0 }
  const promises = []

  let currentLevel = 0
  let currentQuestion = null
  const parsedQuestions = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.startsWith('### ')) {
      const levelStr = line.replace('### ', '').trim().toLowerCase()
      if (levelStr.includes('principiante')) {
        currentLevel = 0
      } else if (levelStr.includes('intermedio')) {
        currentLevel = 1
      } else if (levelStr.includes('experto')) {
        currentLevel = 2
      } else if (levelStr.includes('errores')) {
        currentLevel = -1
      }
    } else if (line.startsWith('#### ')) {
      if (currentQuestion) {
        parsedQuestions.push(currentQuestion)
      }
      const title = line.replace('#### ', '').trim()
      currentQuestion = {
        title,
        level: currentLevel,
        bodyLines: []
      }
    } else if (currentQuestion) {
      currentQuestion.bodyLines.push(line)
    }
  }
  if (currentQuestion) {
    parsedQuestions.push(currentQuestion)
  }

  for (const question of parsedQuestions) {
    const { title, level, bodyLines } = question
    const slug = slugify(title)

    // Add to main listing index
    index.push({
      id: slug,
      text: title,
      level: level
    })

    counter.total++

    // Process compile promise
    const processPromise = (async () => {
      let bodyMarkdown = bodyLines.join('\n').trim()
      let cleanedMarkdown = bodyMarkdown
        .replaceAll('**[⬆ Volver a índice](#índice)**', '')
        .replaceAll('](#', '](/')
        .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, '$1') // Strip all external links, keeping only text

      // Add code syntax highlighting
      cleanedMarkdown = await addCodeHighlight(cleanedMarkdown, level)

      // Parse to tokens for metadata
      const tokens = marked.lexer(cleanedMarkdown)
      const { summary, keyConcepts, quiz } = extractMetadata(tokens, title)

      // Compile markdown body to HTML
      let htmlContent = marked.parser(tokens)

      // Clean HTML heading tags
      htmlContent = htmlContent
        .replace(/<h4 /g, '<h1 ')
        .replace(/<\/h4/g, '</h1')
        .replace(/<hr>/g, '')

      // Write the single JSON file to public/content/
      await fs.outputJSON(`./public/content/${slug}.json`, {
        id: slug,
        level: level,
        title: title,
        content: htmlContent,
        summary: summary,
        keyConcepts: keyConcepts,
        quiz: quiz
      })
    })()

    promises.push(processPromise)
  }

  // Wait for all compilations to finish
  await Promise.all(promises)

  // Write counter.json and index.json
  await fs.outputJSON('./public/content/counter.json', counter)
  
  // Sort index by level order
  const levelOrder = [0, 1, 2, -1]
  index.sort((a, b) => {
    if (a.level !== b.level) {
      return levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level)
    }
    return a.text.localeCompare(b.text)
  })

  await fs.outputJSON('./public/content/index.json', index)
  
  console.log('¡Compilación de archivos JSON completada exitosamente!')
  console.log(`Total de preguntas compiladas: ${counter.total}`)
}

compileContent().catch(console.error)
