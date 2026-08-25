/**
 * BLOGGER PRO - Blogger Girl Profile & Lifestyle Data
 * Curated stories, profile metadata, lookbook gallery, and shop favorites.
 */

// Blogger Girl Profile Information
const AUTHOR_PROFILE = {
  name: "Aria Vance",
  handle: "@aria.vance",
  tagline: "Digital Nomad, Fashion Columnist & Creative Developer",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
  cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
  location: "Paris ✈ Tokyo ✈ Lisbon",
  bio: "Hi, I'm Aria! Welcome to my cozy digital corner where I document slow mornings, capsule fashion, solo female travels, cozy coding sessions in aesthetic cafes, and the art of intentional living.",
  stats: {
    monthlyReaders: "145k",
    countriesVisited: "26",
    matchaLattes: "620+",
    storiesCount: 42
  },
  socials: {
    instagram: "https://instagram.com",
    pinterest: "https://pinterest.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
    substack: "https://substack.com"
  },
  favorites: {
    camera: "Fujifilm X100V & Contax T2 (35mm Film)",
    coffeeOrder: "Iced Oat Matcha Latte with Vanilla Cold Foam",
    favoriteCity: "Kyoto in Cherry Blossom Season",
    currentBook: "The Creative Act: A Way of Being by Rick Rubin"
  }
};

