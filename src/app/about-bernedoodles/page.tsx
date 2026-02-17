import type { Metadata } from 'next'
import Link from 'next/link'
import { Ruler, Heart, Brain, Shield, Clock, Scissors } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Bernedoodles — Everything You Need to Know',
  description:
    'Learn about Bernedoodle puppies: temperament, sizes, coat types, generations, health, and lifespan. Find out why Bernedoodles make the perfect family dog.',
}

const sizes = [
  {
    name: 'Tiny',
    weight: '10–25 lbs',
    height: '10–13 inches',
    description: 'Perfect for apartments and smaller homes. Big personality in a small package.',
  },
  {
    name: 'Mini',
    weight: '26–45 lbs',
    height: '14–17 inches',
    description: 'The most popular size. Great for families who want a manageable, cuddly companion.',
  },
  {
    name: 'Medium',
    weight: '46–65 lbs',
    height: '18–21 inches',
    description: 'A versatile size that is sturdy enough for active families but still loves to cuddle.',
  },
  {
    name: 'Standard',
    weight: '66+ lbs',
    height: '22–29 inches',
    description: 'The full-size teddy bear. Great for families who love big dogs with gentle souls.',
  },
]

const generations = [
  {
    name: 'F1',
    cross: 'Bernese x Poodle',
    poodle: '50%',
    shedding: 'Low to Moderate',
    notes: 'First generation. Healthiest due to maximum hybrid vigor.',
  },
  {
    name: 'F1B',
    cross: 'F1 Bernedoodle x Poodle',
    poodle: '75%',
    shedding: 'Very Low',
    notes: 'Curlier coat, best for families with allergies.',
  },
  {
    name: 'F2',
    cross: 'F1 x F1 Bernedoodle',
    poodle: '50%',
    shedding: 'Variable',
    notes: 'Less predictable coat type. Can vary within a litter.',
  },
  {
    name: 'Multigen',
    cross: 'Bernedoodle x Bernedoodle',
    poodle: 'Varies',
    shedding: 'Low',
    notes: 'Multiple generations of careful breeding. Most consistent traits.',
  },
]

