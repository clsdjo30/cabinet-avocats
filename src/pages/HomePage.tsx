import Hero from '../components/blocks/Hero'
import SplitFeature from '../components/blocks/SplitFeature'
import PracticeAreas from '../components/blocks/PracticeAreas'
import ShowcaseStrip from '../components/blocks/ShowcaseStrip'
import Testimonials from '../components/blocks/Testimonials'
import BlogList from '../components/blocks/BlogList'
import CTA from '../components/blocks/CTA'
import ContactForm from '../components/blocks/ContactForm'
import SEO from '../components/layout/SEO'
import { siteConfig } from '../data/site'
import { practiceAreas } from '../data/services'

export default function HomePage() {
  return (
    <>
      <SEO title="Accueil" />
      <Hero data={siteConfig.hero} />
      <SplitFeature data={siteConfig.about} />
      <PracticeAreas areas={practiceAreas} />
      <ShowcaseStrip items={siteConfig.showcase} />
      <Testimonials />
      <BlogList />
      <CTA data={siteConfig.serviceCta} />
      <ContactForm />
    </>
  )
}
