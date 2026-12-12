import { Portfolio } from '@/components/portfolio/portfolio'
import {
  portfolioJourney,
  portfolioProfile,
  portfolioProjects,
  portfolioSocials,
} from '@/lib/portfolio-data'

export default function Home() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolioProfile.name,
    url: 'https://kushalswork.space',
    email: `mailto:${portfolioProfile.email}`,
    jobTitle: portfolioProfile.role,
    description: portfolioProfile.about,
    sameAs: portfolioSocials
      .map((item) => item.url)
      .filter((url) => url.startsWith('https://')),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Portfolio
        profile={portfolioProfile}
        projects={portfolioProjects}
        journey={portfolioJourney}
        socials={portfolioSocials}
      />
    </>
  )
}
