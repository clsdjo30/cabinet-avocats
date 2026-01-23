import { SiteConfig } from '../types/cms'

export const siteConfig: SiteConfig = {
  name: 'Carpensier Avocats',
  baseline: 'Cabinet fiscal à Paris Madeleine',
  navigation: [
    { label: 'Accueil', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Contact', href: '/contact' },
  ],
  socials: [
    { platform: 'Instagram', href: 'https://www.instagram.com/sultanavocats/' },
    { platform: 'LinkedIn', href: 'https://www.linkedin.com/in/david-sultan-34082844/' },
  ],
  contact: {
    address: "123 rue de l'Eixample, 75000 Paris",
    phone: '+33 1 23 45 67 89',
    email: 'contact@cabinet-ficti.tes',
    hours: 'Du lundi au vendredi, 9h00 — 19h30',
  },
  hero: {
    kicker: 'Fiscalité stratégique',
    title: 'Avocat fiscaliste à Paris',
    subtitle: 'Conseil et contentieux pour entreprises, investisseurs et particuliers.',
    description:
      'Le cabinet Carpensier Avocats défend vos intérêts fiscaux : contrôles, rectifications, structurations patrimoniales et opérations d’investissement.',
    primaryAction: { label: 'Demander un rendez-vous', href: '/contact' },
    secondaryAction: { label: 'Voir les expertises', href: '/services' },
    stats: [
      { label: 'Dossiers fiscaux pilotés/an', value: '120+' },
      { label: 'Conférences & capsules', value: '40+' },
      { label: 'Abonnés Instagram', value: '8 500+' },
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  about: {
    title: 'Un cabinet fondé par Maître Julien Carpensier, dédié au droit fiscal et des sociétés',
    description:
      'Diplômé de Paris-Dauphine et de la Sorbonne, Maître Julien Carpensier accompagne TPE/PME, dirigeants et investisseurs, du conseil à la défense en contentieux fiscal.',
    highlights: [
      {
        title: 'Communication continue',
        detail: 'Points réguliers et pédagogie pour éclairer chaque décision.',
      },
      {
        title: 'Solutions amiables',
        detail: 'Recherche prioritaire d’accords avec l’administration pour réduire les délais et l’anxiété.',
      },
      {
        title: 'Diagnostic sur mesure',
        detail: 'Cartographie des risques, des montants et des objectifs avant toute mission.',
      },
    ],
    expertise: [
      'Contrôle fiscal & propositions de rectification',
      'Fiscalité internationale',
      'Holding & SCI',
      'Contentieux des entreprises',
    ],
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
  },
  showcase: [
    {
      title: 'Contrôles fiscaux sécurisés',
      detail: 'Analyse des procédures, rédaction des réponses et négociation des transactions.',
      metric: '80% de dossiers clôturés à l’amiable',
    },
    {
      title: 'Investissements structurés',
      detail: 'Montage de holdings, SCI et pactes pour sécuriser vos actifs immobiliers.',
      metric: '150 véhicules accompagnés',
    },
    {
      title: 'Veille et pédagogie',
      detail: 'Conférences, FAQ et capsules vidéo pour vulgariser le droit fiscal.',
      metric: '8 500+ membres de communauté',
    },
  ],
  serviceCta: {
    title: 'Demande d’information ou de devis',
    description:
      'Exposez votre situation fiscale, nous préparons une feuille de route claire sous 48h et coordonnons les intervenants nécessaires.',
    primaryLabel: 'Planifier un échange',
    secondaryLabel: 'Télécharger la plaquette',
  },
  footerNote: '© ' + new Date().getFullYear() + ' Sultan Avocats — Fiscalité Paris Madeleine.',
}
