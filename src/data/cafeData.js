export const AESTHETIC_PALETTE = [
  { name: 'Sunlit Oat', hex: '#F7F2EA', meaning: 'Morning light across linen curtains' },
  { name: 'Toasted Caramel', hex: '#C47B43', meaning: 'Slow-melted jaggery & espresso crema' },
  { name: 'Terracotta Clay', hex: '#B55D3C', meaning: 'Hand-thrown pottery & plaster walls' },
  { name: 'Dusty Sage', hex: '#677961', meaning: 'Olive leaves & ceremonial Uji matcha' },
  { name: 'Roasted Espresso', hex: '#231914', meaning: 'Small-batch dark roast & vinyl nights' },
]

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Favorites' },
  { id: 'espresso', label: 'Espresso & Slow Brew' },
  { id: 'chai', label: 'House Chai & Matcha' },
  { id: 'cold', label: 'Iced & Cold Brew' },
  { id: 'bakery', label: 'Warm Artisanal Bakery' },
  { id: 'cheesecake', label: 'Artisanal Cheesecakes' },
  { id: 'brunch', label: 'Cozy Plates & Desserts' },
]

export const MENU_ITEMS = [
  {
    id: 'jaggery-cinnamon-latte',
    name: 'Spiced Jaggery Oat Latte',
    category: 'espresso',
    price: 280,
    temp: 'Hot',
    badge: 'House Signature',
    notes: 'Ceylon cinnamon · organic gur · velvety crema',
    description:
      'Double-shot Chikmagalur Arabica folded with slow-melted organic jaggery, freshly grated nutmeg, and micro-foamed oat milk.',
    roast: 'Medium Roast · 100% Arabica',
    image: '/images/latte-pour.jpg',
  },
  {
    id: 'estate-v60-pourover',
    name: 'Ratnagiri Estate V60 Pour-Over',
    category: 'espresso',
    price: 260,
    temp: 'Hot',
    badge: 'Single Origin',
    notes: 'Roasted hazelnut · mandarin peel · dark cocoa',
    description:
      'Hand-poured slowly over 3 minutes in a ceramic dripper to reveal silky clarity, floral sweetness, and a warm lingering finish.',
    roast: 'Light-Medium · Washed Process',
    image: '/images/pour-over.jpg',
  },
  {
    id: 'kulhad-cardamom-chai',
    name: 'Chauhan’s Hearth Masala Chai',
    category: 'chai',
    price: 210,
    temp: 'Hot',
    badge: 'Cozy Classic',
    notes: 'Crushed green elaichi · ginger root · Assam CTC',
    description:
      'Slow-simmered single-estate Assam leaf infused with hand-pounded cardamom, star anise, and caramelized milk foam.',
    roast: 'Slow Steeped · Small Kettle',
    image: '/images/chai-masala.jpg',
  },
  {
    id: 'iced-gur-coldbrew',
    name: 'Velvet Cold Brew & Gur Cream',
    category: 'cold',
    price: 295,
    temp: 'Iced',
    badge: 'Bestseller',
    notes: '18-hour steep · toasted caramel · cloud foam',
    description:
      'Low-acidity 18-hour cold brew poured over crystal ice and crowned with a cascading ribbon of lightly salted jaggery sweet cream.',
    roast: 'Dark-Medium · 18h Cold Steep',
    image: '/images/iced-coldbrew.jpg',
  },
  {
    id: 'cardamom-morning-croissant',
    name: 'Warm Honey Cardamom Croissant',
    category: 'bakery',
    price: 240,
    temp: 'Warm',
    badge: 'Baked at 7 AM',
    badgeTone: 'sage',
    notes: 'Cultured French butter · wildflower honey glaze',
    description:
      '27 shatteringly flaky laminated layers brushed with warm cardamom-honey syrup and dusted with toasted crushed pistachios.',
    roast: 'Baked Fresh Every Morning',
    image: '/images/bakery-croissant.jpg',
  },
  {
    id: 'cinnamon-brioche-knot',
    name: 'Brown-Butter Cinnamon Brioche',
    category: 'bakery',
    price: 260,
    temp: 'Warm',
    badge: 'Baker’s Pick',
    badgeTone: 'sage',
    notes: 'Toasted pecan · Madagascar vanilla glaze',
    description:
      'Pillow-soft braided brioche swirled with browned butter and Ceylon cinnamon, served warm from our terracotta stone deck oven.',
    roast: 'Served Warm · Pairs with V60',
    image: '/images/cinnamon-brioche.jpg',
  },
  {
    id: 'ceremonial-honey-matcha',
    name: 'Forest Honey Ceremonial Matcha',
    category: 'chai',
    price: 320,
    temp: 'Hot / Iced',
    badge: 'Botanical Calm',
    badgeTone: 'sage',
    notes: 'Uji stone-ground · raw forest honey · oat silk',
    description:
      'Hand-whisked ceremonial Uji matcha layered gently over warm steamed oat milk and a delicate drizzle of Himalayan wildflower honey.',
    roast: 'Calm Focus · Antioxidant Rich',
    image: '/images/matcha-latte.jpg',
  },
  {
    id: 'hazelnut-mocha-hearth',
    name: 'Roasted Hazelnut Dark Mocha',
    category: 'espresso',
    price: 310,
    temp: 'Hot',
    badge: 'Evening Treat',
    notes: '70% Kerala cacao · Piedmont hazelnut · espresso',
    description:
      'Single-origin dark chocolate ganache melted directly into fresh espresso and finished with toasted hazelnut praline crumbs.',
    roast: 'Rich & Velvety · Comfort Cup',
    image: '/images/dark-mocha.jpg',
  },
  {
    id: 'saffron-orange-tonic',
    name: 'Espresso Orange Blossom Tonic',
    category: 'cold',
    price: 290,
    temp: 'Iced',
    badge: 'Sunlit Refresh',
    notes: 'Sparkling botanicals · blood orange · bright crema',
    description:
      'Chilled floral espresso floated over crisp artisanal tonic, burnt orange zest, and a sprig of fresh garden rosemary.',
    roast: 'Bright & Sparkling · Afternoon Lift',
    image: '/images/espresso-tonic.jpg',
  },
  {
    id: 'fig-pistachio-tart',
    name: 'Roasted Fig & Pistachio Tart',
    category: 'brunch',
    price: 340,
    temp: 'Warm',
    badge: 'Seasonal Bake',
    badgeTone: 'sage',
    notes: 'Honeyed black figs · almond frangipane · sea salt',
    description:
      'Caramelized orchard figs nestled into crisp almond shortcrust with warm frangipane and crushed Iranian pistachios.',
    roast: 'Handcrafted Daily · Limited Batch',
    image: '/images/fig-tart.jpg',
  },
  {
    id: 'sourdough-truffle-toast',
    name: 'Herbed Mushroom Sourdough Tartine',
    category: 'brunch',
    price: 380,
    temp: 'Warm',
    badge: 'All-Day Brunch',
    notes: 'Country sourdough · whipped ricotta · thyme butter',
    description:
      'Char-grilled 36-hour fermented sourdough topped with whipped lemon ricotta, garlic-thyme cremini mushrooms, and toasted pine nuts.',
    roast: 'Served 8 AM – 6 PM · Vegetarian',
    image: '/images/sourdough-toast.jpg',
  },
  {
    id: 'kashmiri-kahwa-infusion',
    name: 'Saffron Rose Kashmiri Kahwa',
    category: 'chai',
    price: 245,
    temp: 'Hot',
    badge: 'Aromatic Calm',
    badgeTone: 'sage',
    notes: 'Pampore saffron · dried rose petals · toasted almond',
    description:
      'Delicate green tea leaves steeped with whole green cardamom, cinnamon bark, golden saffron strands, and slivered almonds.',
    roast: 'Soothing & Floral · Evening Favorite',
    image: '/images/kashmiri-kahwa.jpg',
  },
  {
    id: 'biscoff-speculoos-cheesecake',
    name: 'Lotus Biscoff Speculoos Cheesecake',
    category: 'cheesecake',
    price: 340,
    temp: 'Chilled',
    badge: 'Bestseller',
    notes: 'Crunchy caramelized speculoos · melted Biscoff drizzle · vanilla cream',
    description:
      'Velvety slow-baked cream cheese layered over a buttery spiced Biscoff biscuit crust, crowned with warm melted speculoos cookie butter and golden biscuit crumble.',
    roast: 'Chilled 12h · Pairs with V60 Pour-Over',
    image: '/images/cheesecake-biscoff.jpg',
  },
  {
    id: 'wild-blueberry-cheesecake',
    name: 'Wild Mountain Blueberry Cheesecake',
    category: 'cheesecake',
    price: 360,
    temp: 'Chilled',
    badge: 'Fresh Fruit Glaze',
    badgeTone: 'sage',
    notes: 'Simmered wild blueberries · Madagascar vanilla bean · graham crust',
    description:
      'Silky New York-style baked cheesecake topped with a rich, glossy compote of whole wild mountain blueberries and fresh lemon zest.',
    roast: 'Chilled 12h · Pairs with Iced Cold Brew',
    image: '/images/cheesecake-blueberry.jpg',
  },
  {
    id: 'pista-saffron-cheesecake',
    name: 'Royal Roasted Pistachio Cheesecake',
    category: 'cheesecake',
    price: 380,
    temp: 'Chilled',
    badge: 'Signature Luxe',
    badgeTone: 'sage',
    notes: 'Iranian pistachio praline · crushed pista · cardamom essence',
    description:
      'Creamy slow-set cheesecake infused with fragrant green cardamom and pure pistachio paste, finished with roasted crushed pistachios and saffron cream.',
    roast: 'Chilled 12h · Pairs with Kashmiri Kahwa',
    image: '/images/cheesecake-pista.jpg',
  },
  {
    id: 'molten-lava-cookie',
    name: 'Warm Molten Cookie',
    category: 'cheesecake',
    price: 550,
    temp: 'Warm & Gooey',
    badge: 'Chef’s Sensation',
    notes: 'Gooey molten chocolate core · Belgian dark fudge · artisanal dish',
    description:
      'A warm, freshly baked deep-chocolate cookie served in an artisanal ceramic bowl, featuring a rich molten fudge center that flows luxuriously with every spoonful.',
    roast: 'Baked Fresh to Order · Pairs with V60 Pour-Over',
    image: '/images/molten-cookie.jpg',
  },
]

