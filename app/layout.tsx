import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sai Aryan Soma — AI/ML & Backend Software Engineer',
  description:
    'Portfolio of Sai Aryan Soma — AI/ML & Backend Software Engineer. Building financial analytics platforms, AI tools, and full-stack software.',
  keywords: ['Software Engineer', 'AI/ML Engineer', 'Backend Developer', 'FastAPI', 'React', 'Python', 'Machine Learning', 'Generative AI'],
  authors: [{ name: 'Sai Aryan Soma' }],
  openGraph: {
    title: 'Sai Aryan Soma — AI/ML & Backend Software Engineer',
    description: 'Building financial analytics platforms, AI tools, and full-stack software.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (stored === 'dark' || (!stored && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}
