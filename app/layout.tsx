import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shri Ram M R | Backend Software Engineer',
  description:
    'Backend & Full Stack Software Engineer specializing in distributed systems, real-time applications, and scalable architecture. Open to opportunities at Microsoft, Google, Amazon, and top product companies.',
  generator: 'v0.app',
  keywords: [
    'Backend Engineer',
    'Full Stack Developer',
    'Java',
    'Spring Boot',
    'Node.js',
    'PostgreSQL',
    'Software Engineer',
  ],
  authors: [{ name: 'Shri Ram M R', url: 'https://github.com/shri-ram8' }],
  openGraph: {
    title: 'Shri Ram M R | Backend Software Engineer',
    description: 'Backend & Full Stack Software Engineer | Distributed Systems | Real-time Applications',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#0a0e27' }],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shri Ram M R',
    jobTitle: 'Backend Software Engineer',
    url: 'https://shriram.dev',
    sameAs: [
      'https://github.com/shri-ram8',
      'https://linkedin.com/in/shri-ram-m-r',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Docker',
      'React',
      'TypeScript',
    ],
  }

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
