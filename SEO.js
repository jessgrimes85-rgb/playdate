import Head from 'next/head'

export default function SEO({ title, description }) {
  return (
    <Head>
      <title>{title} | Playdate Gear</title>
      <meta name='description' content={description} />
    </Head>
  )
}