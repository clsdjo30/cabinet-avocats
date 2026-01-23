import { Link } from 'react-router-dom'
import Container from './Container'
import Icon from '../ui/Icon'
import { siteConfig } from '../../data/site'

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-semibold text-primary">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.baseline}</p>
          <p className="mt-4 text-sm text-muted-foreground">{siteConfig.contact.hours}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Navigation</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-primary" to={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Coordonnées</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Icon name="map" className="mt-0.5 h-4 w-4" />
              <span>{siteConfig.contact.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="phone" className="h-4 w-4" />
              <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-primary">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="mail" className="h-4 w-4" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-primary">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Réseaux</h4>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
            {siteConfig.socials.map((social) => (
              <a key={social.platform} href={social.href} className="hover:text-primary" target="_blank" rel="noreferrer">
                {social.platform}
              </a>
            ))}
          </div>
        </div>
      </Container>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">{siteConfig.footerNote}</div>
    </footer>
  )
}
