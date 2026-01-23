import { posts } from '../../data/posts'
import Section from '../layout/Section'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

export default function BlogList() {
  return (
    <Section
      kicker="Actualités"
      title="Articles récents"
      description="Veille juridique et analyses pour éclairer vos décisions."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.id} className="flex h-full flex-col gap-4">
            <div className="overflow-hidden rounded-2xl">
              <img src={post.image} alt={post.title} className="h-40 w-full object-cover" loading="lazy" />
            </div>
            <Badge variant="outline">{post.category}</Badge>
            <p className="text-lg font-semibold">{post.title}</p>
            <p className="text-sm text-muted-foreground">{post.excerpt}</p>
            <p className="text-xs font-medium uppercase tracking-wide text-primary/70">{post.date}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