export default function AboutBernedoodlesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800 mb-2">
        About Bernedoodles
      </h1>
      <p className="text-lg text-chocolate-400 mb-10">
        Everything you need to know about this incredible breed.
      </p>

      {/* What is a Bernedoodle */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-4">
          What is a Bernedoodle?
        </h2>
        <p className="text-chocolate-600 leading-relaxed mb-4">
          A Bernedoodle is a cross between a Bernese Mountain Dog and a Poodle. This
          hybrid blends the gentle loyalty of the Bernese with the intelligence and
          low-shedding coat of the Poodle. The result? A smart, affectionate, playful
          family dog that looks like a living teddy bear.
        </p>
        <p className="text-chocolate-600 leading-relaxed mb-4">
          Bernedoodles are known for being incredibly people-oriented. They thrive on
          human interaction and want nothing more than to be by your side — whether
          you are hiking, running errands, or binge-watching TV on the couch.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-cream-50 border border-cream-200 rounded-xl p-4 text-center">
            <Heart className="h-6 w-6 text-gold-500 mx-auto mb-2" />
            <h3 className="font-bold text-chocolate-700 text-sm">Loving & Loyal</h3>
            <p className="text-xs text-chocolate-500 mt-1">
              Devoted to their family, gentle with kids, affectionate with everyone.
            </p>
          </div>
          <div className="bg-cream-50 border border-cream-200 rounded-xl p-4 text-center">
            <Brain className="h-6 w-6 text-gold-500 mx-auto mb-2" />
            <h3 className="font-bold text-chocolate-700 text-sm">Highly Intelligent</h3>
            <p className="text-xs text-chocolate-500 mt-1">
              Quick learners who love training, tricks, and mental stimulation.
            </p>
          </div>
          <div className="bg-cream-50 border border-cream-200 rounded-xl p-4 text-center">
            <Shield className="h-6 w-6 text-gold-500 mx-auto mb-2" />
            <h3 className="font-bold text-chocolate-700 text-sm">Hypoallergenic</h3>
            <p className="text-xs text-chocolate-500 mt-1">
              Low to non-shedding coats, great for allergy-sensitive families.
            </p>
          </div>
        </div>
      </section>

      {/* Sizes */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-4 flex items-center gap-2">
          <Ruler className="h-6 w-6 text-gold-500" />
          Bernedoodle Sizes
        </h2>
        <p className="text-chocolate-600 mb-6">
          Bernedoodles come in four sizes depending on the Poodle parent. Females are
          typically smaller than males.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sizes.map((size) => (
            <div
              key={size.name}
              className="bg-white rounded-xl border border-cream-200 p-5"
            >
              <h3 className="text-lg font-bold text-chocolate-700">
                {size.name}
              </h3>
              <p className="text-sm text-gold-600 font-semibold">
                {size.weight} &middot; {size.height}
              </p>
              <p className="text-sm text-chocolate-500 mt-2">
                {size.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Coat Types */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-4 flex items-center gap-2">
          <Scissors className="h-6 w-6 text-gold-500" />
          Coat Types & Colors
        </h2>
        <div className="space-y-4 text-chocolate-600 leading-relaxed">
          <p>
            <strong className="text-chocolate-700">Wavy (most common):</strong> Soft,
            flowing waves. Low-shedding, easy to maintain, and gives the classic
            &ldquo;teddy bear&rdquo; look. This is what most families prefer.
          </p>
          <p>
            <strong className="text-chocolate-700">Curly:</strong> Tight curls similar
            to a Poodle. Best for severe allergies as they shed the least. Requires
            more frequent brushing and professional grooming every 6–8 weeks.
          </p>
          <p>
            <strong className="text-chocolate-700">Straight:</strong> Less common, more
            like a Bernese coat. May shed more. Lower maintenance but not ideal for
            allergy sufferers.
          </p>
          <p>
            Bernedoodles come in many beautiful colors including{' '}
            <strong>tri-color</strong> (the classic Bernese look with black, white, and
            rust), <strong>phantom</strong> (two-toned markings),{' '}
            <strong>sable</strong> (brown with darker tips), <strong>merle</strong>,
            and solid colors.
          </p>
        </div>
      </section>

      {/* Generations */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-4">
          Generations Explained
        </h2>
        <p className="text-chocolate-600 mb-6">
          The &ldquo;generation&rdquo; of a Bernedoodle tells you how the parents were
          crossed, which affects coat type, shedding, and predictability.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cream-100 text-chocolate-700">
                <th className="text-left p-3 rounded-tl-lg font-bold">Generation</th>
                <th className="text-left p-3 font-bold">Cross</th>
                <th className="text-left p-3 font-bold">Shedding</th>
                <th className="text-left p-3 rounded-tr-lg font-bold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {generations.map((gen) => (
                <tr key={gen.name} className="border-b border-cream-200">
                  <td className="p-3 font-bold text-chocolate-700">{gen.name}</td>
                  <td className="p-3 text-chocolate-500">{gen.cross}</td>
                  <td className="p-3 text-chocolate-500">{gen.shedding}</td>
                  <td className="p-3 text-chocolate-500">{gen.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Health & Lifespan */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-4 flex items-center gap-2">
          <Clock className="h-6 w-6 text-gold-500" />
          Health & Lifespan
        </h2>
        <div className="space-y-4 text-chocolate-600 leading-relaxed">
          <p>
            One of the biggest advantages of the Bernedoodle is <strong>hybrid vigor</strong>.
            Because they combine two different breeds, Bernedoodles tend to be healthier
            than either parent breed. Bernese Mountain Dogs, while wonderful, have an
            average lifespan of just 7 years due to high rates of cancer.
          </p>
          <p>
            Bernedoodles typically live <strong>12–18 years</strong> depending on size
            (smaller dogs tend to live longer). They can still be prone to hip dysplasia,
            eye issues, and skin conditions, which is why health testing of both parents
            is so important.
          </p>
          <p>
            Reputable breeders test for hips, elbows, heart, eyes, and run a full genetic
            panel before breeding. This upfront investment in healthy parents translates to
            healthier puppies and fewer vet bills over a lifetime.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold-50 border border-gold-200 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-chocolate-800 mb-2">
          Ready to Meet Our Puppies?
        </h2>
        <p className="text-chocolate-500 mb-6">
          Our litter of 10 beautiful Bernedoodle puppies is looking for loving homes.
        </p>
        <Link
          href="/puppies"
          className="inline-flex items-center justify-center px-8 py-3 bg-gold-500 hover:bg-gold-600 text-white font-bold rounded-full transition-colors"
        >
          View Available Puppies
        </Link>
      </section>
    </div>
  )
}
