import Image from 'next/image';
import { ShoppingCart, ArrowLeft, Star } from 'lucide-react';
import Link from 'next/link';

export default function BookDetailsCard({ book }) {
  if (!book) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Livre non trouvé.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden animate-fade-in">
      <div className="md:flex">
        <div className="md:w-1/2">
          <div className="relative h-96 md:h-full">
            <Image
              src={book.image}
              alt={book.titre}
              fill
              className="object-cover"
            />
          </div>
        </div>
        
        <div className="md:w-1/2 p-8">
          <Link 
            href="/catalogue"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-700 mb-6 font-opensans transition-colors duration-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au catalogue
          </Link>
          
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-3xl font-inter font-bold text-gray-900 flex-1">
              {book.titre}
            </h1>
            <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-opensans ml-4">
              {book.genre}
            </span>
          </div>
          
          <p className="text-xl text-gray-600 font-opensans mb-4">
            par {book.auteur}
          </p>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="text-gray-500 font-opensans">(4.8/5)</span>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-inter font-semibold text-gray-900 mb-2">Résumé</h3>
            <p className="text-gray-700 font-merriweather leading-relaxed">
              {book.résumé}
            </p>
          </div>
          
          <div className="flex items-center justify-between border-t pt-6">
            <div>
              <span className="text-3xl font-bold text-primary">
                {book.prix}€
              </span>
              <p className="text-sm text-gray-500 font-opensans">
                Livraison gratuite dès 25€
              </p>
            </div>
            <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-all duration-300 hover:scale-105 flex items-center gap-2 font-opensans font-medium">
              <ShoppingCart className="h-5 w-5" />
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}