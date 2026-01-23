import SplitFeature from '../components/blocks/SplitFeature'
import ShowcaseStrip from '../components/blocks/ShowcaseStrip'
import Testimonials from '../components/blocks/Testimonials'
import CTA from '../components/blocks/CTA'
import Section from '../components/layout/Section'
import SEO from '../components/layout/SEO'
import { siteConfig } from '../data/site'
import Card from '../components/ui/Card'
import Icon from '../components/ui/Icon'

export default function AboutPage() {
  return (
    <>
      <SEO title="À propos" description="Découvrez la vision et les valeurs du cabinet." />
      <SplitFeature data={siteConfig.about} />
      <Section
        kicker="Nos valeurs"
        title="Transparence, pédagogie, écoute active"
        description="Le cabinet Sultan Avocats construit chaque stratégie fiscale main dans la main avec ses clients."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Communication permanente',
              description: 'Chaque projet donne lieu à des échanges programmés et à la validation des actes par le client.',
            },
            {
              title: 'Choix amiables privilégiés',
              description: 'Lorsque c’est pertinent, nous transigeons avec l’administration pour limiter l’incertitude.',
            },
            {
              title: 'Solutions adaptées',
              description: 'Diagnostic précis des enjeux et feuille de mission sur mesure avant engagement.',
            },
          ].map((item) => (
            <Card key={item.title} className="space-y-3">
              <Icon name="check" className="h-5 w-5 text-secondary" />
              <p className="text-lg font-semibold text-primary">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>
      <ShowcaseStrip items={siteConfig.showcase} />
      <Testimonials />
      <CTA data={siteConfig.serviceCta} />
    </>
  )
}
