'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-red-300 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo et nom */}
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-primary" />
            <Link href="/" className="text-2xl font-inter font-bold text-gray-900 hover:text-primary transition-colors duration-300">
              Rahma-BOOKSTORE
            </Link>
          </div>

          {/* Menu desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="font-opensans text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-primary/10"
            >
              Accueil
            </Link>
            <Link 
              href="/catalogue" 
              className="font-opensans text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-primary/10"
            >
              Catalogue
            </Link>
            <Link 
              href="/abonnement" 
              className="font-opensans text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-primary/10"
            >
              Abonnement
            </Link>
          </div>

          {/* Bouton menu mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-primary p-2 rounded-md"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden animate-slide-in">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-400 border-t">
              <Link 
                href="/" 
                className="font-opensans text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link 
                href="/catalogue" 
                className="font-opensans text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Catalogue
              </Link>
              <Link 
                href="/abonnement" 
                className="font-opensans text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Abonnement
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}