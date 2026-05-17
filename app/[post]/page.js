import { fetchPost, listPosts } from '@/shared/lib/posts.js'
import { CornellTemplate } from '@/app_views/post/ui/CornellTemplate'
import './HighlightCode.css'

export const runtime = 'edge'

export async function generateStaticParams () {
  return listPosts()
}

export async function generateMetadata ({ params: { post } }) {
  console.log('generateMetadata received post param:', post)
  try {
    const { title, content } = await fetchPost(post)
    return {
      title,
      description: content,
      ogImage: 'https://reactjs.wiki/og.png'
    }
  } catch (err) {
    console.error('generateMetadata error fetching post:', post, err)
    return { title: 'Pregunta' }
  }
}

export default async function Post ({ params }) {
  const { post } = params
  console.log('Post component received post param:', post)
  const postData = await fetchPost(post)

  return <CornellTemplate post={postData} />
}
