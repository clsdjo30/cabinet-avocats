import Section from '../components/layout/Section'
import PracticeAreas from '../components/blocks/PracticeAreas'
import CTA from '../components/blocks/CTA'
import SEO from '../components/layout/SEO'
import { practiceAreas } from '../data/services'
import { siteConfig } from '../data/site'
import Card from '../components/ui/Card'
import Icon from '../components/ui/Icon'
import { IconName } from '../types/cms'

export default function ServicesPage() {
  return (
    <>
      <SEO title="Services" description="Nos expertises juridiques pour sécuriser vos projets." />
      <Section
        kicker="Accompagnement"
        title="Fiscalité : conseil, contrôle et contentieux"
        description="Chaque mission démarre par un briefing détaillé : analyse de la procédure, cartographie des risques et feuille de route validée avec vous."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {serviceHighlights.map((item) => (
            <Card key={item.title} className="space-y-3">
              <span className="inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <p className="text-lg font-semibold text-primary">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.detail}</p>
            </Card>
          ))}
        </div>
      </Section>
      <PracticeAreas areas={practiceAreas} />
      <CTA data={siteConfig.serviceCta} />
    </>
  )
}

const serviceHighlights: { icon: IconName; title: string; detail: string }[] = [
  {
    icon: 'book',
    title: 'Communication continue',
    detail: 'Points d’étape fréquents, comptes rendus écrits et validation systématique des actes.',
  },
  {
    icon: 'scale',
    title: 'Solutions amiables',
    detail: 'Recherche prioritaire d’accords avec l’administration pour réduire coûts et délais.',
  },
  {
    icon: 'arrow-up-right',
    title: 'Diagnostic sur mesure',
    detail: 'Analyse des montants, des chances de succès et des options avant lancement.',
  },
]
