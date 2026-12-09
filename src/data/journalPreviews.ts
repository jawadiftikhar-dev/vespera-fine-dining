export interface ArticlePreview {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  image: string
}

/** Lightweight copies used by the homepage so article bodies stay in the journal chunk. */
export const journalPreviews: ArticlePreview[] = [
  {
    slug: 'the-long-way-to-a-loaf',
    title: 'The long way to a loaf',
    category: 'Pantry',
    date: '2026-11-18',
    readTime: '6 min read',
    excerpt:
      'Hilda is our sourdough starter. She is ten years old, has outlived two kitchens, and is fed twice a day. This is what she has taught us about time.',
    image: 'bread',
  },
  {
    slug: 'a-fire-that-never-goes-out',
    title: 'A fire that never goes out',
    category: 'Craft',
    date: '2026-10-02',
    readTime: '5 min read',
    excerpt:
      'The ember oven in Copenhagen has been burning, in one form or another, since 2016. Elias on why fire is a method and a mood.',
    image: 'hero-fire',
  },
  {
    slug: 'the-cold-pantry',
    title: 'The cold pantry: oysters, roe and the sea',
    category: 'Season',
    date: '2026-09-14',
    readTime: '4 min read',
    excerpt:
      'The best things we serve in winter are barely cooked. Ingrid on the cold pantry, and what the sea gives us when it is at its quietest.',
    image: 'oyster-table',
  },
]
