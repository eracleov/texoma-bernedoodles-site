import type { Puppy } from '@/types'

export const puppies: Puppy[] = [
  {
    slug: 'bella',
    name: 'Bella',
    gender: 'female',
    color: 'Tri-color',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '30–40 lbs',
    status: 'available',
    description:
      'Bella is a playful, curious girl who loves belly rubs and following you around the house. She has a gorgeous tri-color coat with striking markings and a gentle, affectionate personality that makes her perfect for families.',
    media: [
      { type: 'photo', src: '/puppies/bella/photo-1.jpg' },
    ],
  },
  {
    slug: 'tucker',
    name: 'Tucker',
    gender: 'male',
    color: 'Tri-color',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '35–45 lbs',
    status: 'available',
    description:
      'Tucker is the adventurer of the litter. He is always the first to explore new toys and loves a good game of tug. His confident, happy-go-lucky attitude is contagious — he will keep you smiling all day.',
    media: [
      { type: 'photo', src: '/puppies/tucker/photo-1.jpg' },
    ],
  },
  {
    slug: 'maple',
    name: 'Maple',
    gender: 'female',
    color: 'Sable',
    coatType: 'Curly',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '28–38 lbs',
    status: 'available',
    description:
      'Maple is the sweetest girl with a stunning sable coat that gets more beautiful every week. She is calm, cuddly, and loves nothing more than snuggling up in your lap. A perfect companion for a relaxed household.',
    media: [
      { type: 'photo', src: '/puppies/maple/photo-1.jpg' },
    ],
  },
  {
    slug: 'oakley',
    name: 'Oakley',
    gender: 'male',
    color: 'Phantom',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '35–45 lbs',
    status: 'available',
    description:
      'Oakley is a handsome boy with a striking phantom pattern. He is smart, eager to please, and already showing signs of being very trainable. He loves playing with his siblings but also enjoys quiet cuddle time.',
    media: [
      { type: 'photo', src: '/puppies/oakley/photo-1.jpg' },
    ],
  },
  {
    slug: 'willow',
    name: 'Willow',
    gender: 'female',
    color: 'Tri-color',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '28–35 lbs',
    status: 'available',
    description:
      'Willow is a gentle soul with the most expressive eyes. She is the calmest puppy in the litter and has a natural grace about her. She is going to make someone an incredible best friend and loyal companion.',
    media: [
      { type: 'photo', src: '/puppies/willow/photo-1.jpg' },
    ],
  },
  {
    slug: 'scout',
    name: 'Scout',
    gender: 'male',
    color: 'Tri-color',
    coatType: 'Curly',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '32–42 lbs',
    status: 'available',
    description:
      'Scout is full of energy and personality. He is always on the move, investigating every corner and making friends with everyone he meets. His curly coat gives him that irresistible teddy bear look.',
    media: [
      { type: 'photo', src: '/puppies/scout/photo-1.jpg' },
    ],
  },
  {
    slug: 'penny',
    name: 'Penny',
    gender: 'female',
    color: 'Phantom',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '27–35 lbs',
    status: 'available',
    description:
      'Penny is a little firecracker with a heart of gold. She has beautiful phantom markings, a soft wavy coat, and an infectious enthusiasm for life. She loves fetch, belly rubs, and meeting new people.',
    media: [
      { type: 'photo', src: '/puppies/penny/photo-1.jpg' },
    ],
  },
  {
    slug: 'bear',
    name: 'Bear',
    gender: 'male',
    color: 'Tri-color',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '35–45 lbs',
    status: 'available',
    description:
      'Bear is exactly what his name suggests — a big, lovable teddy bear. He is the largest pup in the litter with the sweetest disposition. He loves to be held and will lean into you for maximum cuddle contact.',
    media: [
      { type: 'photo', src: '/puppies/bear/photo-1.jpg' },
    ],
  },
  {
    slug: 'rosie',
    name: 'Rosie Jr.',
    gender: 'female',
    color: 'Sable',
    coatType: 'Wavy',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '26–34 lbs',
    status: 'available',
    description:
      'Named after her mama, Rosie Jr. has inherited all of her mother\'s best qualities — a calm temperament, beautiful coat, and an incredibly sweet nature. She is the smallest girl in the litter and absolutely precious.',
    media: [
      { type: 'photo', src: '/puppies/rosie-jr/photo-1.jpg' },
    ],
  },
  {
    slug: 'finn',
    name: 'Finn',
    gender: 'male',
    color: 'Phantom',
    coatType: 'Curly',
    size: 'mini',
    dob: '2026-01-10',
    readyDate: '2026-03-07',
    weightRange: '30–40 lbs',
    status: 'available',
    description:
      'Finn is the class clown of the litter. He has a goofy, playful spirit that will keep you laughing every day. His curly phantom coat is stunning, and his personality is even better. A fun-loving boy ready for adventure.',
    media: [
      { type: 'photo', src: '/puppies/finn/photo-1.jpg' },
    ],
  },
]

export function getPuppyBySlug(slug: string): Puppy | undefined {
  return puppies.find((p) => p.slug === slug)
}

export function getAvailablePuppies(): Puppy[] {
  return puppies.filter((p) => p.status === 'available')
}
