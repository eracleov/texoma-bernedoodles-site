import type { Parents } from '@/types'

export const parents: Parents = {
  mom: {
    name: 'Rosie',
    breed: 'Bernese Mountain Dog',
    description:
      'Rosie is our beautiful Bernese Mountain Dog with the sweetest temperament you will ever find. She is gentle, loyal, and incredibly patient — everything you want in a mama dog. She passed all health clearances with flying colors and produces the most gorgeous puppies with her signature tri-color markings. Rosie loves long walks, playing in the yard, and snuggling on the couch with her family.',
    photo: '/parents/mom/rosie.jpg',
    healthTests: [
      'Hips (OFA Good)',
      'Elbows (OFA Normal)',
      'Heart (OFA Clear)',
      'Eyes (CERF Clear)',
      'Full Genetic Panel (Clear)',
    ],
  },
  dad: {
    name: 'Atlas',
    breed: 'Miniature Poodle',
    description:
      'Atlas is our handsome Miniature Poodle and the proud papa of this litter. He is incredibly smart, playful, and has the most wonderful goofy personality that he passes on to every one of his puppies. His low-shedding curly coat helps produce Bernedoodle puppies that are perfect for allergy-sensitive families. Atlas loves learning tricks, playing fetch, and being the center of attention.',
    photo: '/parents/dad/atlas.jpg',
    healthTests: [
      'Hips (OFA Good)',
      'Elbows (OFA Normal)',
      'Heart (OFA Clear)',
      'Eyes (CERF Clear)',
      'Full Genetic Panel (Clear)',
      'PRA (Clear)',
    ],
  },
}
