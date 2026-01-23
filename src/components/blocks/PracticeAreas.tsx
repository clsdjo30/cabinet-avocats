import { PracticeArea } from '../../types/cms'
import Section from '../layout/Section'
import Card from '../ui/Card'
import Icon from '../ui/Icon'
import Button from '../ui/Button'

interface PracticeAreasProps {
  areas: PracticeArea[]
}

export default function PracticeAreas({ areas }: PracticeAreasProps) {
  return (
    <Section
      id="services"
      kicker="Domaines d’intervention"
      title="Nos expertises au service de vos ambitions"
      description="Chaque dossier est traité par une équipe resserrée avec reporting hebdomadaire."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {areas.map((area) => (
          <Card key={area.id} className="flex h-full flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="rounded-2xl bg-primary/10 p-3 text-primary">
                <Icon name={area.icon} className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-semibold">{area.title}</p>
                <p className="text-sm text-muted-foreground">{area.summary}</p>
              </div>
            </div>
            <ul className="flex-1 space-y-3 text-sm text-muted-foreground">
              {area.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Icon name="check" className="mt-1 h-4 w-4 text-secondary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button variant="ghost" className="justify-start p-0 text-primary">
              En savoir plus
            </Button>
          </Card>
        ))}
      </div>
    </Section>
  )
}
