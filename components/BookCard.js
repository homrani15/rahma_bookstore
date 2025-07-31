import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Eye } from 'lucide-react';

export default function BookCard({ book }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group animate-fade-in">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={book.image}
          alt={book.titre}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
        <Link 
          href={`/catalogue/${book.id}`}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Eye className="h-8 w-8 text-white bg-primary/80 p-2 rounded-full" />
        </Link>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-inter font-semibold text-gray-900 line-clamp-2 flex-1">
            {book.titre}
          </h3>
          <span className="text-sm bg-secondary/20 text-secondary px-2 py-1 rounded-full font-opensans ml-2">
            {book.genre}
          </span>
        </div>
        
        <p className="text-gray-600 font-opensans mb-3">
          par {book.auteur}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            {book.prix}€
          </span>
          <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-300 flex items-center gap-2 font-opensans">
            <ShoppingCart className="h-4 w-4" />
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}