import { ShowcaseItem } from '../../types/cms'
import Section from '../layout/Section'
import Card from '../ui/Card'

interface ShowcaseStripProps {
  items: ShowcaseItem[]
}

export default function ShowcaseStrip({ items }: ShowcaseStripProps) {
  return (
    <Section
      className="bg-primary text-primary-foreground"
      kicker="Nos résultats"
      title="Des dossiers structurants, des résultats mesurables"
      description="Nous alignons nos honoraires sur vos objectifs clés pour partager le niveau d’exigence."
      align="center"
      tone="dark"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} className="bg-white/5 text-left text-primary-foreground shadow-none">
            <p className="text-sm uppercase tracking-wide text-secondary">{item.metric}</p>
            <p className="mt-4 text-xl font-semibold">{item.title}</p>
            <p className="mt-2 text-sm text-primary-foreground/80">{item.detail}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
