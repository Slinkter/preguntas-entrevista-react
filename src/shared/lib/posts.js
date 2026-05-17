import { cache } from 'react'
import posts from '../../../public/content/index.json'

// Pre-build index lookup map for constant-time index search O(1)
let postIndexMap = null
const getPostIndexMap = () => {
  if (!postIndexMap) {
    postIndexMap = new Map()
    for (let i = 0; i < posts.length; i++) {
      postIndexMap.set(posts[i].id, i)
    }
  }
  return postIndexMap
}

export const readIndex = async () => {
  return posts
}

export const fetchPost = cache(async (slug) => {
  const posts = await readIndex()

  const post = await import(`../../../public/content/${slug}.json`)
  const { content, level, title, id, summary, keyConcepts, quiz } = post

  const indexMap = getPostIndexMap()
  const currentIndex = indexMap.has(id) ? indexMap.get(id) : -1
  const prev = currentIndex > 0 ? posts[currentIndex - 1] : null
  const next = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null

  return { content, level, title, prev, next, id, summary, keyConcepts, quiz }
})

export const listPosts = async () => {
  const posts = await readIndex()
  return posts.map(post => ({ post: post.id }))
}
