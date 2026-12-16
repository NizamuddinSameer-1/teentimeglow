/**
 * 🔗 TeenTimeGlow — Single source of truth for every SEO-critical URL.
 *
 * IMPORTANT: The production host is the WWW variant. `teentimeglow.me`
 * 307-redirects to `www.teentimeglow.me` at the Vercel edge. Every canonical,
 * og:url, sitemap entry and JSON-LD @id MUST use SITE_URL, otherwise Google
 * receives a canonical that points at a redirect and refuses to consolidate
 * signals onto one URL. Never hardcode a bare `https://teentimeglow.me` again.
 */

export const SITE_URL = 'https://www.teentimeglow.me';

export const SITE_NAME = 'TeenTimeGlow';

export const SITE_TAGLINE = 'Feel The Glow — Curated Fashion, Beauty & Lifestyle by Rini';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/hero-glow-creator.jpg`;

export const LOGO_URL = `${SITE_URL}/assets/logo.jpg`;

export const AUTHOR = {
  name: 'Rini',
  // Real profile URLs only. Placeholder roots (e.g. https://instagram.com)
  // must never appear in sameAs — Google ignores or distrusts them.
  sameAs: [
    'https://www.instagram.com/teentimeglow',
    'https://www.pinterest.com/teentimeglow'
  ]
};

export const SOCIAL_PROFILES = [
  { name: 'Instagram', handle: 'teentimeglow', url: 'https://www.instagram.com/teentimeglow' },
  { name: 'TikTok', handle: 'teentimeglow', url: 'https://www.tiktok.com/@teentimeglow' },
  { name: 'Pinterest', handle: 'teentimeglow', url: 'https://www.pinterest.com/teentimeglow' },
  { name: 'Spotify', handle: 'teentimeglow', url: 'https://open.spotify.com/user/teentimeglow' },
  { name: 'YouTube', handle: 'teentimeglow', url: 'https://www.youtube.com/@teentimeglow' }
];

/** Absolute URL helper — guards against double slashes and missing slashes. */
export function absoluteUrl(path: string): string {
  if (!path) return SITE_URL + '/';
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Editorial categories. Each one is a topical hub that targets a keyword
 * cluster — this is how the site earns rankings for head terms instead of
 * relying on a single flat /edits index.
 */
export interface CategoryDef {
  slug: string;
  dbValue: string;
  label: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: 'skincare',
    dbValue: 'beauty',
    label: 'Beauty & Skincare',
    title: 'Skincare Routines & Glow Guides for Teens',
    h1: 'Skincare That Actually Works',
    description:
      'Straight-talking skincare routines for teens: glass skin layering, ceramide barrier repair, and gentle routines for acne-prone skin, explained step by step.',
    keywords: ['teen skincare routine', 'glass skin routine', 'korean skincare for teens', 'ceramide barrier repair']
  },
  {
    slug: 'fashion',
    dbValue: 'fashion',
    label: 'Fashion Lookbooks',
    title: 'Teen Fashion Lookbooks & Outfit Formulas',
    h1: 'Outfit Formulas, Not Outfit Rules',
    description:
      'Seasonal teen lookbooks built on repeatable outfit formulas: fall layering, capsule wardrobes, and Parisian-inspired styling you can recreate from your own closet.',
    keywords: ['teen outfit ideas', 'fall lookbook', 'capsule wardrobe teen', 'school outfit formulas']
  },
  {
    slug: 'decor',
    dbValue: 'decor',
    label: 'Cozy Decor',
    title: 'Cozy Bedroom Decor & Study Space Ideas',
    h1: 'Rooms That Feel Like a Deep Breath',
    description:
      'Budget-friendly bedroom decor and study space makeovers: warm lighting, linen textures, and small-space storage that turns a normal room into a sanctuary.',
    keywords: ['cozy bedroom decor', 'aesthetic room ideas', 'study space setup', 'bedroom decor on a budget']
  }
];

export function categoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function categoryByDbValue(value: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.dbValue === value);
}

/** SEO overrides per article slug (2026-12-16 audit): keyword-first titles/metas
 * applied at render time so DB titles stay untouched; slugs unchanged. */
export interface ArticleSeo { title: string; description: string; faqs: {q:string;a:string}[]; links: {href:string;label:string}[] }
export const ARTICLE_SEO: Record<string, ArticleSeo> = {
 '5-minimal-christmas-nail-ideas-plus-classy-plaid-almond-designs': { title:'Minimal Christmas Nails: 5 Easy Almond, Plaid & Classy Ideas', description:'5 minimal Christmas nail ideas with tiny gold stars, burgundy accents, plaid lines and almond shapes for short nails. Easy to copy at home.', faqs:[{q:'What are minimal Christmas nails?',a:'Minimal Christmas nails keep a clean nude, milky or cream base and add one festive detail, like a tiny gold star, a burgundy accent nail or a thin plaid line, instead of full glitter on every nail.'},{q:'Are almond nails good for short nail beds?',a:'Yes. A short almond shape visually lengthens short nail beds and suits minimal Christmas designs because the tapered tip makes tiny details look delicate.'},{q:'How do I paint plaid Christmas nails at home?',a:'Start with a cream base, let it dry fully, then paint one vertical and one horizontal burgundy line with a fine brush, add a thinner green line beside each, and seal with top coat.'},{q:'How long do minimal Christmas nails last?',a:'With a base coat, two thin color coats and top coat, regular polish usually lasts 4-7 days; reapply top coat every two days to prevent chips.'}], links:[{href:'/edits/new-year-outfit-ideas-from-clothes-you-own-3-formulas-2-nye-looks-3-winter-outfits',label:'New Year outfit ideas from clothes you own'},{href:'/edits/glass-skin-korean-routine',label:'glass skin routine for teens'},{href:'/edits/capsule-wardrobe-for-teens-on-a-budget',label:'capsule wardrobe for teens'}] },
 'glass-skin-korean-routine': { title:'Glass Skin Routine for Teens: 4-Step Korean Morning Routine', description:'A realistic glass skin routine for teens: 4 steps in 4 minutes before school, correct Korean skincare order, and steps to skip until older.', faqs:[], links:[{href:'/edits/5-minimal-christmas-nail-ideas-plus-classy-plaid-almond-designs',label:'minimal Christmas nail ideas'},{href:'/edits/small-bedroom-ideas-for-teens-on-a-budget',label:'small bedroom ideas for teens'}] },
 'capsule-wardrobe-for-teens-on-a-budget': { title:'Capsule Wardrobe for Teens: 20 Pieces, 10 Outfit Formulas', description:'Build a capsule wardrobe for teens on a budget: 20 mix-and-match pieces, 10 outfit formulas, and what to buy first (nothing, until you audit).', faqs:[], links:[{href:'/edits/new-year-outfit-ideas-from-clothes-you-own-3-formulas-2-nye-looks-3-winter-outfits',label:'New Year outfit ideas with no shopping'},{href:'/edits/small-bedroom-ideas-for-teens-on-a-budget',label:'small bedroom storage ideas'}] },
 'small-bedroom-ideas-for-teens-on-a-budget': { title:'Small Bedroom Ideas for Teens on a Budget: 9 Easy Fixes', description:'Small bedroom ideas for teens on a budget: 9 no-drill fixes for study corner, clothes storage, privacy and one cozy corner that feels yours.', faqs:[], links:[{href:'/edits/cozy-small-apartment-ideas-bedroom-corner-living-room-desk-amazon-finds',label:'cozy small apartment ideas'},{href:'/edits/capsule-wardrobe-for-teens-on-a-budget',label:'capsule wardrobe for teens'}] },
 'new-year-outfit-ideas-from-clothes-you-own-3-formulas-2-nye-looks-3-winter-outfits': { title:'New Year Outfit Ideas From Clothes You Own (No Shopping)', description:'New Year outfit ideas from clothes you own: NYE looks from one black dress plus 3 cozy winter outfit formulas with layers that still look cute.', faqs:[{q:'What can I wear for New Year Eve without shopping?',a:'Use one of three formulas from your closet: jeans with a blazer and heels, a satin skirt with a fitted knit, or a black dress restyled with different layers and shoes.'},{q:'How do I make a winter outfit look cute but stay warm?',a:'Wear a cropped puffer open over a fitted knit so your outfit shape still shows, add a satin or straight-leg bottom, and finish with ankle boots.'},{q:'Can one black dress make two NYE looks?',a:'Yes. Wear it once with a blazer and boots for a polished look, and once with a cropped cardigan, belt and different shoes for a softer look.'}], links:[{href:'/edits/capsule-wardrobe-for-teens-on-a-budget',label:'capsule wardrobe pieces that mix with everything'},{href:'/edits/5-minimal-christmas-nail-ideas-plus-classy-plaid-almond-designs',label:'minimal Christmas and NYE nail ideas'}] },
 'january-home-organization-reset-3-pantry-zones-kitchen-counter-fix': { title:'January Home Reset: Pantry Organization in 3 Zones + Counter Fix', description:'January home organization reset: pantry organization in 3 zones, 3 kitchen counter spots to clear, and the one-shelf-at-a-time order that works.', faqs:[{q:'Where should a January home reset start?',a:'Start with one pantry shelf. Zone it into baskets, clear jars and cans, finish that shelf completely, then move to the next one shelf at a time.'},{q:'What are the 3 pantry organization zones?',a:'Zone one is baskets for packets and snacks, zone two is clear jars for pasta and grains, and zone three is stacked cans with a turntable for sauces and spices.'},{q:'Which kitchen counter spots should I clear first?',a:'Clear the sink corner, the stove side and the main prep area first, leaving only a caddy, a tray and daily-use items.'}], links:[{href:'/edits/cozy-small-apartment-ideas-bedroom-corner-living-room-desk-amazon-finds',label:'cozy small apartment ideas'},{href:'/edits/small-bedroom-ideas-for-teens-on-a-budget',label:'small bedroom ideas on a budget'}] },
 'cozy-small-apartment-ideas-bedroom-corner-living-room-desk-amazon-finds': { title:'Cozy Small Apartment Ideas: Bedroom, Living Room & Desk Corners', description:'Cozy small apartment ideas corner by corner: tiny bedroom setup, warm-light living room, cord-free desk and Amazon finds that do two jobs.', faqs:[{q:'How do I make a small apartment feel cozy?',a:'Give every corner one job, layer warm light at seated height, add textiles like a throw and cushions, and keep surfaces mostly clear.'},{q:'What makes a tiny bedroom feel like a hotel?',a:'Crisp tucked sheets, two sleeping pillows plus cushions, a folded throw at the foot of the bed and a warm bedside lamp on a clear nightstand.'},{q:'How do I hide desk cords in a small space?',a:'Put a cable management box under the desk, route chargers into it, and keep only the laptop, lamp and notebook on top.'}], links:[{href:'/edits/january-home-organization-reset-3-pantry-zones-kitchen-counter-fix',label:'January home reset and pantry zones'},{href:'/edits/small-bedroom-ideas-for-teens-on-a-budget',label:'small bedroom ideas for teens'}] }
};
