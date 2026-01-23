import { PracticeArea } from '../types/cms'

export const practiceAreas: PracticeArea[] = [
  {
    id: 'controle-fiscal',
    title: 'Contrôle & contentieux fiscal',
    summary: 'Assistance du premier avis de vérification jusqu’à la transaction.',
    icon: 'gavel',
    features: [
      'Audit des pièces et des méthodes de l’administration',
      'Rédaction de la réponse à la proposition de rectification',
      'Négociation d’une transaction ou saisine des juridictions',
    ],
  },
  {
    id: 'fiscalite-internationale',
    title: 'Fiscalité internationale',
    summary: 'Anticipation des risques multi-juridictionnels et expatriation.',
    icon: 'shield',
    features: [
      'Analyse des conventions fiscales et résidence',
      'Assistance déclarative pour actifs à l’étranger',
      'Contentieux TVA / douanes dans l’UE',
    ],
  },
  {
    id: 'patrimoine',
    title: 'Structuration patrimoniale',
    summary: 'SCI, holding et pactes pour protéger patrimoine et transmission.',
    icon: 'briefcase',
    features: [
      'Création de holdings et conventions intragroupes',
      'Optimisation de la fiscalité immobilière (SCI, LMNP, LMP)',
      'Accompagnement donations et pactes Dutreil',
    ],
  },
  {
    id: 'investissements',
    title: 'Investissements & entreprises',
    summary: 'Conseil juridique des fondateurs, de la création à la crise.',
    icon: 'scale',
    features: [
      'Choix de la structure (SAS, SARL, SCI…)',
      'Pactes d’associés et gouvernance',
      'Procédures de sauvegarde, redressement, liquidation',
    ],
  },
]
