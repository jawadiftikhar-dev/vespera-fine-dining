import type { Article } from '../types'

export const journalCategories = ['All', 'Craft', 'Pantry', 'Design', 'Wine', 'Season'] as const

export const articles: Article[] = [
  {
    slug: 'the-long-way-to-a-loaf',
    title: 'The long way to a loaf',
    category: 'Pantry',
    date: '2026-11-18',
    readTime: '6 min read',
    excerpt: 'Hilda is our sourdough starter. She is ten years old, has outlived two kitchens, and is fed twice a day. This is what she has taught us about time.',
    image: 'bread',
    author: 'Maja Skov',
    authorRole: 'Head chef, Aarhus',
    content: [
      {
        type: 'paragraph',
        text: 'There is a plastic tub in the corner of the Aarhus kitchen with a name on it. Hilda. She is ten years old, the colour of wet sand, and smells faintly of apples and vinegar. Twice a day someone feeds her. If we forget, the whole room knows by the morning.',
      },
      {
        type: 'paragraph',
        text: 'A starter is not an ingredient. It is a population. Wild yeast and lactic acid bacteria, living together in flour and water, kept in balance by temperature and habit. You do not own a starter so much as look after one. Hilda has been looked after by nine different cooks. She has, in her way, trained all of us.',
      },
      { type: 'heading', text: 'Twenty-eight hours' },
      {
        type: 'paragraph',
        text: 'Our loaf begins two mornings before it is served. The flour is a heritage wheat from a farm outside Roskilde, milled a few days before it reaches us. We add rye for depth, water, salt, and a spoon of Hilda. Then we wait.',
      },
      {
        type: 'quote',
        text: 'You cannot hurry a loaf. You can only give it the right conditions, then get out of the way.',
        attribution: 'Maja Skov',
      },
      {
        type: 'paragraph',
        text: 'The bulk ferment takes six hours in winter, four in summer. The shaped loaves proof overnight in the cold room, where the flavour deepens and the crust begins to form. At four in the afternoon, the wood oven is brought to three hundred degrees. The loaves go in as the first guests arrive. They come out twenty minutes later, blistered and singing.',
      },
      { type: 'image', image: 'kitchen-plating', caption: 'The pass at four, before service.' },
      {
        type: 'paragraph',
        text: 'We serve the bread with butter churned that morning and salt smoked over oak. It is the simplest thing on the menu, and the one we spend the most time on. A guest once asked whether it was worth it. Maja said, without looking up, that it was the only honest answer we could give to the question of why we are here.',
      },
      { type: 'heading', text: 'What Hilda knows' },
      {
        type: 'paragraph',
        text: 'A starter teaches patience, but also attention. You cannot mix it and walk away. You have to smell it, watch it, taste it. The bread is a record of how well you were paying attention that day. Some loaves are better than others. All of them are true.',
      },
      {
        type: 'list',
        items: [
          'Feed twice a day, at roughly the same times.',
          'Keep her warm in winter, cool in summer, never rushed.',
          'Do not add anything you would not serve to a guest.',
          'When in doubt, wait another hour.',
        ],
      },
      {
        type: 'paragraph',
        text: 'If you come to the kitchen in the morning, you can meet her. She is not much to look at. But she has been part of every service since the beginning, and she will be part of the next one. That is a kind of hospitality too.',
      },
    ],
  },
  {
    slug: 'a-fire-that-never-goes-out',
    title: 'A fire that never goes out',
    category: 'Craft',
    date: '2026-10-02',
    readTime: '5 min read',
    excerpt: 'The ember oven in Copenhagen has been burning, in one form or another, since 2016. Elias on why fire is a method and a mood.',
    image: 'hero-fire',
    author: 'Elias Vestergaard',
    authorRole: 'Chef & co-founder',
    content: [
      {
        type: 'paragraph',
        text: 'We built the fire before we built the rest of the kitchen. The oven came first, then the pass, then the tables. It was a decision about mood as much as method. A room with a fire in it is never entirely quiet. It breathes, it shifts, it asks for attention.',
      },
      {
        type: 'paragraph',
        text: 'People assume fire is about char. It is not. Fire is about control: the ability to move something closer or further away, to cook it fast or let it come down slowly. A leek buried in the embers for forty minutes is not charred. It is steamed in its own skin until it turns sweet. The black edges are only a side effect.',
      },
      {
        type: 'quote',
        text: 'Fire does not make food taste of smoke. It makes food taste of itself.',
        attribution: 'Elias Vestergaard',
      },
      {
        type: 'image',
        image: 'plating-tweezers',
        caption: 'The last detail before a plate leaves the pass.',
      },
      {
        type: 'paragraph',
        text: 'We use four kinds of fire in the kitchen: birch charcoal for beef, beech for fish, oak for the oven, and a small gas flame for things that need precision. The gas is the least romantic and the most useful. A kitchen that insists on romance over results is not a good kitchen.',
      },
      { type: 'heading', text: 'The night fire' },
      {
        type: 'paragraph',
        text: 'At the end of service, we bank the coals and leave them to die slowly. In the morning, someone opens the vents and brings them back. There is always a little heat in the centre, if you know where to look. The fire has been alive, in one form or another, for nine years. It has outlasted four menus and one flood.',
      },
      {
        type: 'paragraph',
        text: 'I like that continuity. It reminds me that we are not starting from nothing each day. We are tending something. That is true of the fire, the starter, the cellar, and the people who work here.',
      },
    ],
  },
  {
    slug: 'the-cold-pantry',
    title: 'The cold pantry: oysters, roe and the sea',
    category: 'Season',
    date: '2026-09-14',
    readTime: '4 min read',
    excerpt: 'The best things we serve in winter are barely cooked. Ingrid on the cold pantry, and what the sea gives us when it is at its quietest.',
    image: 'oyster-table',
    author: 'Ingrid Løw',
    authorRole: 'Sommelier & co-founder',
    content: [
      {
        type: 'paragraph',
        text: 'In winter, the kitchen gets quieter. The cold pantry fills up: oysters from the Limfjord, scallops from the west coast, trout roe, seaweed, sea buckthorn in the freezer. The plates get simpler. A little acid, a little salt, a little fat. The sea does most of the work.',
      },
      {
        type: 'paragraph',
        text: 'An oyster is the least interfered-with thing on our menu. It is opened to order, dressed with something sharp and something cold, and eaten in one bite. There is nowhere to hide. If it is not perfect, you can taste that immediately. We buy from the same two growers, and we do not serve oysters in months without an R.',
      },
      {
        type: 'quote',
        text: 'Cold water makes a sweet oyster. It is one of the few mercies of a Danish winter.',
        attribution: 'Ingrid Løw',
      },
      {
        type: 'image',
        image: 'oyster-hand',
        caption: 'An oyster from the Limfjord, opened to order.',
      },
      {
        type: 'paragraph',
        text: 'The pairing for the oyster is usually something austere: a Chablis, a Champagne with no dosage, or a young Riesling from the Mosel. The wine should not compete. It should make the oyster taste more like itself. That is the whole trick.',
      },
      { type: 'heading', text: 'What to drink with the cold pantry' },
      {
        type: 'list',
        items: [
          'Champagne, blanc de blancs, with a little age.',
          'Chablis from the left bank, if you can find it.',
          'Riesling, dry, from the Mosel or Alsace.',
          'If you prefer red: a very light Poulsard, served cold.',
        ],
      },
      {
        type: 'paragraph',
        text: 'In February, when the sea buckthorn is finished and the oysters are at their plumpest, we serve a plate of both with Oscietra caviar. It is the coldest thing we make, and the one people remember longest. It is winter, reduced to a spoonful.',
      },
    ],
  },
  {
    slug: 'notes-on-a-room',
    title: 'Notes on a room: designing for candlelight',
    category: 'Design',
    date: '2026-08-21',
    readTime: '7 min read',
    excerpt: 'How we turned a 19th-century grain warehouse into a dining room that feels like an evening, with help from Studio Kyst.',
    image: 'dining-sunlit',
    author: 'Studio Kyst',
    authorRole: 'Interior architects',
    content: [
      {
        type: 'paragraph',
        text: 'The brief was unusually short: make a room that feels like an evening. Not a lobby, not a stage, not a photograph. Somewhere you would be happy to sit for three hours and forget the time.',
      },
      {
        type: 'paragraph',
        text: 'We began by subtracting. The warehouse had been used as offices for twenty years: dropped ceilings, carpet, fluorescent light. We took all of it out, and found stone walls, oak beams, and windows taller than we expected. The room told us what it wanted to be. We mostly stopped arguing.',
      },
      { type: 'heading', text: 'Light first' },
      {
        type: 'paragraph',
        text: 'Lighting came before furniture. We decided there would be no downlights over tables, and no light source above eye level. Everything would come from the side, from a candle, or from a pendant low enough to see the filament. It makes the room feel smaller and more intimate, even when it is full.',
      },
      {
        type: 'quote',
        text: 'A dining room is not designed to be looked at. It is designed to be sat in.',
        attribution: 'Studio Kyst',
      },
      {
        type: 'image',
        image: 'pendant',
        caption: 'A low pendant in the salon; the only light above eye level.',
      },
      {
        type: 'paragraph',
        text: 'The palette came from the food: oatmeal, stone, ink, a little brass. No black tablecloths, no red banquettes, no marble where it would show every crumb. The materials had to age well, and they have. The oak has darkened. The brass has gone dull. The room looks better at ten years than it did at one.',
      },
      { type: 'heading', text: 'The sound of a room' },
      {
        type: 'paragraph',
        text: 'We spent more on acoustics than on chairs. A room that is too loud forces people to lean in, which can feel intimate for an hour and exhausting by the third course. We added a wool ceiling, heavy curtains, and upholstered banquettes. The result is a room that absorbs sound without feeling dead. You can hear your table, not the one next to it.',
      },
      {
        type: 'paragraph',
        text: 'The best compliment we receive is not about the design. It is when a guest says they lost track of time. That is the whole point.',
      },
    ],
  },
  {
    slug: 'what-the-cellar-keeps',
    title: 'What the cellar keeps',
    category: 'Wine',
    date: '2026-07-09',
    readTime: '5 min read',
    excerpt: 'Four thousand bottles, a stone cellar under Havnegade, and a list built on relationships rather than points.',
    image: 'wine-pour',
    author: 'Ingrid Løw',
    authorRole: 'Sommelier & co-founder',
    content: [
      {
        type: 'paragraph',
        text: 'The cellar under Havnegade was used to store grain. It is cool, damp in one corner, and completely silent at night. It holds just over four thousand bottles. I know roughly where every one of them is, which is either impressive or slightly worrying.',
      },
      {
        type: 'paragraph',
        text: 'We buy from growers we have visited, usually in small quantities. There are producers on our list who make fewer than two thousand bottles a year. If we like a wine, we take what we can and put it away. The list changes slowly. Some bottles are held for five years before they are ready to serve.',
      },
      {
        type: 'quote',
        text: 'We are not collecting labels. We are collecting evenings we have not had yet.',
        attribution: 'Ingrid Løw',
      },
      {
        type: 'image',
        image: 'wine-glasses',
        caption: 'Two glasses from the pairing, before service.',
      },
      {
        type: 'paragraph',
        text: 'The pairing menu is written by hand for each season. It is not a wine list in the traditional sense: there are no scores, no famous names on the cover. The point is to make the food taste more like itself. Sometimes that means a grand cru. Sometimes it means a cider from Normandy, or a sake from a small brewery in Niigata.',
      },
      { type: 'heading', text: 'How to choose' },
      {
        type: 'paragraph',
        text: 'If you are unsure, tell us what you usually drink and how you want the evening to feel. That is more useful than a grape. We will find something. The cellar is there to be opened, not admired.',
      },
    ],
  },
  {
    slug: 'the-last-sea-buckthorn',
    title: 'The last of the sea buckthorn',
    category: 'Season',
    date: '2026-06-12',
    readTime: '4 min read',
    excerpt: 'A morning on the west coast with the foragers who supply our kitchen, and a recipe for what to do with the last of the winter fruit.',
    image: 'oyster-hand',
    author: 'Elias Vestergaard',
    authorRole: 'Chef & co-founder',
    content: [
      {
        type: 'paragraph',
        text: 'Sea buckthorn is a difficult plant. It grows in sand, in wind, on land nothing else wants. The berries are small, bright orange, and protected by thorns. Picking them takes an hour to fill a small bucket. The juice is so acidic it makes your mouth ache. We use it constantly.',
      },
      {
        type: 'paragraph',
        text: 'In early autumn, we drive west to the dunes and pick what we can. The fruit is frozen the same day, on trays, and kept for the winter menu. By February, the last of it is finished. That is the rhythm: plenty, then nothing, then wait.',
      },
      {
        type: 'quote',
        text: 'A season is not a marketing idea. It is a countdown. You cook against the clock.',
        attribution: 'Elias Vestergaard',
      },
      {
        type: 'image',
        image: 'harvest',
        caption: 'The morning harvest, before the kitchen opens.',
      },
      {
        type: 'paragraph',
        text: 'The tart is the last thing we make with it. Sea buckthorn curd, brown butter cream, a thin shell. Sharp enough to wake you up. When it leaves the menu in March, we do not replace it. We wait.',
      },
      {
        type: 'paragraph',
        text: 'If you have a garden, plant sea buckthorn. It will grow where nothing else will, feed the birds, and remind you that good things are rarely easy. If you do not, come and eat the tart while it lasts.',
      },
    ],
  },
]
