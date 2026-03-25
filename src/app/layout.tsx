import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pawluxe Interiors | Luxury Dog Shop Interior Design',
  description: 'Premium interior design for dog shops, grooming salons, and pet care facilities. Where elegance meets the art of pet care.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}