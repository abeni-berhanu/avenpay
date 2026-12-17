import { Html, Head, Main, NextScript } from 'next/document';

const themeScript = "try{var t=localStorage.getItem('avenpay-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}";

export default function Document() {
  return (
    <Html lang="en" data-theme="dark">
      <Head>
        <meta name="theme-color" content="#070C18" />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230A1A33'/%3E%3Cpath d='M20 80V48a30 30 0 0 1 60 0v32' stroke='%23108981' stroke-width='14' fill='none'/%3E%3C/svg%3E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Sora:wght@600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
