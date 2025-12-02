import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI UHI Mapping',
  description: 'Generated with BLACKBOX AI Builder',
}

// Small script to set initial theme before React hydrates
const setInitialTheme = `(function(){try{var d=localStorage.getItem('prefers-dark');if(d==='true'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){} })()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: setInitialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
