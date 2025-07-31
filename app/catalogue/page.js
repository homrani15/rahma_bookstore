'use client';

import { useState, useMemo } from 'react';
import { books, getUniqueGenres, getUniqueAuthors } from '@/data/books';
import BookList from '@/components/BookList';
import { Search, Filter } from 'lucide-react';

export default function Catalogue() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedAuthor, setSelectedAuthor] = useState('');

  const genres = getUniqueGenres();
  const authors = getUniqueAuthors();

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = book.titre.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === '' || book.genre === selectedGenre;
      const matchesAuthor = selectedAuthor === '' || book.auteur === selectedAuthor;
      
      return matchesSearch && matchesGenre && matchesAuthor;
    });
  }, [searchTerm, selectedGenre, selectedAuthor]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedGenre('');
    setSelectedAuthor('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-inter font-bold text-gray-900 mb-4">
            Notre Catalogue
          </h1>
          <p className="text-xl text-gray-600 font-merriweather">
            Découvrez notre collection de {books.length} livres exceptionnels
          </p>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-inter font-semibold text-gray-900">
              Filtres de recherche
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Recherche par titre */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher par titre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-opensans"
              />
            </div>

            {/* Filtre par genre */}
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-opensans"
            >
              <option value="">Tous les genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>

            {/* Filtre par auteur */}
            <select
              value={selectedAuthor}
              onChange={(e) => setSelectedAuthor(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-opensans"
            >
              <option value="">Tous les auteurs</option>
              {authors.map(author => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>

            {/* Bouton reset */}
            <button
              onClick={resetFilters}
              className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors duration-300 font-opensans"
            >
              Réinitialiser
            </button>
          </div>

          <div className="mt-4 text-sm text-gray-600 font-opensans">
            {filteredBooks.length} livre{filteredBooks.length > 1 ? 's' : ''} trouvé{filteredBooks.length > 1 ? 's' : ''}
          </div>
        </div>

        {/* Liste des livres */}
        <BookList books={filteredBooks} />
      </div>
    </div>
  );
}