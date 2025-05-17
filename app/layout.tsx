import { Inter } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'
import 'antd/dist/reset.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'PopoTopia',
  description: 'Character Customization Platform',
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
