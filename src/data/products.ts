import type { Product } from '../types'

export const products: Product[] = [
  {
    slug: 'sourdough-cultured-butter',
    name: 'Sourdough & Cultured Butter',
    price: 145,
    category: 'pantry',
    image: 'bread',
    description: 'A whole two-day loaf, baked in the wood oven, with butter churned each morning.',
    longDescription:
      'Our bread is made with heritage wheat, a little rye and a twenty-eight-hour ferment. It is baked in the wood oven at the start of service and packed warm. The cultured butter is churned in-house from cream sourced in Vestsjælland, then finished with seaweed salt.',
    details: ['Whole loaf, approx. 750g', 'Butter 150g', 'Baked the morning of collection', 'Best eaten within two days'],
    optionGroups: [
      {
        id: 'size',
        label: 'Size',
        type: 'single',
        required: true,
        choices: [
          { id: 'whole', label: 'Whole loaf', delta: 0 },
          { id: 'half', label: 'Half loaf', delta: -55 },
        ],
      },
    ],
    addons: [
      { id: 'butter', label: 'Extra cultured butter', price: 35 },
      { id: 'salt', label: 'Smoked seaweed salt', price: 45 },
    ],
    badge: 'Baked daily',
  },
  {
    slug: 'cold-pressed-rapeseed-oil',
    name: 'Cold-Pressed Rapeseed Oil',
    price: 185,
    category: 'pantry',
    image: 'oil',
    description: 'Peppery, golden and pressed in small batches on the island of Lolland.',
    longDescription:
      'Our house oil is cold-pressed from winter rapeseed grown on the island of Lolland. It is filtered once and bottled without heat, so the pepper and green notes stay intact. We use it for finishing, never frying — a thread over oysters, a spoon in the butter.',
    details: ['250ml bottle', 'Cold-pressed, unfiltered', 'Harvested July 2026', 'Store away from light'],
    optionGroups: [
      {
        id: 'size',
        label: 'Bottle',
        type: 'single',
        required: true,
        choices: [
          { id: '250', label: '250 ml', delta: 0 },
          { id: '500', label: '500 ml', delta: 85 },
        ],
      },
    ],
    addons: [],
  },
  {
    slug: 'winter-preserves',
    name: 'Winter Preserves',
    price: 125,
    category: 'pantry',
    image: 'harvest',
    description: 'Pear, thyme and sea buckthorn — the taste of the winter table, in a jar.',
    longDescription:
      'A small-batch preserve made from pears grown in our courtyard garden, cooked slowly with sea buckthorn, thyme and a little raw sugar. It is the same preserve we serve with the cheese course, only jarrred in larger quantities.',
    details: ['220g jar', 'No pectin or additives', 'Made in the Vespera kitchen', 'Refrigerate after opening'],
    optionGroups: [],
    addons: [
      { id: 'set', label: 'Set of three jars', price: 220 },
    ],
  },
  {
    slug: 'hand-thrown-stoneware-cup',
    name: 'Hand-Thrown Stoneware Cup',
    price: 320,
    category: 'tableware',
    image: 'ceramics',
    description: 'The cup we use for broth, made by a ceramicist in Aarhus — in a warm, oatmeal glaze.',
    longDescription:
      'Each cup is thrown by hand at a small studio in Aarhus, using local clay and an oatmeal glaze developed with our kitchen. Sizes vary slightly; no two are identical. The form is designed to hold heat and fit the palm.',
    details: ['Approx. 250ml', 'Hand-thrown stoneware', 'Dishwasher safe', 'Made in Denmark'],
    optionGroups: [
      {
        id: 'set',
        label: 'Quantity',
        type: 'single',
        required: true,
        choices: [
          { id: 'one', label: 'Single cup', delta: 0 },
          { id: 'two', label: 'Pair', delta: 280 },
          { id: 'four', label: 'Set of four', delta: 780 },
        ],
      },
    ],
    addons: [],
    badge: 'Small batch',
  },
  {
    slug: 'cellar-selection',
    name: 'The Cellar Selection',
    price: 395,
    category: 'cellar',
    image: 'wine-pour',
    description: 'A bottle chosen by Ingrid, wrapped in paper, with a handwritten note on what to drink it with.',
    longDescription:
      'A rotating selection from our cellar, chosen each week by our sommelier. You will receive one bottle — red, white or orange — with a note on the producer, the vintage and the plate it was made for. If you have a preference, leave it in the notes at checkout and we will do our best.',
    details: ['One 750ml bottle', 'Sommelier selection', 'Handwritten tasting note', 'Collect from Copenhagen or delivered'],
    optionGroups: [
      {
        id: 'style',
        label: 'Style',
        type: 'single',
        required: true,
        choices: [
          { id: 'surprise', label: 'Surprise me', delta: 0 },
          { id: 'white', label: 'White', delta: 0 },
          { id: 'red', label: 'Red', delta: 0 },
          { id: 'orange', label: 'Orange', delta: 0 },
        ],
      },
    ],
    addons: [],
    badge: 'Sommelier choice',
  },
  {
    slug: 'vespera-table-gift',
    name: 'The Vespera Table',
    price: 895,
    category: 'gifts',
    image: 'service-canapes',
    description: 'A linen-wrapped gift box: oil, salt, preserve, bread and a bottle from the cellar.',
    longDescription:
      'Our largest gift box, assembled in the kitchen and wrapped by hand in unbleached linen. It contains a bottle of cold-pressed rapeseed oil, smoked seaweed salt, a jar of winter preserve, a half loaf of sourdough and a bottle from the cellar. A handwritten card is included.',
    details: ['Linen gift box', 'Five house provisions', 'Handwritten card', 'Available for collection or delivery'],
    optionGroups: [
      {
        id: 'message',
        label: 'Gift note',
        type: 'single',
        required: true,
        choices: [
          { id: 'none', label: 'No note', delta: 0 },
          { id: 'handwritten', label: 'Handwritten note', delta: 45 },
        ],
      },
    ],
    addons: [
      { id: 'wine', label: 'Add a second cellar bottle', price: 295 },
      { id: 'cups', label: 'Add a pair of stoneware cups', price: 280 },
    ],
    badge: 'Gift',
  },
  {
    slug: 'smoked-seaweed-salt',
    name: 'Smoked Seaweed Salt',
    price: 95,
    category: 'pantry',
    image: 'oyster-table',
    description: 'Sea salt, sugar kelp and a little oak smoke. The finishing touch from our pass.',
    longDescription:
      'We dry sugar kelp from Læsø, smoke it lightly over oak and fold it through flaky sea salt. It is the salt you will find on the table at Vespera — bright, savoury and just smoky enough. Use it on eggs, oysters, tomatoes, or the rim of a martini.',
    details: ['120g jar', 'Flaky sea salt', 'Smoked over oak', 'Made in Copenhagen'],
    optionGroups: [],
    addons: [],
  },
]

export const productCategories: { id: string; label: string }[] = [
  { id: 'pantry', label: 'Pantry' },
  { id: 'tableware', label: 'Tableware' },
  { id: 'cellar', label: 'Cellar' },
  { id: 'gifts', label: 'Gifts' },
]
