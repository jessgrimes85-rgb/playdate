import { useRouter } from 'next/router'
import Head from 'next/head'

const posts = {
  'playdate-tips': {
    title: 'Top 5 Tips for a Successful Playdate',
    content: 'Playdates are a wonderful way for kids to learn, share, and grow together. Start with clear planning, involve parents, keep activities balanced, provide healthy snacks, and always have a backup plan.'
  },
  'healthy-snacks': {
    title: 'Healthy Snack Ideas for Playdates',
    content: 'Snacks are essential for playdates! Here are some quick, healthy, and fun options: fruit kabobs, veggie sticks with hummus, mini sandwiches, yogurt parfaits, and homemade muffins.'
  }
}

export default function BlogPost() {
  const router = useRouter()
  const { slug } = router.query
  const post = posts[slug]

  if (!post) return <p>Post not found</p>

  const description = post.content.substring(0, 150)

  return (
    <>
      <Head>
        <title>{post.title} | Playdate Blog</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="/social-preview.png" />
      </Head>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p>{post.content}</p>
      </div>
    </>
  )
}
