export type IconName =
  | 'gavel'
  | 'shield'
  | 'scale'
  | 'briefcase'
  | 'book'
  | 'check'
  | 'star'
  | 'phone'
  | 'mail'
  | 'map'
  | 'clock'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'menu'
  | 'close'

export interface NavLink {
  label: string
  href: string
}

export interface SiteContact {
  address: string
  phone: string
  email: string
  hours: string
}

export interface HeroData {
  kicker: string
  title: string
  subtitle: string
  description: string
  primaryAction: { label: string; href: string }
  secondaryAction: { label: string; href: string }
  stats: { label: string; value: string }[]
  image: string
}

export interface AboutData {
  title: string
  description: string
  highlights: { title: string; detail: string }[]
  expertise: string[]
  image: string
}

export interface ShowcaseItem {
  title: string
  detail: string
  metric: string
}

export interface PracticeArea {
  id: string
  title: string
  summary: string
  icon: IconName
  features: string[]
}

export interface ServiceCTA {
  title: string
  description: string
  primaryLabel: string
  secondaryLabel: string
}

export interface Testimonial {
  id: string
  content: string
  author: string
  role: string
  rating: number
}

export interface BlogPost {
  id: string
  title: string
  category: string
  excerpt: string
  date: string
  image: string
}

export interface SiteConfig {
  name: string
  baseline: string
  navigation: NavLink[]
  socials: { platform: string; href: string }[]
  contact: SiteContact
  hero: HeroData
  about: AboutData
  showcase: ShowcaseItem[]
  serviceCta: ServiceCTA
  footerNote: string
}
