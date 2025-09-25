import Head from 'next/head'

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Playdate Gear</title>
        <meta name="description" content="Privacy Policy for Playdate Gear - cookies, analytics, and affiliate disclosure." />
      </Head>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p>At Playdate Gear, we use cookies and Google Analytics to improve your browsing experience. By continuing to use our site, you agree to this usage.</p>
        <p>We are a participant in the Amazon Services LLC Associates Program. This means we may earn a small commission when you purchase through our affiliate links, at no extra cost to you.</p>
      </div>
    </>
  )
}
