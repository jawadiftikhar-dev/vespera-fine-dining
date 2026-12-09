import type { CategoryId, Dish } from '../types'

export const menuCategories: { id: CategoryId; label: string; note: string }[] = [
  { id: 'beginning', label: 'To begin', note: 'Small plates, warm from the pass' },
  { id: 'sea', label: 'From the sea', note: 'Oysters, shellfish and line-caught fish' },
  { id: 'land', label: 'From the land', note: 'Aged, ember-roasted and glazed' },
  { id: 'garden', label: 'From the garden', note: 'Roots, leaves and the winter store' },
  { id: 'sweet', label: 'To finish', note: 'Orchard fruit, cream and rye' },
]

export const dishes: Dish[] = [
  {
    slug: 'gougeres-comte-truffle-honey',
    name: 'Gougères, Aged Comté & Truffle Honey',
    category: 'beginning',
    price: 95,
    description: 'Warm choux, aged Comté, a thread of truffle honey. Three bites, and the evening begins.',
    longDescription:
      'They come to the table in a small stoneware dish, still breathing heat. The choux is made twice a day with cultured butter from a farm in Vestsjælland; the Comté is aged for thirty-two months, folded through the dough in generous shards. A spoon of honey warmed with winter truffle is drawn alongside — never over. Eat them with your fingers. We do.',
    image: 'dish-gougeres',
    imageAlt: 'Gougères with truffle honey on a speckled stoneware plate',
    ingredients: ['Cultured butter', 'Aged Comté (32 months)', 'Heritage wheat', 'Winter truffle', 'Wildflower honey', 'Sea salt'],
    allergens: ['Gluten', 'Milk', 'Egg'],
    dietary: [],
    pairing: { name: 'Crément de Loire', producer: 'Domaine de la Taille aux Loups', notes: 'Chalk, quince and a fine bead.', price: 145 },
    chefNote: 'The first plate should feel like an arrival. Warm, generous, and gone too quickly.',
    story:
      'The gougère has been on the menu since our first week in 2016. It survived a fire, two refurbishments and a change of flour. We have stopped trying to improve it.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'sourdough-cultured-butter-seaweed-salt',
    name: 'Sourdough, Cultured Butter & Seaweed Salt',
    category: 'beginning',
    price: 85,
    description: 'A two-day loaf, hand-churned butter and salt gathered from the shallows of Læsø.',
    longDescription:
      'Our sourdough is built on a starter we call Hilda, born in the first kitchen in 2016. The loaf is fermented for twenty-eight hours and baked in the wood oven as service begins. It is served with butter churned in-house each morning and a pinch of seaweed salt, dried and smoked over oak.',
    image: 'bread',
    imageAlt: 'A round sourdough loaf with a deep, blistered crust',
    ingredients: ['Heritage wheat', 'Rye', 'Sea salt', 'Cultured cream', 'Sugar kelp'],
    allergens: ['Gluten', 'Milk'],
    dietary: ['vegetarian'],
    pairing: { name: 'Sancerre, Les Monts Damnés', producer: 'François Cotat', notes: 'Flint, grapefruit, salinity.', price: 175 },
    chefNote: 'Hospitality is a warm loaf. Everything else is detail.',
    story:
      'Hilda, the starter, is older than some of our cooks. She is fed twice a day, kept at eighteen degrees, and has travelled between three kitchens.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'oyster-sea-buckthorn-oscietra',
    name: 'Oyster, Sea Buckthorn & Oscietra',
    category: 'sea',
    price: 285,
    description: 'Limfjord oyster, frozen sea buckthorn, Oscietra caviar. Cold, bright, and only slightly wicked.',
    longDescription:
      'The oyster is opened to order and dressed with a granita of sea buckthorn picked in October on the west coast. Oscietra caviar adds weight and a quiet saltiness; a few drops of cold-pressed rapeseed oil bind it. It is served on crushed ice in a gilt-edged bowl. We recommend eating this with a glass of something austere.',
    image: 'dish-oyster',
    imageAlt: 'An oyster with caviar served over ice in a cut-glass bowl',
    ingredients: ['Limfjord oyster no. 3', 'Sea buckthorn', 'Oscietra caviar', 'Rapeseed oil', 'Lemon', 'Edible flower'],
    allergens: ['Molluscs', 'Fish'],
    dietary: ['gluten-free', 'dairy-free', 'signature'],
    pairing: { name: 'Champagne, Les Vignes de Montgueux', producer: 'Jacques Lassaigne', notes: 'Citrus oil, brioche, chalk.', price: 245 },
    chefNote: 'Cold, bright, and a little indulgent. The sea, in one spoonful.',
    story:
      'We take oysters from the Limfjord between September and April, when the water is coldest and the flesh is at its sweetest. The sea buckthorn is frozen at the moment of picking so the acidity stays sharp through the winter.',
    season: 'Autumn & winter',
    available: true,
    signature: true,
  },
  {
    slug: 'scallop-lovage-brown-butter',
    name: 'Scallop, Lovage & Brown Butter',
    category: 'sea',
    price: 295,
    description: 'Hand-dived scallop, lovage emulsion, nutty brown butter and toasted rye.',
    longDescription:
      'The scallop is seared hard on the plancha and finished with a spoon of brown butter, so the edges caramelise but the centre stays glassy. Lovage from the herb garden is blanched and emulsified with its own stems; toasted rye adds a dry, malty crunch. It is a plate that tastes of the Danish coast in February.',
    image: 'dish-scallop',
    imageAlt: 'Seared scallop on lovage emulsion, plated on white porcelain',
    ingredients: ['Hand-dived scallop', 'Lovage', 'Cultured butter', 'Rye', 'Lemon', 'Fleur de sel'],
    allergens: ['Molluscs', 'Milk', 'Gluten'],
    dietary: ['new'],
    pairing: { name: 'Chablis Premier Cru, Montée de Tonnerre', producer: 'Dauvissat', notes: 'Oyster shell, white flowers, smoke.', price: 265 },
    chefNote: 'We wait for the scallops to arrive alive. If they do not, we do not serve them.',
    story:
      'Our scallops are dived by a father and son on the west coast of Jutland. They send us four kilos at a time, three times a week, and we build the menu around what the sea gives us.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'arctic-char-roe-buttermilk',
    name: 'Arctic Char, Roe & Buttermilk',
    category: 'sea',
    price: 325,
    description: 'Lightly smoked char, buttermilk, dill oil and a spoonful of pearls.',
    longDescription:
      'The char is cured in sea salt and cold-smoked over beech for four hours, then brought to room temperature — never cold, never cooked. Buttermilk is set with a little rennet into a soft curd; dill oil and a spoon of trout roe finish the plate. It arrives looking almost like a landscape.',
    image: 'dish-char',
    imageAlt: 'Arctic char with dill and roe plated at the restaurant table',
    ingredients: ['Arctic char', 'Buttermilk', 'Dill', 'Trout roe', 'Sea salt', 'Beechwood'],
    allergens: ['Fish', 'Milk'],
    dietary: ['gluten-free'],
    pairing: { name: 'Riesling, Clos Sainte-Hune', producer: 'Domaine Trimbach', notes: 'Lime blossom, wet stone, quiet power.', price: 395 },
    chefNote: 'Smoke should season a dish, never announce it.',
    story:
      'The char comes from a land-based farm in Himmerland that recycles its water and feeds the fish on locally grown rapeseed. It is the only farmed fish we serve.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'turbot-cauliflower-seaweed-butter',
    name: 'Turbot, Cauliflower & Seaweed Butter',
    category: 'sea',
    price: 385,
    description: 'Turbot on the bone, roasted cauliflower, seaweed butter and brown crab.',
    longDescription:
      'A portion of turbot, cooked on the bone in brown butter, is spooned with a sauce made from roasted cauliflower and a little brown crab. The seaweed butter is whipped with sugar kelp and sea lettuce from the shallows. It is a rich plate, cut through with a squeeze of bitter orange.',
    image: 'dish-turbot',
    imageAlt: 'Turbot fillet with cauliflower and sauce',
    ingredients: ['Turbot', 'Cauliflower', 'Brown crab', 'Sugar kelp', 'Sea lettuce', 'Bitter orange'],
    allergens: ['Fish', 'Crustaceans', 'Milk'],
    dietary: ['gluten-free'],
    pairing: { name: 'Meursault, Les Narvaux', producer: 'Domaine Ballot-Millot', notes: 'Hazelnut, yellow plum, a long finish.', price: 295 },
    chefNote: 'Cook it on the bone. Always on the bone.',
    story:
      'Turbot is landed at Skagen and sent south on ice. It arrives with the head on, which means we can use every part: bones for the sauce, cheeks for the staff meal, and the collar for a late-night snack.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'aged-duck-quince-juniper',
    name: 'Aged Duck, Quince & Juniper',
    category: 'land',
    price: 425,
    description: 'Twenty-one-day duck, quince, juniper and a sauce made from its own bones.',
    longDescription:
      'The duck is aged for twenty-one days in our drying room, then roasted slowly over embers. It rests for as long as it cooked. On the plate: sliced breast, a glazed leg, quince cooked in its own juice, and a sauce reduced from bones, juniper and a splash of port. Nothing on the plate is accidental.',
    image: 'dish-duck',
    imageAlt: 'Sliced aged duck with quince and sauce, served by a waiter',
    ingredients: ['Aged duck', 'Quince', 'Juniper', 'Port', 'Duck liver', 'Thyme'],
    allergens: ['Sulphites'],
    dietary: ['gluten-free', 'signature'],
    pairing: { name: 'Pinot Noir, Volnay Premier Cru', producer: 'Domaine de Montille', notes: 'Wild cherry, forest floor, fine tannin.', price: 325 },
    chefNote: 'Age it longer than feels comfortable. Duck reveals itself in the last week.',
    story:
      'We began ageing duck in 2019, in a small humidity-controlled room behind the wine cellar. It was an experiment that went wrong twice before it went right. The third attempt is still on the menu.',
    season: 'Winter',
    available: true,
    signature: true,
  },
  {
    slug: 'dry-aged-ribeye-bone-marrow-onion',
    name: 'Dry-Aged Ribeye, Bone Marrow & Onion',
    category: 'land',
    price: 495,
    description: 'Sixty-day ribeye, bone marrow, black onion and a dark, generous sauce.',
    longDescription:
      'Ribeye from a small herd in Jutland, dry-aged for sixty days and grilled over birch coals. Bone marrow is whipped into the sauce; black onions are roasted whole in the embers until soft, then peeled and glazed. It is the most direct plate on our menu, and the one guests write to us about.',
    image: 'dish-ribeye',
    imageAlt: 'Dry-aged ribeye with onions and bone marrow sauce',
    ingredients: ['Dry-aged ribeye', 'Bone marrow', 'Onion', 'Birch charcoal', 'Aged vinegar', 'Mustard seed'],
    allergens: ['Milk'],
    dietary: ['gluten-free'],
    pairing: { name: 'Barolo, Brunate', producer: 'Giuseppe Rinaldi', notes: 'Rose, tar, anise. Do not hurry it.', price: 395 },
    chefNote: 'A steak is not a statement. It is a pleasure. We treat it accordingly.',
    story:
      'The beef comes from a farm of fewer than forty cattle. We buy the whole animal and use every cut; what cannot be served is aged for the staff table.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'charred-leek-hazelnut-aged-cheese',
    name: 'Charred Leek, Hazelnut & Aged Cheese',
    category: 'garden',
    price: 225,
    description: 'Leeks burned in the embers, hazelnut praline, aged cheese and a sweet onion broth.',
    longDescription:
      'Leeks are buried in the embers until their outer layers blacken; inside, they steam in their own sweetness. We serve them with a praline of roasted hazelnuts, shaved aged cheese and a broth made from charred onion skins. It tastes of smoke, soil and late winter.',
    image: 'dish-charred',
    imageAlt: 'Charred leeks with hazelnut and cheese',
    ingredients: ['Leeks', 'Hazelnut', 'Aged cheese', 'Onion', 'Rosemary', 'Seaweed salt'],
    allergens: ['Nuts', 'Milk'],
    dietary: ['vegetarian', 'gluten-free'],
    pairing: { name: 'Chenin Blanc, Sec', producer: 'Domaine Huet', notes: 'Quince, lanolin, salt.', price: 195 },
    chefNote: 'Burn it. The whole flavour of the garden is in the black edges.',
    story:
      'Our leeks come from a market garden outside Roskilde, where they are harvested after the first frost. The ember oven runs at service temperature all evening; anything that fits goes in.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'celeriac-coffee-truffle',
    name: 'Celeriac, Coffee & Truffle',
    category: 'garden',
    price: 245,
    description: 'Celeriac baked in salt, coffee caramel, winter truffle and toasted buckwheat.',
    longDescription:
      'A whole celeriac is baked in a salt crust for four hours, then carved at the pass. Coffee caramel brings bitterness; truffle brings perfume; buckwheat brings a dry, nutty crunch. It is a plate for people who think vegetables are the main event — because, sometimes, they are.',
    image: 'plate-flowers',
    imageAlt: 'A garden plate with edible flowers and vegetables',
    ingredients: ['Celeriac', 'Coffee', 'Winter truffle', 'Buckwheat', 'Cream', 'Salt'],
    allergens: ['Milk'],
    dietary: ['vegetarian', 'gluten-free'],
    pairing: { name: 'Sake, Junmai Daiginjo', producer: 'Kokuryu', notes: 'Pear skin, rice, a clean finish.', price: 165 },
    chefNote: 'The best thing you can do to celeriac is leave it alone for four hours.',
    story:
      'This dish began as a staff meal. It was too good to keep downstairs. The salt crust is broken open at the table, which is the only theatrical thing we allow ourselves.',
    season: 'Winter',
    available: true,
  },
  {
    slug: 'sea-buckthorn-tart-brown-butter-marigold',
    name: 'Sea Buckthorn Tart, Brown Butter & Marigold',
    category: 'sweet',
    price: 165,
    description: 'A crisp tart with sea buckthorn curd, brown butter cream and marigold.',
    longDescription:
      'The tart shell is thin enough to see light through. Inside, a curd of sea buckthorn and orange is set just until it holds; brown butter cream is spooned on top. Marigold petals are scattered last. It is sharp, buttery and the colour of a winter sunset.',
    image: 'dish-sea-buckthorn',
    imageAlt: 'A red sea buckthorn tart with cream and a crisp tuile',
    ingredients: ['Sea buckthorn', 'Brown butter', 'Egg', 'Heritage wheat', 'Marigold', 'Cream'],
    allergens: ['Gluten', 'Milk', 'Egg'],
    dietary: ['vegetarian'],
    pairing: { name: 'Tokaji, Late Harvest', producer: 'Disznókő', notes: 'Apricot, honey, bright acidity.', price: 145 },
    chefNote: 'Winter needs a little acid. This is the plate that ends the evening properly.',
    story:
      'Sea buckthorn grows in the dunes along the west coast. We pick what we can in early autumn and freeze it; the last batch carries us to the end of February.',
    season: 'Autumn & winter',
    available: true,
    signature: true,
  },
  {
    slug: 'buttermilk-pine-honey',
    name: 'Buttermilk, Pine & Honey',
    category: 'sweet',
    price: 155,
    description: 'Buttermilk ice, pine caramel, honeycomb and a warm rye crumb.',
    longDescription:
      'Buttermilk is frozen slowly so it stays soft, then served over pine caramel and a warm crumb of rye. Honeycomb is made to order and shatters at the table. It is a quiet dessert, with a long, resinous finish.',
    image: 'dish-buttermilk',
    imageAlt: 'Buttermilk dessert with red fruit and cream',
    ingredients: ['Buttermilk', 'Pine', 'Honey', 'Rye', 'Cream', 'Egg'],
    allergens: ['Milk', 'Gluten', 'Egg'],
    dietary: ['vegetarian'],
    pairing: { name: 'Riesling, Auslese', producer: 'Joh. Jos. Prüm', notes: 'Nectarine, slate, a whisper of sweetness.', price: 155 },
    chefNote: 'A dessert can be cold and still feel like a welcome.',
    story:
      'Pine shoots are collected in May, when they are still soft, and steeped in sugar for a syrup we keep all year. The honey comes from hives on the roof of our Aarhus restaurant.',
    season: 'All year',
    available: true,
  },
  {
    slug: 'dark-chocolate-rye-smoked-cream',
    name: 'Dark Chocolate, Rye & Smoked Cream',
    category: 'sweet',
    price: 175,
    description: 'Seventy-two percent chocolate, toasted rye, smoked cream and a little sea salt.',
    longDescription:
      'A thin disc of chocolate ganache sits over toasted rye, smoked cream and a pinch of sea salt. The chocolate is from a small maker in Vejle who roasts beans in small batches; the smoke comes from beechwood. It is dark, savoury and not quite as sweet as you expect.',
    image: 'dish-chocolate',
    imageAlt: 'Dark chocolate dessert with toasted crumble',
    ingredients: ['Dark chocolate', 'Rye', 'Cream', 'Beechwood smoke', 'Sea salt'],
    allergens: ['Milk', 'Gluten'],
    dietary: ['vegetarian'],
    pairing: { name: 'Banyuls, Rimage', producer: 'Domaine de la Rectorie', notes: 'Black cherry, cocoa, mountain herbs.', price: 135 },
    chefNote: 'The last bite should leave you wanting one more evening.',
    story:
      'This dessert was written the week our pastry chef, Tobias, joined in 2020. It has not changed since. He says changing it would be like rewriting a good ending.',
    season: 'All year',
    available: true,
  },
]

