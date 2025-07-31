'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function BoutonNewsLetter({ className = "" }) {
  return (
    <Link 
      href="/abonnement"
      className={`inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-lg font-opensans font-medium transition-all duration-300 hover:bg-secondary-600 hover:scale-105 hover:shadow-lg ${className}`}
    >
      <Mail className="h-5 w-5" />
      S'abonner à la newsletter
    </Link>
  );
}