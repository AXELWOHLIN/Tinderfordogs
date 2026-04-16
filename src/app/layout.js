import './globals.css';

export const metadata = {
  title: 'BuildForge — The Operating System for Construction',
  description:
    'BuildForge unifies project controls, field operations, and financials for the world\'s most ambitious builders. Close RFIs in days. Forecast margin in real time. Ship the build.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-display bg-steel-900 text-steel-100 antialiased">
        {children}
      </body>
    </html>
  );
}