export interface TastingMenu {
  slug: string
  name: string
  courses: number
  price: number
  pairing: number
  description: string
  includes: string[]
  note: string
}

export const tastingMenus: TastingMenu[] = [
  {
    slug: 'ember',
    name: 'Ember',
    courses: 7,
    price: 1450,
    pairing: 950,
    description: 'The essential Vespera. Seven courses drawn from the fire, the sea and the winter garden.',
    includes: ['Gougères', 'Oyster & caviar', 'Arctic char', 'Celeriac', 'Aged duck', 'Sea buckthorn', 'Petits fours'],
    note: 'Served Tuesday to Saturday, 17:30–21:00.',
  },
  {
    slug: 'solstice',
    name: 'Solstice',
    courses: 11,
    price: 2150,
    pairing: 1450,
    description: 'The long evening. Eleven courses, including the dishes that rarely leave the kitchen.',
    includes: ['The full winter menu', 'Extra cellar course', 'Ribeye & bone marrow', 'Cheese trolley', 'Two desserts', 'Petits fours'],
    note: 'Allow three and a half hours. Served in the main room.',
  },
  {
    slug: 'terroir',
    name: 'Terroir',
    courses: 9,
    price: 1250,
    pairing: 850,
    description: 'A vegetable-led menu built from the market garden, with two optional dairy courses.',
    includes: ['Charred leek', 'Celeriac & truffle', 'Winter squash', 'Aged cheese', 'Buttermilk & pine', 'Petits fours'],
    note: 'Vegan version available with 48 hours notice.',
  },
]