// Seed Lifestyle, Fashion, Beauty, Travel, and Tech Blog Posts
const INITIAL_BLOG_POSTS = [
  {
    id: "post-1",
    title: "Autumn Capsule Wardrobe: 12 Timeless Pieces for Effortless European Travel",
    slug: "autumn-capsule-wardrobe-european-travel",
    excerpt: "How to pack light without sacrificing style: my curated formula of neutral knits, tailored linen blazers, and versatile leather loafers.",
    category: "Fashion & Style",
    tags: ["CapsuleWardrobe", "AutumnFashion", "MinimalistStyle", "TravelOutfits", "Lookbook"],
    coverImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Aria Vance",
      role: "Fashion & Lifestyle Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Documenting timeless style, aesthetic spaces, and mindful living across the globe."
    },
    publishedDate: "2026-08-22",
    readTime: 5,
    likes: 342,
    views: 4850,
    featured: true,
    content: `
### The Art of Dressing with Intention

Packing for three weeks across Paris, Milan, and Zurich taught me one golden rule: *versatility reigns supreme*. When every garment pairs harmoniously with three other pieces, getting dressed in the morning transitions from stressful chaos into a joyful ritual.

> "True elegance is not about having a full closet; it's about having the right pieces that speak to your rhythm of life."

#### The 12 Essential Capsule Items
Here is the exact formula I rely on every autumn:

* **1. The Oversized Camel Wool Coat:** The anchor of every street-style silhouette.
* **2. Cream Ribbed Cashmere Turtleneck:** Heavenly warmth paired with effortless Parisian flair.
* **3. Tailored Wide-Leg Trousers (Charcoal & Sand):** Comfy enough for 6-hour train rides, elegant enough for wine bars.
* **4. Crisp Poplin Cotton Button-Down:** Layered over turtlenecks or tucked into vintage denim.
* **5. Classic Trench Coat with Storm Flap:** Rainy mornings in Milan requirement.
* **6. Butter-Soft Chunky Loafers:** High-mileage walking power with chic gold buckle detailing.
* **7. Sleek Leather Crossbody Bag:** Sized to fit a Moleskine journal, lip oil, and my 35mm film camera.
* **8–12. Silk Midi Skirt, White Tee Trio, Cashmere Cardigan, and Leather Ankle Boots.**

\`\`\`markdown
💡 Pro Packing Tip:
Stick to a 3-color palette (e.g. Cream, Chocolate Brown, and Warm Oatmeal) to create 24+ distinct outfits out of just 12 items.
\`\`\`

#### How I Style Day-to-Night
Transitioning from exploring vintage bookshops in Le Marais to dining at a candlelit bistro takes under two minutes: swap the chunky loafers for pointed boots, swipe on a sheer cherry tint, and layer delicate gold pendants.
    `
  },
  {
    id: "post-2",
    title: "From Cafes to Code: My Cozy Digital Nomad Routine in Kyoto & Lisbon",
    slug: "cozy-digital-nomad-kyoto-lisbon",
    excerpt: "What a day in the life looks like balancing creative freelance development, aesthetic cafe hopping, and mindful exploration.",
    category: "Tech & Workspace",
    tags: ["DigitalNomad", "RemoteWork", "Kyoto", "DeskSetup", "Productivity"],
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Aria Vance",
      role: "Fashion & Lifestyle Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Documenting timeless style, aesthetic spaces, and mindful living across the globe."
    },
    publishedDate: "2026-08-19",
    readTime: 6,
    likes: 289,
    views: 3920,
    featured: true,
    content: `
### Finding Focus in Distant Cities

There is something uniquely inspiring about waking up to morning temple bells in Kyoto or the gentle clatter of vintage yellow trams outside your balcony in Lisbon. But building digital products while traveling full-time demands disciplined rituals.

#### My 3-Block Daily Flow

1. **The Slow Sunrise Ritual (7:00 AM – 9:00 AM):**
   * Whisk ceremonial Uji matcha in my handmade ceramic chawan.
   * 15 minutes of stream-of-consciousness journaling.
   * Zero screen time before 8:30 AM.

2. **The Deep Work Cafe Sprint (9:30 AM – 1:30 PM):**
   * Settle into a quiet local cafe (like *% Arabica* in Arashiyama or *Copenhagen Coffee Lab* in Alfama).
   * Put on noise-cancelling headphones playing lofi or French bossa nova.
   * Knock out the day's hardest coding task or UI wireframe in one unbroken 4-hour block.

3. **Golden Hour Discovery & Evening Living (3:30 PM Onward):**
   * Walk 10,000 steps through botanical gardens, flea markets, or coastal cliffs.
   * Capture 35mm film memories.

\`\`\`javascript
// The Nomad Creed
const nomadPhilosophy = {
  productivity: "High leverage deep focus over long hours",
  gear: ["MacBook Pro 14", "iPad Pro for Sketching", "Sony WH-1000XM5", "Kindle"],
  motto: "Work hard so you can wander freely."
};
\`\`\`
    `
  },
  {
    id: "post-3",
    title: "Glass Skin Secrets: The 6-Step Morning Routine That Transformed My Complexion",
    slug: "glass-skin-secrets-morning-skincare-routine",
    excerpt: "Dewy, luminous, and deeply hydrated: breaking down the gentle barrier-repair routine that keeps my skin glowing through long flights.",
    category: "Beauty & Skincare",
    tags: ["Skincare", "GlassSkin", "BeautyRoutine", "GlowUp", "SelfCare"],
    coverImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Aria Vance",
      role: "Fashion & Lifestyle Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Documenting timeless style, aesthetic spaces, and mindful living across the globe."
    },
    publishedDate: "2026-08-16",
    readTime: 4,
    likes: 412,
    views: 6100,
    featured: false,
    content: `
### Less Stripping, More Hydration

For years, I believed harsh exfoliating acids and matte finishes were the secret to clear skin. Moving to Japan completely shifted my skincare philosophy toward barrier replenishment, multi-layered essence hydration, and gentle protection.

#### The 6 Steps to Lit-From-Within Radiance

* **Step 1: Lukewarm Water Splash or Milky Gel Cleanser** — Never strip natural overnight lipids.
* **Step 2: Hydrating Rice Essence Pat** — Gently pressing fermented rice filtrate until completely absorbed.
* **Step 3: Hyaluronic Acid & Centella Serum** — Applied directly on damp skin to seal in plump moisture.
* **Step 4: Peptide Infused Barrier Cream** — Creates that soft-focus, supple glass-like glaze.
* **Step 5: Invisible Fluid Sunscreen (SPF 50+ PA++++)** — Non-greasy, non-comedogenic UV defense.
* **Step 6: Peptide Glaze Lip Oil** — Subtle sheen with all-day nourishment.

> "Skincare is not a chore to rush through; it is five minutes of gratitude you gift yourself before facing the day."
    `
  },
  {
    id: "post-4",
    title: "Amalfi Coast on a Budget: A Solo Female Traveler's Ultimate Guide",
    slug: "amalfi-coast-solo-female-travel-guide",
    excerpt: "Hidden pastel villages, cliffside hiking trails, authentic family trattorias, and smart safety tips for wandering Southern Italy alone.",
    category: "Travel Diaries",
    tags: ["SoloTravel", "AmalfiCoast", "ItalyDiaries", "TravelGuide", "Wanderlust"],
    coverImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Aria Vance",
      role: "Fashion & Lifestyle Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Documenting timeless style, aesthetic spaces, and mindful living across the globe."
    },
    publishedDate: "2026-08-12",
    readTime: 7,
    likes: 380,
    views: 5200,
    featured: false,
    content: `
### Sunkissed Cliffs and Salty Breeze

Many people assume the Amalfi Coast is strictly reserved for high-end luxury resorts. But with smart planning, taking scenic public ferries, and staying in charming hilltop villages like Ravello and Praiano, you can experience all the magic without the astronomical price tag.

#### Highlights of the Journey
* **The Path of the Gods (Sentiero degli Dei):** A breathtaking hike 500 meters above the Mediterranean connecting Bomerano to Nocelle.
* **Secret Cove Beaches:** Rent a kayak from Marina di Praia to discover private grottos.
* **Best Gelato Spot:** Fresh lemon sorbet served inside frozen hollowed Amalfi lemons.

#### Solo Female Travel Safety Essentials
1. Download offline maps and keep a lightweight portable power bank charged at all times.
2. Rely on the Sita bus or public ferries rather than hailing expensive private taxis.
3. Trust your intuition and embrace meeting fellow travelers at cozy bed-and-breakfasts.
    `
  },
  {
    id: "post-5",
    title: "Matcha Rituals, Journaling & 5 AM Deep Work: My Mindful Morning Routine",
    slug: "matcha-rituals-journaling-mindful-morning",
    excerpt: "Reclaiming the quiet morning hours to set peaceful intentions, foster creativity, and eliminate morning anxiety.",
    category: "Mindful Living",
    tags: ["Mindfulness", "MorningRoutine", "Matcha", "Journaling", "Wellness"],
    coverImage: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Aria Vance",
      role: "Fashion & Lifestyle Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Documenting timeless style, aesthetic spaces, and mindful living across the globe."
    },
    publishedDate: "2026-08-08",
    readTime: 4,
    likes: 275,
    views: 3400,
    featured: false,
    content: `
### Why I Protect My Mornings

The first two hours of your day shape the emotional frequency of everything that follows. When I used to roll over in bed and immediately check work emails, my cortisol surged before my feet even touched the hardwood floor.

#### My 4 Sacred Morning Steps

1. **Light & Hydration:** Drink 500ml of room-temperature water with a squeeze of fresh lemon and open every window blind.
2. **Ceremonial Matcha Whisking:** The rhythmic motion of the bamboo *chasen* whisking emerald powder into a velvety froth is pure meditation.
3. **The 3-Prompt Journal:**
   * *What am I deeply grateful for today?*
   * *What would make today feel effortless and joyful?*
   * *What thought or worry am I releasing today?*
4. **90 Minutes of Creative Flow:** No Slack, no notifications—just writing or designing.
    `
  },
  {
    id: "post-6",
    title: "My Aesthetic iPad & Notion Setup That Powers My Entire Creative Business",
    slug: "aesthetic-ipad-notion-setup-creative-business",
    excerpt: "Take a peek inside my digital headquarters: customized Notion templates, widget aesthetics, and digital planner workflows.",
    category: "Tech & Workspace",
    tags: ["Notion", "iPadSetup", "Creativity", "Aesthetic", "Organization"],
    coverImage: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Aria Vance",
      role: "Fashion & Lifestyle Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Documenting timeless style, aesthetic spaces, and mindful living across the globe."
    },
    publishedDate: "2026-08-03",
    readTime: 5,
    likes: 318,
    views: 4600,
    featured: false,
    content: `
### Minimalist Digital Sanctuaries

A cluttered desktop equals a cluttered mind. Over the past three years running this publication, I refined a minimalist Notion workspace that acts as my second brain for editorial calendars, brand collaborations, and travel itineraries.

#### Core Databases in My Dashboard:
* **The Content Studio:** Kanban board tracking drafts, moodboards, photo selects, and publish schedules.
* **Travel Packing & Itinerary Hub:** Flight details, hotel bookings, and restaurant wishlists.
* **Capsule Wardrobe Index:** Photo catalog of my closet to easily plan travel outfits.
* **Financial & Invoicing Ledger:** Clean tracking of freelance projects and brand sponsorships.
    `
  }
];

