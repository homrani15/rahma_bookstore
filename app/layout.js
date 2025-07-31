import './globals.css';
import { Inter, Open_Sans, Merriweather } from 'next/font/google';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import BookCarousel from '@/components/BookCarousel';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const openSans = Open_Sans({ 
  subsets: ['latin'],
  variable: '--font-opensans',
});

const merriweather = Merriweather({ 
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-merriweather',
});

export const metadata = {
  title: 'BOOKSTORE – Votre bibliothèque en ligne',
  description: 'Découvrez, commandez et explorez des milliers de livres dans tous les genres.',
  keywords: 'livres, librairie, boutique en ligne, lecture',
  authors: [{ name: 'BOOKSTORE' }],
  openGraph: {
    title: 'BOOKSTORE – Votre bibliothèque en ligne',
    description: 'Découvrez, commandez et explorez des milliers de livres dans tous les genres.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${openSans.variable} ${merriweather.variable} font-merriweather antialiased`}>
        <div className="min-h-screen flex flex-col">
          <NavBar />
          <BookCarousel />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}