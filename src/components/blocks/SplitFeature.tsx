import { AboutData } from '../../types/cms'
import Section from '../layout/Section'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

interface SplitFeatureProps {
  data: AboutData
}

export default function SplitFeature({ data }: SplitFeatureProps) {
  return (
    <Section kicker="À propos" title={data.title} description={data.description}>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {data.highlights.map((highlight) => (
              <Card key={highlight.title} padding="md" className="h-full">
                <p className="text-sm font-semibold text-primary">{highlight.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{highlight.detail}</p>
              </Card>
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Expertises phares</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.expertise.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border bg-white shadow-lg">
          <img src={data.image} alt="Avocate au travail" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </div>
    </Section>
  )
}
