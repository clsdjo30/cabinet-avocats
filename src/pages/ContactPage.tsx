import Section from '../components/layout/Section'
import ContactForm from '../components/blocks/ContactForm'
import SEO from '../components/layout/SEO'
import { siteConfig } from '../data/site'
import Card from '../components/ui/Card'
import Icon from '../components/ui/Icon'
import { IconName } from '../types/cms'

export default function ContactPage() {
  const { contact } = siteConfig

  return (
    <>
      <SEO title="Contact" description="Planifiez un échange confidentiel avec le cabinet." />
      <Section
        kicker="Disponibilité"
        title="Nous répondrons en moins de 24 heures ouvrées"
        description="Privilégiez l’appel direct pour les situations urgentes : une avocate référente reste joignable en permanence."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {contactHighlights(contact).map((item) => (
            <Card key={item.title} className="space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Icon name={item.icon} className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-wide">{item.title}</p>
              </div>
              <p className="text-base text-muted-foreground">{item.value}</p>
            </Card>
          ))}
        </div>
      </Section>
      <ContactForm />
    </>
  )
}

function contactHighlights(contact: typeof siteConfig.contact) {
  return [
    { icon: 'phone' as IconName, title: 'Téléphone', value: contact.phone },
    { icon: 'mail' as IconName, title: 'Email', value: contact.email },
    { icon: 'map' as IconName, title: 'Adresse', value: contact.address },
    { icon: 'clock' as IconName, title: 'Horaires', value: contact.hours },
  ]
}
