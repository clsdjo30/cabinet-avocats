import { Link } from 'react-router-dom'
import Section from '../layout/Section'
import Button from '../ui/Button'
import { ServiceCTA } from '../../types/cms'

interface CTAProps {
  data: ServiceCTA
}

export default function CTA({ data }: CTAProps) {
  return (
    <Section
      className="bg-secondary text-secondary-foreground"
      title={data.title}
      description={data.description}
      align="center"
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Button asChild>
          <Link to="/contact">{data.primaryLabel}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/services">{data.secondaryLabel}</Link>
        </Button>
      </div>
    </Section>
  )
}
