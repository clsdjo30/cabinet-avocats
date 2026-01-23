import { Link } from 'react-router-dom'
import { HeroData } from '../../types/cms'
import Container from '../layout/Container'
import Button from '../ui/Button'
import Card from '../ui/Card'

interface HeroProps {
  data: HeroData
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="bg-gradient-to-b from-primary/95 via-primary to-primary/90 text-primary-foreground">
      <Container className="flex flex-col gap-10 py-16 lg:flex-row lg:items-center">
        <div className="space-y-6 lg:flex-1">
          <p className="text-xs uppercase tracking-[0.4em] text-secondary">{data.kicker}</p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{data.title}</h1>
          <p className="text-lg text-primary-foreground/80">{data.subtitle}</p>
          <p className="text-base text-primary-foreground/70">{data.description}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link to={data.primaryAction.href}>{data.primaryAction.label}</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to={data.secondaryAction.href}>{data.secondaryAction.label}</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {data.stats.map((stat) => (
              <Card key={stat.label} className="border-white/20 bg-white/10 text-primary-foreground backdrop-blur" padding="md">
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-primary-foreground/70">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
        <div className="lg:flex-1">
          <div className="overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
            <img src={data.image} alt="Illustration du cabinet" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </Container>
    </section>
  )
}