// Available default lifestyle categories
const BLOG_CATEGORIES = [
  "All",
  "Fashion & Style",
  "Beauty & Skincare",
  "Travel Diaries",
  "Tech & Workspace",
  "Mindful Living"
];

// Initial sample comments
const INITIAL_COMMENTS = {
  "post-1": [
    {
      id: "c-1",
      author: "Camille Laurent",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      date: "2026-08-23",
      text: "This capsule wardrobe guide saved my life! I packed for 10 days in Paris using your 3-color palette rule and everything matched seamlessly.",
      likes: 24
    },
    {
      id: "c-2",
      author: "Maya Lin",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
      date: "2026-08-23",
      text: "The tip on the camel coat + chunky loafers is perfection. Where did you get that vintage leather crossbody?",
      likes: 14
    }
  ],
  "post-2": [
    {
      id: "c-3",
      author: "Zara Sterling",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
      date: "2026-08-20",
      text: "Love seeing fellow female developers embracing the digital nomad lifestyle! % Arabica in Kyoto is truly top tier.",
      likes: 19
    }
  ],
  "post-3": [
    {
      id: "c-4",
      author: "Chloe Bennett",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80",
      date: "2026-08-17",
      text: "Switching to barrier repair and rice essence completely cleared my stubborn redness. Thank you for this routine breakdown!",
      likes: 31
    }
  ]
};

