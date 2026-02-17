import Link from 'next/link'
import { Heart, Brain, Shield } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Amazing Temperament',
    description:
      'Bernedoodles are known for being gentle, loyal, and incredibly affectionate. They inherit the best traits from both Bernese Mountain Dogs and Poodles.',
  },
  {
    icon: Shield,
    title: 'Hypoallergenic Coats',
    description:
      'Most Bernedoodles have low to non-shedding coats, making them a great choice for families with allergies. Their soft, wavy coats are irresistibly cuddly.',
  },
  {
    icon: Brain,
    title: 'Highly Intelligent',
    description:
      'With Poodle smarts and Bernese eagerness to please, Bernedoodles are quick learners. They excel at training and love mental stimulation.',
  },
]

export function WhyBernedoodle() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-chocolate-800">
            Why a Bernedoodle?
          </h2>
          <p className="mt-2 text-chocolate-400 max-w-xl mx-auto">
            The perfect family companion — smart, loving, and beautiful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-2xl bg-cream-50 border border-cream-200"
            >
              <div className="inline-flex p-3 bg-gold-100 rounded-full mb-4">
                <feature.icon className="h-6 w-6 text-gold-600" />
              </div>
              <h3 className="text-lg font-bold text-chocolate-700 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-chocolate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/about-bernedoodles"
            className="text-gold-600 hover:text-gold-700 font-semibold transition-colors"
          >
            Learn more about Bernedoodles →
          </Link>
        </div>
      </div>
    </section>
  )
}
