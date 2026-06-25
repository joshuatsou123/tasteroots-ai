import { Product } from '@/types';

export const defaultProducts: Product[] = [
  {
    id: 'taiwanese-soy-sauce',
    name: 'Traditional Taiwanese Soy Sauce',
    category: 'Condiments',
    origin: 'Yunlin, Taiwan',
    price: 18.99,
    image: '',
    emoji: '🫙',
    bgGradient: 'from-amber-400 to-orange-500',
    brand: 'Yunlin Heritage Brewing',
    shortDescription:
      'Slow-fermented black bean soy sauce aged 180 days in traditional earthen urns — deep, complex umami in every drop.',
    ingredients: [
      'Black soybeans',
      'Wheat',
      'Sea salt',
      'Purified mountain water',
      'Traditional koji fermentation culture',
    ],
    story:
      'Founded in 1958, Yunlin Heritage Brewing has been producing traditional soy sauce using century-old fermentation methods passed down through three generations of the Chen family. Each batch is handcrafted with care, ensuring that every bottle delivers the same authentic flavor that has been cherished by Taiwanese families for decades. The family refuses to scale beyond 2,000 bottles per season, believing that true quality cannot be rushed.',
    culturalBackground:
      "Soy sauce has been central to Taiwanese cuisine for over 400 years, introduced through Chinese immigrants and refined by indigenous fermentation techniques. In Yunlin County — a major soybean-growing region — small-batch soy sauce production became a cultural art form. Traditional soy sauce (醬油) is not merely a condiment; it is the soul of countless Taiwanese dishes, from lu rou fan (braised pork rice) to three-cup chicken. The dark, molasses-like soy sauce of Yunlin is distinct from Japanese or Korean varieties: richer, sweeter, and earthier.",
    process:
      'Black soybeans and wheat are roasted and mixed with a traditional koji mold culture. The mixture ferments in open earthen urns outdoors for 180 days, allowing natural temperature cycles to develop complex Maillard flavours. The mash is pressed in wooden frames, filtered through cotton cloth, and aged further in smaller crocks. No artificial preservatives, colorings, MSG, or caramel are added at any stage.',
    bestUses: [
      'Braised pork rice (Lu Rou Fan)',
      'Three-cup chicken (San Bei Ji)',
      'Dumpling dipping sauce',
      'Marinades and glazes',
      'Stir-fry seasoning',
      'Ramen and noodle soups',
    ],
    recipes: [
      {
        name: 'Classic Lu Rou Fan (Braised Pork Rice)',
        description:
          "Taiwan's iconic comfort food — tender braised pork belly in a rich, savory soy glaze served over steamed jasmine rice.",
        steps: [
          'Cube 600 g pork belly into 2 cm pieces and blanch in boiling water for 3 minutes; drain.',
          'Thinly slice 4 shallots and fry in 2 tbsp oil until golden and crispy; set aside.',
          'In the same pan, brown pork belly pieces for 3–4 minutes.',
          'Add 4 tbsp TasteRoots Soy Sauce, 1 tbsp dark soy sauce, 1 tsp five-spice powder, and 2 tbsp rice wine.',
          'Add 1 cup water and 1 tbsp brown sugar; stir to combine.',
          'Simmer covered on low heat for 50–60 minutes, stirring occasionally, until sauce thickens.',
          'Serve over steamed jasmine rice topped with the crispy shallots, a braised egg, and pickled mustard greens.',
        ],
      },
      {
        name: 'Three-Cup Chicken (San Bei Ji)',
        description:
          'A fragrant Taiwanese classic made with one cup each of soy sauce, sesame oil, and rice wine.',
        steps: [
          'Cut 1 kg bone-in chicken into bite-sized pieces.',
          'Heat 3 tbsp sesame oil in a clay pot or wok over medium-high heat.',
          'Fry 8 whole garlic cloves and 6 thin slices of ginger until fragrant and lightly golden.',
          'Add chicken; cook undisturbed for 3 minutes then stir until all pieces are browned.',
          'Pour in 3 tbsp soy sauce, 3 tbsp rice wine, and 1 tbsp sugar.',
          'Cook on high heat, stirring frequently, until sauce reduces to a sticky glaze.',
          'Add a generous handful of fresh Thai basil; toss once and serve immediately over rice.',
        ],
      },
    ],
  },

  {
    id: 'alishan-oolong-tea',
    name: 'Alishan High Mountain Oolong Tea',
    category: 'Beverages',
    origin: 'Alishan, Chiayi County, Taiwan',
    price: 32.99,
    image: '',
    emoji: '🍵',
    bgGradient: 'from-emerald-400 to-teal-600',
    brand: 'Alishan Cloud Garden',
    shortDescription:
      'Hand-picked high-mountain oolong grown at 1,400 m elevation — distinctive floral, creamy, and honey notes in every steep.',
    ingredients: [
      '100% Camellia sinensis (Qingxin cultivar)',
      'High-altitude mountain terroir',
      'Spring harvest, hand-picked two-leaves-and-a-bud',
    ],
    story:
      "Alishan Cloud Garden was established by the Lin family, who have farmed the misty slopes of Alishan Mountain since the 1970s. At elevations exceeding 1,400 meters, the tea plants grow slowly in cool mist and mineral-rich volcanic soil, producing leaves with remarkable depth and natural sweetness. Every spring and winter harvest, the family hand-picks only the finest two leaves and a bud in the early morning hours before the mist burns away. A family that chooses tradition over yield, they produce fewer than 300 kg per season.",
    culturalBackground:
      "Taiwan's high-mountain oolong teas are considered among the finest in the world. Alishan, meaning 'Ali Mountain,' is a sacred cultural and natural landmark. The indigenous Tsou people have revered this land for centuries. Tea cultivation began during Japanese colonial rule (1895–1945) and evolved into a source of profound cultural pride. The unique microclimate — cool temperatures, frequent cloud cover, and dramatic 10–15°C day-night temperature swings — creates the distinctive floral and creamy character that makes Alishan oolong legendary. Taiwanese tea culture elevates drinking tea from beverage to a meditative art form (gongfu cha).",
    process:
      'Leaves are harvested by hand in early morning when dew still clings to the garden. They are sun-withered on bamboo trays for 4–6 hours, then lightly oxidized (20–30%) through hand-tossing and resting cycles. The leaves are briefly heated in a hot wok to halt oxidation, then repeatedly rolled into tight jade-green pearls. Slow charcoal drying at low temperature locks in the aroma. The pearls unfurl beautifully across multiple infusions.',
    bestUses: [
      'Traditional gongfu cha ceremony',
      'Afternoon tea with Taiwanese pastries',
      'Oolong milk latte',
      'Cold-brew iced tea',
      'Meditative morning ritual',
    ],
    recipes: [
      {
        name: 'Traditional Gongfu Oolong Brewing',
        description:
          'Experience the full complexity of Alishan oolong through the meditative art of gongfu cha — multiple short infusions that reveal new dimensions each time.',
        steps: [
          'Warm a small clay teapot or gaiwan by filling it with hot water; discard.',
          'Add 6–7 g of tea (about 1 heaped tsp per 100 ml).',
          'Pour 85°C water over leaves for a 10-second "rinse" steep to awaken the leaves; discard this rinse.',
          'First brew: steep 45 seconds, pour into a fairness pitcher, then into teacups.',
          'Each subsequent steep: add 15 seconds. The tea yields 5–7 excellent infusions.',
          'Notice how the first infusion is floral and grassy, the middle are creamy and honeyed, and later ones reveal roasted depth.',
        ],
      },
      {
        name: 'Alishan Oolong Milk Tea',
        description:
          'A refined take on milk tea using premium oolong for sophisticated floral depth instead of bitter black tea.',
        steps: [
          'Brew 8 g of oolong in 150 ml of 85°C water for 3 minutes; strain.',
          'Froth or heat 200 ml of whole milk or oat milk until steaming but not boiling.',
          'Combine brewed tea and milk; sweeten with honey to taste.',
          'Pour over ice for iced version, or enjoy warm for a cozy latte.',
          'Optional: dust with a small pinch of cinnamon for warmth.',
        ],
      },
    ],
  },

  {
    id: 'pineapple-cake-gift-box',
    name: 'Pineapple Cake Gift Box',
    category: 'Pastries & Sweets',
    origin: 'Taipei, Taiwan',
    price: 24.99,
    image: '',
    emoji: '🍰',
    bgGradient: 'from-yellow-400 to-pink-400',
    brand: 'Golden Phoenix Patisserie',
    shortDescription:
      "Taiwan's most iconic pastry gift — buttery shortbread filled with tangy-sweet pineapple jam. 12 individually wrapped cakes.",
    ingredients: [
      'Premium European butter',
      'Cake flour',
      'Egg yolks',
      'Milk powder',
      'Cane sugar',
      'Taiwanese golden diamond pineapple',
      'Winter melon',
      'Maltose',
    ],
    story:
      "Golden Phoenix Patisserie has been crafting pineapple cakes in Taipei's Da'an District since 1983. Chef Wu Mei-Ling perfected her recipe over a decade of testing, sourcing pineapples exclusively from Tainan's golden diamond farms and cooking the jam slowly in a copper vat with a traditional wooden paddle. Today, her daughter continues the tradition, hand-molding each cake in antique wooden molds. Each box contains 12 individually foil-wrapped cakes.",
    culturalBackground:
      "Pineapple cake (鳳梨酥, fènglí sū) is perhaps Taiwan's most beloved traditional pastry. In Taiwanese dialect (Hokkien), pineapple is pronounced 'ong-lai,' meaning 'prosperity comes.' Originally served at weddings and gifted during Lunar New Year to symbolize good fortune, pineapple cakes evolved into Taiwan's signature souvenir. No visit to Taiwan is complete without bringing home a box. They represent the intersection of Japanese pastry technique (introduced during colonial rule), Chinese symbolism, and Taiwanese agricultural pride.",
    process:
      "The shortcrust pastry is made fresh daily with cold-diced European butter for a tender, crumbly texture. The pineapple filling is cooked in copper vats for 3–4 hours — fresh pineapple with a small proportion of winter melon to achieve the jammy, slightly fibrous texture that marks an authentic pineapple cake. Each cake is hand-weighed, wrapped in pastry dough, pressed into traditional wooden molds, and baked at precisely controlled temperatures until golden.",
    bestUses: [
      'Gift giving and souvenirs',
      'Afternoon tea pairing with oolong',
      'Wedding and celebration treats',
      'Corporate and holiday gifting',
      'Taiwanese cultural experience',
    ],
    recipes: [
      {
        name: 'Pineapple Cake High-Tea Pairing',
        description:
          "Elevate the pineapple cake experience with a classic Taiwanese-style afternoon tea spread.",
        steps: [
          'Brew a pot of Alishan oolong or Dong Ding oolong at 85°C.',
          'Allow tea to steep 90 seconds — this brings out honey and floral notes without bitterness.',
          'Arrange pineapple cakes on a celadon plate alongside some sliced fruit and a few almonds.',
          'Unwrap each cake just before eating to preserve the aroma.',
          'Take a small bite of the cake, let the buttery pastry dissolve, then sip tea.',
          'The floral tea cuts through the richness and highlights the tangy pineapple jam.',
        ],
      },
    ],
  },

  {
    id: 'handmade-chili-sauce',
    name: 'Handmade Chili Garlic Sauce',
    category: 'Condiments',
    origin: 'Chiayi City, Taiwan',
    price: 14.99,
    image: '',
    emoji: '🌶️',
    bgGradient: 'from-red-400 to-orange-600',
    brand: 'Pepper Family Farm',
    shortDescription:
      'Small-batch fermented chili sauce with roasted garlic and Sichuan pepper — bright heat, deep complexity, third-generation recipe.',
    ingredients: [
      'Fresh Taiwanese red chilies',
      'Roasted garlic',
      'Sichuan peppercorn',
      'Rice wine',
      'Sea salt',
      'Sesame oil',
      'Brown sugar',
      'Aged black vinegar',
    ],
    story:
      "The Huang family has been growing chilies and crafting hot sauce in Chiayi County for over 70 years. Grandma Huang created the original recipe in 1952 by combining her family's chili harvest with slow-fermentation techniques learned from Hakka neighbors. Today, her granddaughter Chen-Wei continues the tradition, hand-making each batch in small quantities — no more than 200 jars per run — to preserve the quality and care of the original recipe.",
    culturalBackground:
      "Chili sauce is deeply embedded in Taiwanese street food culture. From night-market beef noodle soup to oyster vermicelli and scallion pancakes, the right chili sauce elevates every dish. The Hakka people — who migrated to Taiwan from Guangdong province — developed a rich tradition of preserved and fermented condiments designed to survive long journeys. This sauce carries that Hakka heritage: built for preservation, bursting with flavor, and deeply tied to communal identity.",
    process:
      'Fresh red chilies are hand-sorted and briefly fermented with sea salt for 7 days to develop lactic complexity. Garlic is slow-roasted in sesame oil until golden and jammy. The fermented chilies, roasted garlic, and whole Sichuan peppercorns are coarsely ground on a traditional stone mill — leaving texture, not a paste. Rice wine and aged black vinegar are folded in, and the sauce simmers gently to meld flavors. Each batch rests 48 hours before bottling.',
    bestUses: [
      'Dipping sauce for dumplings and potstickers',
      'Beef noodle soup condiment',
      'Stir-fry base',
      'Hotpot dipping sauce',
      'Rice porridge (congee) topping',
      'Marinade for grilled meats and tofu',
    ],
    recipes: [
      {
        name: 'Spicy Garlic Noodles',
        description:
          'A quick weeknight dish that showcases the chili sauce as the hero flavor.',
        steps: [
          'Cook 200 g of wheat noodles or ramen until al dente; reserve ¼ cup of pasta water.',
          'Heat 2 tbsp neutral oil in a wok; add 4 minced garlic cloves until fragrant (30 sec).',
          'Add 2 tbsp chili sauce; stir-fry 30 seconds until slightly caramelized.',
          'Toss in cooked noodles and 1 tbsp soy sauce.',
          'Add pasta water gradually to loosen and form a glossy sauce.',
          'Top with sliced green onions, a soft-boiled egg, and toasted sesame seeds.',
          'Drizzle extra chili sauce on top for more heat.',
        ],
      },
      {
        name: 'Chili Garlic Dumpling Dipping Sauce',
        description:
          'The perfect two-minute sauce that transforms pan-fried or steamed dumplings.',
        steps: [
          'Combine 2 tbsp chili sauce, 1 tbsp soy sauce, 1 tsp sesame oil, and 1 tsp rice vinegar.',
          'Stir in 1 tsp finely minced fresh ginger.',
          'Optional: add ½ tsp toasted sesame seeds and thinly sliced green onions.',
          'Let sit 5 minutes for flavors to meld.',
          'Serve in a small dish alongside steamed or pan-fried dumplings.',
        ],
      },
    ],
  },

  {
    id: 'sun-dried-rice-noodles',
    name: 'Sun-Dried Thin Rice Noodles',
    category: 'Noodles & Grains',
    origin: 'Xinpu Township, Hsinchu, Taiwan',
    price: 12.99,
    image: '',
    emoji: '🍜',
    bgGradient: 'from-yellow-300 to-amber-500',
    brand: 'Hsinchu Wind Noodle Co.',
    shortDescription:
      "Artisan rice vermicelli sun-dried for 3 days by Taiwan's natural trade winds — 100% rice, silk-like texture, zero additives.",
    ingredients: [
      '100% Taiwanese round-grain rice',
      'Mountain spring water',
      'Sun and wind dried (no additives)',
    ],
    story:
      "Hsinchu's famous 'Nine-Knives Wind' (九降風) is the secret behind the finest rice vermicelli in Taiwan. Every autumn and winter, dry northerly winds sweep through Hsinchu at perfect conditions for drying noodles. The Liao family has been harnessing this natural phenomenon since 1947. Their rice vermicelli is made from only freshly stone-milled rice and spring water — nothing else — stretched and hung to dry naturally over three days. The family still lays bamboo poles across rooftop racks every season, a method unchanged for 75 years.",
    culturalBackground:
      "Hsinchu rice vermicelli (新竹米粉) is a protected regional specialty with over 300 years of history. The traditional production method has been recognized as intangible cultural heritage. The Hsinchu region's unique microclimate — strong, dry seasonal winds — creates ideal sun-drying conditions that produce a distinctive fine, chewy texture impossible to replicate elsewhere. Rice vermicelli is central to Taiwanese temple festivals and family gatherings, cooked in enormous portions to feed communities during Ghost Month and Lunar New Year.",
    process:
      'Premium Taiwanese round-grain rice is soaked for 6 hours and stone-milled into a rice flour slurry. The slurry is steamed into sheets, then extruded through fine bronze dies into hair-thin strands. Freshly made noodles are hung on bamboo poles outdoors for three days of sun and wind drying. The Nine-Knives Wind dries noodles from outside in, creating a firm exterior and tender interior that rehydrates beautifully and holds its shape when stir-fried.',
    bestUses: [
      'Stir-fried rice vermicelli (炒米粉)',
      'Soup noodles in light broth',
      'Cold sesame noodle salad',
      'Festival and temple ceremony dishes',
      'Scallion oil dry-tossed noodles',
    ],
    recipes: [
      {
        name: 'Classic Stir-Fried Rice Vermicelli (Chao Mi Fen)',
        description:
          "Taiwan's most beloved noodle dish — quick, savory, and deeply satisfying.",
        steps: [
          'Soak rice vermicelli in room-temperature water for 10–15 minutes until flexible (do not over-soak).',
          'Julienne 2 carrots and 100 g cabbage; rehydrate 3 dried shiitake mushrooms and slice them.',
          'Optional protein: slice 100 g pork loin or 100 g shrimp.',
          'Heat wok on high with 2 tbsp oil; stir-fry protein until cooked, add vegetables.',
          'Drain noodles and add to wok with 3 tbsp soy sauce, 1 tbsp oyster sauce, and 1 cup stock.',
          'Toss constantly on high heat until liquid is absorbed and noodles are tender (3–4 min).',
          'Finish with white pepper, a drizzle of sesame oil, and sliced green onions.',
        ],
      },
    ],
  },

  {
    id: 'fermented-black-bean-sauce',
    name: 'Fermented Black Bean Sauce',
    category: 'Condiments',
    origin: 'Nantou County, Taiwan',
    price: 16.99,
    image: '',
    emoji: '🫙',
    bgGradient: 'from-purple-500 to-indigo-700',
    brand: 'Nantou Mountain Fermentary',
    shortDescription:
      'Deep, earthy black bean sauce aged 6 months in mountain clay crocks — adds profound umami depth to any savory dish.',
    ingredients: [
      'Fermented black soybeans',
      'Garlic',
      'Sesame oil',
      'Aged rice wine',
      'Sea salt',
      'Chili flakes',
      'Brown sugar',
    ],
    story:
      "Deep in the mountains of Nantou County, surrounded by cypress forests and crystal-clear mountain streams, the Wu family operates a traditional fermentary established in 1935. The family's great-grandfather adapted Hakka fermentation techniques to Nantou's unique mountain climate, where cool temperatures and clean air slow-age the beans to extraordinary depth. Today, Wu Jing-Wei and her mother maintain the clay crock fermentation that has defined their product for four generations. They open fewer than 10 crocks per season.",
    culturalBackground:
      "Fermented black beans (豆豉, dòuchǐ) represent one of China and Taiwan's oldest preserved foods, with a history exceeding 2,000 years. Archaeological evidence of fermented beans has been found in Han dynasty tombs. In Taiwan's Hakka communities, black bean products are deeply tied to cultural identity and ceremonial food traditions. The Hakka people's history of migration across difficult terrain instilled a profound culinary tradition of preservation and fermentation — extending food's life became a survival art form, and that art now defines some of Taiwan's most celebrated flavors.",
    process:
      'Black soybeans are washed, soaked for 24 hours, and steamed until tender. A traditional koji culture is introduced and the beans ferment in warm, humid conditions for 5–7 days until coated in the characteristic white-yellow mold. The beans are packed in handmade earthen crocks with salt, garlic, and spices, sealed with lotus leaves and clay, and moved to cool mountain cellars for 6 months. During this time, complex enzyme activity transforms the beans into deeply layered, intensely umami-rich sauce.',
    bestUses: [
      'Steamed fish with black bean sauce',
      'Stir-fried clams and mussels',
      'Braised spare ribs',
      'Tofu and eggplant dishes',
      'Fried rice enhancement',
      'Noodle sauce base',
    ],
    recipes: [
      {
        name: 'Steamed Silken Tofu with Black Bean Sauce',
        description:
          'A simple yet profound vegetarian dish that lets the fermented black bean sauce be the star.',
        steps: [
          'Slice 400 g silken tofu into 2 cm thick pieces and arrange in a heatproof steaming dish.',
          'Mix 2 tbsp black bean sauce, 1 tbsp light soy sauce, 1 tsp sesame oil, 3 minced garlic cloves, and 1 tsp fresh ginger.',
          'Spoon the sauce generously and evenly over the tofu.',
          'Steam over high heat for 8–10 minutes until tofu is heated through.',
          'Heat 2 tbsp neutral oil in a small pan until just smoking; pour carefully over tofu.',
          'Garnish with sliced red chili, green onion curls, and toasted sesame seeds.',
          'Serve immediately with steamed rice.',
        ],
      },
      {
        name: 'Black Bean Sauce Clams Stir-Fry',
        description:
          'A classic Taiwanese restaurant dish that showcases the harmony between ocean and fermented flavors.',
        steps: [
          'Purge 500 g littleneck clams in cold salted water for 30 minutes; rinse thoroughly.',
          'Heat wok over high heat with 2 tbsp oil; add 4 minced garlic cloves, 1 tsp grated ginger, and 1 sliced chili until fragrant.',
          'Add 2 tbsp black bean sauce; stir-fry 30 seconds until caramelized.',
          'Add clams and toss to coat evenly.',
          'Pour in 3 tbsp rice wine; cover and cook 2–3 minutes until all shells have opened.',
          'Discard any unopened shells; taste and adjust seasoning.',
          'Serve immediately topped with fresh Thai basil.',
        ],
      },
    ],
  },
];