// "Shop My Favorites / Currently Loving" curated lifestyle items
const SHOP_FAVORITES = [
  {
    id: "shop-1",
    title: "Handmade Ceramic Matcha Bowl & Whisk",
    category: "Morning Rituals",
    price: "$48.00",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
    tag: "Aria's Daily Pick"
  },
  {
    id: "shop-2",
    title: "Vintage 35mm Point-and-Shoot Film Camera",
    category: "Travel & Photography",
    price: "$185.00",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
    tag: "Essential"
  },
  {
    id: "shop-3",
    title: "Oversized Oatmeal Wool-Blend Coat",
    category: "Capsule Fashion",
    price: "$220.00",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    tag: "Trending"
  },
  {
    id: "shop-4",
    title: "Noise-Cancelling Rose Gold Headphones",
    category: "Cozy Tech",
    price: "$299.00",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    tag: "Top Rated"
  }
];

// Instagram / Lookbook Moodboard Grid Photos
const INSTAGRAM_MOODBOARD = [
  {
    id: "insta-1",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
    caption: "Autumn neutrals & vintage streets in Le Marais ☕🍂",
    likes: "4.2k"
  },
  {
    id: "insta-2",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
    caption: "Slow matcha mornings before the world wakes up 🍵✨",
    likes: "3.8k"
  },
  {
    id: "insta-3",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80",
    caption: "Salty breeze and cliffside pastel dreams in Positano 🍋🌊",
    likes: "6.1k"
  },
  {
    id: "insta-4",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    caption: "Cafe coding corner with iced lattes in Kyoto 💻🌸",
    likes: "5.4k"
  },
  {
    id: "insta-5",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    caption: "Golden hour skincare glow rituals ✨🧴",
    likes: "2.9k"
  },
  {
    id: "insta-6",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
    caption: "Planning the next quarter's adventures in Notion 📖✍️",
    likes: "4.5k"
  }
];

// Cover photo presets for writing studio
const COVER_PRESETS = [
  { name: "Parisian Fashion", url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80" },
  { name: "Cozy Cafe Desk", url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80" },
  { name: "Matcha Rituals", url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80" },
  { name: "Amalfi Coastal", url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80" },
  { name: "Skincare Glow", url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80" },
  { name: "Aesthetic Workspace", url: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80" }
];
