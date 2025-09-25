import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX'
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ff5722" />

        {/* Default SEO */}
        <meta name="description" content="Playdate Gear 🚀 | Fun, Kids, Essentials" />
        <meta property="og:title" content="Playdate Gear 🚀" />
        <meta property="og:description" content="Fun, Kids, Essentials" />
        <meta property="og:image" content="/social-preview.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Playdate Gear 🚀" />
        <meta name="twitter:description" content="Fun, Kids, Essentials" />
        <meta name="twitter:image" content="/social-preview.png" />

        {/* GA4 Placeholder or ENV */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}></script>
        <script dangerouslySetInnerHTML={{__html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