export const MOOD_PAIRINGS = [
  {
    id: 'rainy-reading',
    title: 'Rainy Day Reading',
    subtitle: 'Soft pages & quiet warmth',
    pairingName: 'Hearth Masala Chai + Cinnamon Brioche',
    baristaNote: 'Curated for slow chapters by the window',
    description:
      'A fragrant, ginger-spiced masala chai that wraps your hands in warmth, paired with a pillowy brown-butter brioche torn piece by piece.',
    tags: ['Spiced & Comforting', 'Window Nook Favorite', 'Low Caffeine'],
    price: 440,
    menuItemIds: ['kulhad-cardamom-chai', 'cinnamon-brioche-knot'],
    image: '/images/chai-masala.jpg',
  },
  {
    id: 'slow-sunday',
    title: 'Slow Golden Morning',
    subtitle: 'Sunbeams & unhurried sips',
    pairingName: 'Spiced Jaggery Latte + Cardamom Croissant',
    baristaNote: 'Our signature Chauhan’s morning ritual',
    description:
      'Velvety jaggery oat microfoam meets our shatteringly crisp 7 AM honey-cardamom croissant. Pure sunlit cafe serenity.',
    tags: ['Sweet & Velvety', 'Most Loved Duo', 'Freshly Laminated'],
    price: 490,
    menuItemIds: ['jaggery-cinnamon-latte', 'cardamom-morning-croissant'],
    image: '/images/bakery-croissant.jpg',
  },
  {
    id: 'deep-focus',
    title: 'Creative Deep Work',
    subtitle: 'Crisp clarity & calm energy',
    pairingName: 'Ratnagiri V60 Pour-Over + Forest Matcha',
    baristaNote: 'Clean botanical focus without the jitters',
    description:
      'Start with the bright mandarin clarity of our hand-poured V60, or linger into the afternoon with calm stone-ground ceremonial matcha.',
    tags: ['Single Origin', 'Clean Focus', 'Barista Brew Bar'],
    price: 540,
    menuItemIds: ['estate-v60-pourover', 'ceremonial-honey-matcha'],
    image: '/images/pour-over.jpg',
  },
  {
    id: 'warm-catchup',
    title: 'Unrushed Catch-Up',
    subtitle: 'Laughter across warm oak tables',
    pairingName: 'Velvet Cold Brew + Hazelnut Dark Mocha',
    baristaNote: 'One chilled, one cozy — made for sharing',
    description:
      'Sweet jaggery cold brew clouds alongside our decadent 70% dark chocolate hazelnut mocha, perfect for lingering conversations.',
    tags: ['Shareable Duo', 'Iced & Cozy', 'Evening Favorite'],
    price: 570,
    menuItemIds: ['iced-gur-coldbrew', 'hazelnut-mocha-hearth'],
    image: '/images/iced-coldbrew.jpg',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'sunlit-hall',
    title: 'Morning Light Across Oak Tables',
    tag: 'The Main Sanctuary',
    description:
      'Arched windows, billowing linen drapes, and the comforting hum of fresh espresso pulling at 7:30 AM.',
    span: 'span-7',
    image: '/images/hero-cafe.jpg',
  },
  {
    id: 'velvet-pour',
    title: 'Hand-Poured Microfoam Ritual',
    tag: 'At The Espresso Bar',
    description:
      'Every latte is poured in small-batch stoneware cups thrown by local studio potters.',
    span: 'span-5',
    image: '/images/latte-pour.jpg',
  },
  {
    id: 'reading-nook',
    title: 'Golden Pendant Lamps & Evening Glow',
    tag: 'Candlelight Corner',
    description:
      'Glowing marquee bulbs, forest-green pendant shades, and acoustic vinyl playlists as dusk settles in.',
    span: 'span-5',
    image: '/images/reading-nook.jpg',
  },
  {
    id: 'morning-bake',
    title: 'Warm From The Stone Oven',
    tag: '7:00 AM Bake',
    description:
      'Cardamom croissants, fig tarts, and cinnamon brioche cooling on speckled ceramic platters.',
    span: 'span-4',
    image: '/images/cinnamon-brioche.jpg',
  },
  {
    id: 'slow-drip',
    title: 'Shared Sips Around Oak Tables',
    tag: 'Community Ritual',
    description:
      'Velvety lattes and chilled cold brews raised together across sunlit wooden tables.',
    span: 'span-4',
    image: '/images/pour-over.jpg',
  },
  {
    id: 'afternoon-sips',
    title: 'Ceremonial Matcha & Cold Brew',
    tag: 'Botanical & Iced',
    description:
      'Stone-ground Uji matcha microfoam and cascading iced jaggery cold brew clouds.',
    span: 'span-4',
    image: '/images/espresso-tonic.jpg',
  },
]

