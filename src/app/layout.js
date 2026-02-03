import './globals.css';
import Link from 'next/link';
import { ThemeProvider } from '@/components/ThemeProvider';
import ThemeToggle from '@/components/ThemeToggle';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata = {
  title: {
    default: 'My Blog Platform',
    template: '%s | My Blog Platform',
  },
  description: 'A modern blog platform built with Next.js and Markdown. Featuring SSG, SEO optimization, and syntax highlighting.',
  keywords: ['blog', 'nextjs', 'markdown', 'web development', 'programming'],
  authors: [{ name: 'John Doe' }],
  openGraph: {
    title: 'My Blog Platform',
    description: 'A modern blog platform built with Next.js and Markdown.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My Blog Platform',
    description: 'A modern blog platform built with Next.js and Markdown.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 dark:bg-black transition-colors">
        <ThemeProvider>
          {/* Navigation */}
          <nav className="bg-white dark:bg-black shadow-sm border-b border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-4 max-w-5xl">
              <div className="flex items-center justify-between h-16">
                <Link 
                  href="/" 
                  className="text-xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Postcraft
                </Link>
                <div className="flex items-center gap-4 sm:gap-6">
                  <Link 
                    href="/" 
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Home
                  </Link>
                  <Link 
                    href="/blog" 
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Blog
                  </Link>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </nav>

          {/* Main content */}
          <main>{children}</main>

          {/* Footer */}
          <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 mt-16">
            <div className="container mx-auto px-4 py-8 max-w-5xl text-center text-gray-600 dark:text-gray-400">
              <p>© {new Date().getFullYear()} Postcraft. Built with Next.js.</p>
            </div>
          </footer>

          {/* Scroll to top button */}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}