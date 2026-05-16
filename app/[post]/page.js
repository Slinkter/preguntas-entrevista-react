import { fetchPost, listPosts } from '@/shared/lib/posts.js'
import { CornellTemplate } from '@/app_views/post/ui/CornellTemplate'
import './HighlightCode.css'

export const runtime = 'edge'

export async function generateStaticParams () {
  return listPosts()
}

export async function generateMetadata ({ params: { post } }) {
  const { title, content } = await fetchPost(post)

  return {
    title,
    description: content,
    ogImage: 'https://reactjs.wiki/og.png'
  }
}

export default async function Post ({ params }) {
  const { post } = params
  const postData = await fetchPost(post)

  return <CornellTemplate post={postData} />
}
