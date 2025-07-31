

export const books = [
  {
    id: 1,
    titre: "Le Petit Prince",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
    résumé: "L'histoire poétique d'un petit prince qui voyage de planète en planète.",
    auteur: "Antoine de Saint-Exupéry",
    prix: 12.99,
    genre: "Classique"
  },
  {
    id: 2,
    titre: "1984",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    résumé: "Dans une société totalitaire où Big Brother surveille chaque geste, Winston Smith travaille au ministère de la Vérité où il réécrit l'histoire. Mais quand il rencontre Julia, sa vie bascule.",
    auteur: "George Orwell",
    prix: 15.50,
    genre: "Science-Fiction"
  },
  {
    id: 3,
    titre: "Pride and Prejudice",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    résumé: "L'histoire d'Elizabeth Bennet et de Mr. Darcy, deux personnages que tout oppose mais qui vont apprendre à se connaître et s'aimer malgré leurs préjugés. Un classique de la littérature romantique anglaise.",
    auteur: "Jane Austen",
    prix: 13.75,
    genre: "Romance"
  },
  {
    id: 4,
    titre: "Dune",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop",
    résumé: "Sur la planète désertique d'Arrakis, Paul Atreides découvre son destin extraordinaire. Une épopée de science-fiction mêlant politique, religion et écologie dans un univers complexe et fascinant.",
    auteur: "Frank Herbert",
    prix: 18.99,
    genre: "Science-Fiction"
  },
  {
    id: 5,
    titre: "The Girl with the Dragon Tattoo",
    image: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=300&h=400&fit=crop",
    résumé: "Le journaliste Mikael Blomkvist s'associe à la mystérieuse Lisbeth Salander pour résoudre une disparition vieille de quarante ans. Un thriller captivant qui mêle enquête policière et critique sociale.",
    auteur: "Stieg Larsson",
    prix: 16.25,
    genre: "Thriller"
  },
  {
    id: 6,
    titre: "To Kill a Mockingbird",
    image: "https://www.pinterest.com/pin/62839357298369494/" ,
    résumé: "Dans l'Alabama des années 1930, Scout Finch raconte l'histoire de son père avocat qui défend un homme noir accusé à tort. Un roman poignant sur le racisme, la justice et l'innocence perdue.",
    auteur: "Harper Lee",
    prix: 14.50,
    genre: "Classique"
  },
  {
    id: 7,
    titre: "The Alchemist",
    image: "https://images.unsplash.com/photo-XXXXXXXXXXXX?w=300&h=400&fit=crop",

    résumé: "Santiago, un jeune berger andalou, part à la recherche d'un trésor près des pyramides d'Égypte. Un conte philosophique sur la réalisation de ses rêves et l'écoute de son cœur.",
    auteur: "Paulo Coelho",
    prix: 11.99,
    genre: "Développement Personnel"
  },
  {
    id: 8,
    titre: "Gone Girl",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    résumé: "Quand Amy Dunne disparaît le jour de son cinquième anniversaire de mariage, tous les soupçons se portent sur Nick, son mari. Un thriller psychologique retors qui explore les mensonges du couple.",
    auteur: "Gillian Flynn",
    prix: 17.80,
    genre: "Thriller"
  },
  {
    id: 9,
    titre: "Sapiens",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    résumé: "Une histoire de l'humanité qui retrace l'évolution d'Homo sapiens, de chasseur-cueilleur à maître du monde. Une réflexion fascinante sur notre espèce et son impact sur la planète.",
    auteur: "Yuval Noah Harari",
    prix: 22.50,
    genre: "Histoire"
  },
  {
    id: 10,
    titre: "The Handmaid's Tale",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
    résumé: "Dans une société théocratique où la fertilité est rare, Offred est contrainte de servir comme servante. Un roman dystopique glaçant sur l'oppression des femmes.",
    auteur: "Margaret Atwood",
    prix: 15.99,
    genre: "Science-Fiction"
  }
];

// Fonction utilitaire pour obtenir tous les genres uniques
export const getUniqueGenres = () => {
  return [...new Set(books.map(book => book.genre))].sort();
};

// Fonction utilitaire pour obtenir tous les auteurs uniques
export const getUniqueAuthors = () => {
  return [...new Set(books.map(book => book.auteur))].sort();
};