export const GUESTBOOK_NOTES = [
  {
    quote:
      'Stepping into Chauhan’s Cafe feels like exhaling after a long week. The Spiced Jaggery Latte and the sunlit window nook are pure magic.',
    author: 'Ananya Verma',
    tag: 'Sunday morning regular',
  },
  {
    quote:
      'Warm ceramic cups, the scent of fresh cardamom croissants, and acoustic vinyl playing softly in the background. Easily the coziest space in town.',
    author: 'Rohan Malhotra',
    tag: 'Pour-over enthusiast',
  },
  {
    quote:
      'I finished half my book in the reading corner while sipping their Hearth Masala Chai. The lighting at golden hour looks straight out of a film.',
    author: 'Meera Nair',
    tag: 'Book nook lover',
  },
  {
    quote:
      'Every detail feels intentional — from the handmade pottery to the brown-butter brioche. You can taste the patience in every cup.',
    author: 'Kabir Deshmukh',
    tag: 'Architect & coffee fan',
  },
  {
    quote:
      'We hosted our intimate anniversary brunch here and the baristas wrote a little note on our tray. Thoughtful hospitality like nowhere else.',
    author: 'Priya & Siddharth',
    tag: 'Celebrated here',
  },
]

export const SEATING_NOOKS = [
  {
    id: 'window-nook',
    name: 'Sunlit Window Nook',
    detail: 'Plush linen banquette · 1–3 guests',
    vibe: 'Golden morning rays & quiet reading',
    image: '/images/reading-nook.jpg',
  },
  {
    id: 'espresso-bar',
    name: 'Slow Brew Counter',
    detail: 'Watch baristas craft pour-overs · 1–2 guests',
    vibe: 'Warm aromas & barista conversations',
    image: '/images/pour-over.jpg',
  },
  {
    id: 'garden-patio',
    name: 'Botanical Courtyard',
    detail: 'Olive trees & fairy lights · 2–6 guests',
    vibe: 'Breezy dappled shade & pet-friendly',
    image: '/images/hero-cafe.jpg',
  },
  {
    id: 'hearth-lounge',
    name: 'Velvet Hearth Lounge',
    detail: 'Warm low armchairs & vinyl · 2–5 guests',
    vibe: 'Candlelit dusk & unhurried evenings',
    image: '/images/dark-mocha.jpg',
  },
]

