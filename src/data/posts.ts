import { BlogPost } from '../types/cms'

export const posts: BlogPost[] = [
  {
    id: 'post-controle',
    title: 'Contrôle fiscal : que faire ?',
    category: 'Fiscalité',
    excerpt:
      'Méthodologie, délais de réponse et stratégies amiables pour réduire l’impact d’une proposition de rectification.',
    date: '12 mars 2024',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'post-holding',
    title: 'Quels avantages pour la holding familiale ?',
    category: 'Investissements',
    excerpt:
      'Holding animatrice, remontée de dividendes, transmission : les bonnes pratiques que nous présentons en conférence.',
    date: '28 février 2024',
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'post-fiscalite-internationale',
    title: 'Fiscalité internationale et mobilité des dirigeants',
    category: 'Entreprises',
    excerpt:
      'Résidence fiscale, conventions bilatérales et obligations déclaratives : nos repères pour rester conforme.',
    date: '08 février 2024',
    image: 'https://images.unsplash.com/photo-1473186505569-9c61870c11f9?auto=format&fit=crop&w=600&q=80',
  },
]
