import './globals.css'
import Providers from './providers'

export const metadata = {
  title: 'Next.js Full-Stack (App Router)',
  description: 'Example app with NextAuth, Prisma and Tailwind'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
