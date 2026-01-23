import Section from '../layout/Section'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { siteConfig } from '../../data/site'

export default function ContactForm() {
  const { contact } = siteConfig

  return (
    <Section
      id="contact"
      kicker="Contact"
      title="Parlons de votre dossier"
      description="Décrivez brièvement votre situation, nous revenons vers vous sous 24h ouvrées."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <Card as="form" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-primary">Nom complet</label>
              <input type="text" className="w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="Camille Durand" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-primary">Société</label>
              <input type="text" className="w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="Atelier D." />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-primary">Email</label>
              <input type="email" className="w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="vous@entreprise.fr" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-primary">Téléphone</label>
              <input type="tel" className="w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="+33 6 01 02 03 04" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Vos besoins</label>
            <textarea className="min-h-[140px] w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="Expliquez le contexte, les objectifs et votre timing..." />
          </div>
          <Button type="submit" className="w-full">Envoyer la demande</Button>
          <p className="text-xs text-muted-foreground">
            En soumettant ce formulaire, vous acceptez que vos données soient traitées pour répondre à votre demande.
          </p>
        </Card>

        <div className="space-y-6">
          <Card className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Coordonnées directes</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Icon name="phone" className="h-4 w-4 text-secondary" />
                <a href={`tel:${contact.phone}`} className="hover:text-primary">{contact.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="mail" className="h-4 w-4 text-secondary" />
                <a href={`mailto:${contact.email}`} className="hover:text-primary">{contact.email}</a>
              </p>
              <p className="flex items-start gap-2">
                <Icon name="map" className="mt-1 h-4 w-4 text-secondary" />
                <span>{contact.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-secondary" />
                <span>{contact.hours}</span>
              </p>
            </div>
          </Card>
          <Card className="space-y-3 bg-primary text-primary-foreground">
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">Rendez-vous express</p>
            <p className="text-2xl font-semibold">Créneaux disponibles dès 48h</p>
            <p className="text-sm text-primary-foreground/80">
              Nous nous déplaçons également sur site ou organisons une visio sécurisée selon votre préférence.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  )
}
