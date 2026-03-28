import './globals.css'

export const metadata = {
  title: 'PawSwipe | Tinder for Dogs - $1B Startup',
  description: 'The world\'s first AI-powered, blockchain-adjacent, quantum-ready dog matching platform. Valued at $1,000,000,000+.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-brand-dark text-white">
        {children}
      </body>
    </html>
  )
}
