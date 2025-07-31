import Link from 'next/link';
import BoutonNewsLetter from '@/components/BoutonNewsLetter';
import { BookOpen, Truck, Shield, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Section Hero */}
      <section className="bg-gradient-to-br from-secondary/50 via-white to-secondary/90 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-inter font-bold text-gray-900 mb-6 animate-fade-in">
            Votre Bibliothèque
            <span className="block text-primary">En Ligne</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto font-merriweather leading-relaxed animate-fade-in">
            Découvrez, commandez et explorez des milliers de livres dans tous les genres. 
            De la littérature classique aux dernières nouveautés, trouvez votre prochaine lecture préférée.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in">
            <Link 
              href="/catalogue"
              className="bg-primary text-white px-8 py-4 rounded-lg font-opensans font-medium text-lg transition-all duration-300 hover:bg-primary-700 hover:scale-105 hover:shadow-lg flex items-center gap-3"
            >
              <BookOpen className="h-6 w-6" />
              Voir le catalogue
            </Link>
            <BoutonNewsLetter />
          </div>
        </div>
      </section>

      

     
    </div>
  );
}