import { testimonials } from '../../data/testimonials'
import Section from '../layout/Section'
import Card from '../ui/Card'
import Rating from '../ui/Rating'

export default function Testimonials() {
  return (
    <Section
      kicker="Témoignages"
      title="Ce que nos clients disent de nous"
      description="Un accompagnement pensé pour les décideurs pressés : disponibilité, clarté et résultats."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="flex h-full flex-col gap-4">
            <Rating value={testimonial.rating} />
            <p className="text-base text-muted-foreground">“{testimonial.content}”</p>
            <div className="mt-auto text-sm">
              <p className="font-semibold text-primary">{testimonial.author}</p>
              <p className="text-muted-foreground">{testimonial.role}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