export const TIME_SLOTS = [
  '08:30 AM',
  '10:00 AM',
  '11:30 AM',
  '01:30 PM',
  '04:00 PM',
  '06:00 PM',
  '07:30 PM',
]

export const STORY_TIMELINE = [
  {
    year: '2019',
    title: 'A Single 2kg Roaster & A Family Recipe',
    caption: 'Where the aroma began',
    description:
      'In a quiet sunlit verandah, Aarav and Kavya Chauhan began roasting small micro-lots from Chikmagalur alongside their grandmother’s hand-pounded cardamom spice blend.',
    image: '/images/latte-pour.jpg',
  },
  {
    year: '2021',
    title: 'The Stoneware & Linen Philosophy',
    caption: 'Tactile warmth in every detail',
    description:
      'We partnered with local studio potters to throw every mug and pastry plate by hand—creating speckled earthy ceramics that keep your coffee warm in your palms.',
    image: '/images/chai-masala.jpg',
  },
  {
    year: '2023',
    title: 'Opening Maplewood Courtyard',
    caption: 'Our sunlit neighborhood home',
    description:
      'Restoring an arched heritage courtyard with terracotta lime-wash walls, reclaimed oak tables, and a stone-deck bakery oven that wakes the lane every morning at 7 AM.',
    image: '/images/hero-cafe.jpg',
  },
  {
    year: 'Today',
    title: 'A Sanctuary for Slow Living',
    caption: 'Morning pours to candlelit vinyl',
    description:
      'Chauhan’s Cafe has grown into a cherished daily ritual—where readers, dreamers, neighbors, and coffee lovers gather without ever feeling rushed.',
    image: '/images/reading-nook.jpg',
  },
]

