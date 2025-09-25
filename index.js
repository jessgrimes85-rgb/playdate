import Head from 'next/head'
import Link from 'next/link'

export default function Blog() {
  const posts = [
    { slug: 'playdate-tips', title: 'Top 5 Tips for a Successful Playdate', content: 'Playdates are a wonderful way for kids to learn, share, and grow together...' },
    { slug: 'healthy-snacks', title: 'Healthy Snack Ideas for Playdates', content: 'Snacks are essential for playdates! Here are some quick, healthy, and fun options...' }
  ]

  return (
    <>
      <Head>
        <title>Playdate Blog | Tips & Ideas</title>
        <meta name="description" content="Read our blog for playdate ideas, parenting tips, and fun activities for kids." />
      </Head>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Playdate Blog</h1>
        <ul className="space-y-4">
          {posts.map(post => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="text-orange-600 hover:underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