export const seasonal = {
  name: 'Hibernal',
  season: 'Winter 2026 / 27',
  availableFrom: '2026-12-01',
  availableTo: '2027-02-28',
  intro:
    'The winter table is built around embers, roots and the cold pantry. It is the season we cook most quietly: fewer ingredients, longer methods, deeper flavour.',
  courses: [
    { no: 'I', title: 'Gougères, Comté & truffle honey', dish: 'gougeres-comte-truffle-honey' },
    { no: 'II', title: 'Oyster, sea buckthorn & Oscietra', dish: 'oyster-sea-buckthorn-oscietra' },
    { no: 'III', title: 'Sourdough, cultured butter & seaweed salt', dish: 'sourdough-cultured-butter-seaweed-salt' },
    { no: 'IV', title: 'Scallop, lovage & brown butter', dish: 'scallop-lovage-brown-butter' },
    { no: 'V', title: 'Charred leek, hazelnut & aged cheese', dish: 'charred-leek-hazelnut-aged-cheese' },
    { no: 'VI', title: 'Turbot, cauliflower & seaweed butter', dish: 'turbot-cauliflower-seaweed-butter' },
    { no: 'VII', title: 'Aged duck, quince & juniper', dish: 'aged-duck-quince-juniper' },
    { no: 'VIII', title: 'Celeriac, coffee & truffle', dish: 'celeriac-coffee-truffle' },
    { no: 'IX', title: 'Sea buckthorn tart, brown butter & marigold', dish: 'sea-buckthorn-tart-brown-butter-marigold' },
    { no: 'X', title: 'Dark chocolate, rye & smoked cream', dish: 'dark-chocolate-rye-smoked-cream' },
    { no: 'XI', title: 'Petits fours & the last glass', dish: '' },
  ],
}
