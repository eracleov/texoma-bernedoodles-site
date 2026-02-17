import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedPuppies } from '@/components/home/FeaturedPuppies'
import { WhyBernedoodle } from '@/components/home/WhyBernedoodle'
import { CTASection } from '@/components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedPuppies />
      <WhyBernedoodle />
      <CTASection />
    </>
  )
}
