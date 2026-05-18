import { cache } from 'react'
import fs from 'fs-extra'
import path from 'path'
import indexData from '../../../../public/content/index.json'

// Pre-build index lookup map for constant-time index search O(1)
let postIndexMap = null
const getPostIndexMap = () => {
  if (!postIndexMap) {
    postIndexMap = new Map()
    for (let i = 0; i < indexData.length; i++) {
      postIndexMap.set(indexData[i].id, i)
    }
  }
  return postIndexMap
}

export const readIndex = async () => {
  return indexData
}

export const fetchPost = cache(async (slug) => {
  const posts = await readIndex()
  const filePath = path.join(process.cwd(), 'public', 'content', `${slug}.json`)

  try {
    const post = await fs.readJSON(filePath)
    const { content, level, title, id, summary, keyConcepts, quiz } = post

    const indexMap = getPostIndexMap()
    const currentIndex = indexMap.has(id) ? indexMap.get(id) : -1
    const prev = currentIndex > 0 ? posts[currentIndex - 1] : null
    const next = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null

    return { content, level, title, prev, next, id, summary, keyConcepts, quiz }
  } catch (error) {
    console.error(`Error loading post ${slug}:`, error)
    throw error
  }
})

export const listPosts = async () => {
  const posts = await readIndex()
  return posts.map(post => ({ post: post.id }))
}
