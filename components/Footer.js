import Link from 'next/link';
import BoutonNewsLetter from './BoutonNewsLetter';
import { BookOpen, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-inter font-bold">RAHMA-BOOKSTORE</h3>
            </div>
            <p className="text-gray-300 mb-6 font-merriweather">
              Votre librairie en ligne de confiance. Découvrez, commandez et explorez des milliers de livres dans tous les genres.
            </p>
            <BoutonNewsLetter />
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-inter font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary transition-colors duration-300 font-opensans">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="text-gray-300 hover:text-primary transition-colors duration-300 font-opensans">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/abonnement" className="text-gray-300 hover:text-primary transition-colors duration-300 font-opensans">
                  Abonnement
                </Link>
              </li>
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h4 className="text-lg font-inter font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors duration-300">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors duration-300">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors duration-300">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border--700 mt-8 pt-8 text-center">
          <p className="text-red-300 font-opensans">
            RAHMA-BOOKSTORE © 2025. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}