export const CRAFT_STEPS = [
  {
    id: 'harvest',
    step: '01',
    title: 'High-Altitude Estate Harvest',
    subtitle: 'Chikmagalur & Baba Budangiri Hills',
    description:
      'We source 100% shade-grown Arabica directly from family-run estates at 4,200 ft elevation. Only ripe red cherries are hand-picked and sun-dried on raised bamboo beds.',
    metric: '4,200 ft',
    metricLabel: 'Estate Elevation',
    image: '/images/pour-over.jpg',
  },
  {
    id: 'roast',
    step: '02',
    title: 'Gentle Small-Batch Roasting',
    subtitle: 'Roasted Every Tuesday & Friday',
    description:
      'Never scorched, never rushed. Our 12-minute caramelization curve unlocks toasted hazelnut, jaggery sweetness, and velvety cocoa notes tailored for both pour-overs and oat lattes.',
    metric: '12 min',
    metricLabel: 'Slow Roast Curve',
    image: '/images/dark-mocha.jpg',
  },
  {
    id: 'bake',
    step: '03',
    title: '36-Hour Cold Fermented Bakes',
    subtitle: 'Stone-Deck Oven at 5:30 AM',
    description:
      'Our pastry team laminates cultured French butter dough over three days, baking cardamom croissants, fig tarts, and brown-butter brioche fresh before the doors open.',
    metric: '27',
    metricLabel: 'Flaky Butter Layers',
    image: '/images/bakery-croissant.jpg',
  },
  {
    id: 'serve',
    step: '04',
    title: 'Warm Stoneware Hospitality',
    subtitle: 'No Rush, Just Warmth',
    description:
      'Every cup is pre-warmed, every pour is balanced to 62°C for natural sweetness, and every table is yours for as long as your conversation or book chapter lasts.',
    metric: '62°C',
    metricLabel: 'Silky Microfoam Temp',
    image: '/images/hero-cafe.jpg',
  },
]

