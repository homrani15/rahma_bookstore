import { books } from '@/data/books';
import BookDetailsCard from '@/components/BookDetailsCard';
import { notFound } from 'next/navigation';

// Génération des métadonnées dynamiques
export async function generateMetadata({ params }) {
  const book = books.find(b => b.id === parseInt(params.id));
  
  if (!book) {
    return {
      title: 'Livre non trouvé - BOOKSTORE',
    };
  }

  return {
    title: `${book.titre} par ${book.auteur} - BOOKSTORE`,
    description: book.résumé,
    openGraph: {
      title: `${book.titre} par ${book.auteur}`,
      description: book.résumé,
      images: [book.image],
    },
  };
}

// Génération des chemins statiques
export async function generateStaticParams() {
  return books.map((book) => ({
    id: book.id.toString(),
  }));
}

export default function BookDetails({ params }) {
  const book = books.find(b => b.id === parseInt(params.id));

  if (!book) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BookDetailsCard book={book} />
      </div>
    </div>
  );
}