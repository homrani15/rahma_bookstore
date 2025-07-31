'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { books } from '@/data/books';
import Image from 'next/image';

export default function BookCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredBooks = books.slice(0, 4);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === featuredBooks.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [featuredBooks.length]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? featuredBooks.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === featuredBooks.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div className="relative bg-gradient-to-r from-primary/10 to-secondary/10 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
        
        <div className="relative overflow-hidden rounded-xl  shadow-2xl">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {featuredBooks.map((book) => (
              <div key={book.id} className="w-full flex-shrink-0">
                <div className="flex flex-col md:flex-row items-center p-8 min-h-[400px]">
                  <div className="md:w-1/3 mb-6 md:mb-0">
                    <div className="relative w-48 h-64 mx-auto">
                      <Image
                        src={book.image}
                        alt={book.titre}
                        fill
                        className="object-cover rounded-lg shadow-lg"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3 md:pl-8 text-center md:text-left">
                    <h3 className="text-2xl font-inter font-bold text-gray-900 mb-2">
                      {book.titre}
                    </h3>
                    <p className="text-lg text-gray-600 mb-2 font-opensans">
                      par {book.auteur}
                    </p>
                    <p className="text-gray-700 mb-4 font-merriweather leading-relaxed">
                      {book.résumé}
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-4">
                      <span className="text-2xl font-bold text-primary">
                        {book.prix}€
                      </span>
                      <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-opensans">
                        {book.genre}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Boutons de navigation */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Indicateurs */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {featuredBooks.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}