export const TEAM_MEMBERS = [
  {
    name: 'Aarav Chauhan',
    role: 'Founder & Head Roaster',
    favoriteCup: 'Ratnagiri Estate V60',
    quote: 'Good coffee shouldn’t feel intimidating—it should feel like an old friend.',
    bio: 'Trained across estates in Karnataka and Melbourne, Aarav oversees every roast profile and curates our acoustic vinyl collection.',
    image: '/images/pour-over.jpg',
  },
  {
    name: 'Kavya Chauhan',
    role: 'Co-Founder & Head Baker',
    favoriteCup: 'Spiced Jaggery Oat Latte',
    quote: 'If the lane doesn’t smell like warm cardamom by 7 AM, we’re running late.',
    bio: 'A classically trained viennoiserie baker blending European lamination craft with comforting Indian spices like green elaichi and saffron.',
    image: '/images/cinnamon-brioche.jpg',
  },
  {
    name: 'Rohan Mehta',
    role: 'Lead Barista & Tea Curator',
    favoriteCup: 'Forest Honey Matcha',
    quote: 'Precision in the pour, warmth in the smile.',
    bio: 'Obsessed with water chemistry, ceremonial matcha whisking, and perfecting our slow-simmered hearth masala chai.',
    image: '/images/matcha-latte.jpg',
  },
]

export const CAFE_VALUES = [
  {
    title: 'Direct-Trade Indian Estates',
    description:
      'We pay 35% above fair-trade benchmarks directly to our partner growers in Chikmagalur and Assam.',
  },
  {
    title: 'Zero-Plastic Cozy Craft',
    description:
      'In-house ceramic stoneware, compostable plant-fiber takeaway cups, and upcycled coffee grounds for local gardens.',
  },
  {
    title: 'Acoustic Vinyl & Reading Shelves',
    description:
      'Curated art books, poetry journals, and warm lo-fi vinyl records spinning softly from afternoon through dusk.',
  },
  {
    title: 'Pet-Friendly Botanical Courtyard',
    description:
      'Water bowls, shaded olive trees, and complimentary pup-friendly oat-whip treats await your four-legged companions.',
  },
]

export const PRIVATE_EVENTS = [
  {
    title: 'Intimate Sunday Brunch Tables',
    guests: '6 – 14 Guests',
    description:
      'A long sunlit oak table dressed with seasonal botanicals, tiered pastry stands, and bottomless slow-brew carafes for birthdays or anniversaries.',
    tag: 'Morning & Afternoon',
  },
  {
    title: 'Weekend Pour-Over & Latte Workshops',
    guests: 'Up to 10 Guests',
    description:
      'Hands-on 90-minute guided tasting with Aarav—learn V60 blooming, grind calibration, and silky milk texturing with take-home freshly roasted beans.',
    tag: 'Every Saturday · 4 PM',
  },
  {
    title: 'Candlelit Acoustic & Poetry Evenings',
    guests: 'Private Courtyard',
    description:
      'Reserve our botanical courtyard after 7 PM for book clubs, acoustic sets, or creative studio mixers paired with artisanal desserts and kahwa.',
    tag: 'Fri – Sun Evenings',
  },
]

export const RESERVE_FAQS = [
  {
    q: 'Do you accept walk-ins, or is a reservation required?',
    a: 'Walk-ins are always warmly welcomed! We keep half of our tables open for spontaneous visits, and reservations are recommended for our Sunlit Window Nook and weekend brunches.',
  },
  {
    q: 'Is Chauhan’s Cafe laptop-friendly for remote work or reading?',
    a: 'Yes! Our Slow Brew Counter and weekday tables have high-speed Wi-Fi and discreet under-table power outlets. On weekend mornings we gently encourage screen-free relaxation in the window nook.',
  },
  {
    q: 'Do you offer plant-based milk and vegan or gluten-conscious pastries?',
    a: 'Every coffee, chai, and matcha can be made with house-steamed oat or almond milk at no extra fuss. We also bake daily vegan dark-cocoa brownies and naturally gluten-free almond fig tarts.',
  },
  {
    q: 'How long do you hold a reserved cozy nook?',
    a: 'We hold your reserved corner for 20 minutes past your selected arrival slot. Running a little behind? Just drop us a quick WhatsApp message and we’ll keep it warm.',
  },
]
