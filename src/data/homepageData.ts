export interface ProductItem {
  id: string;
  brand: string;
  name: string;
  category: 'Watches' | 'Fragrances' | 'Accessories' | 'Traditional Wear';
  priceBHD: string;
  originalPriceBHD?: string;
  numericPrice: number;
  image: string;
  isStudioCutout?: boolean;
  badge?: 'SALE' | 'NEW' | 'OUT OF STOCK';
  description: string;
  specs: string[];
}

export interface HeroSlide {
  id: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
}

export const ORIGINAL_NAV_LINKS = [
  { label: 'SHOP', href: '#new-arrivals' },
  { label: 'WATCHES', href: '#watches-section' },
  { label: 'ACCESSORIES', href: '#accessories-section' },
  { label: 'FRAGRANCES', href: '#special-offers' },
  { label: 'TRADITIONAL WEAR', href: '#traditional-wear-section' },
  { label: 'BRANDS', href: '#our-brands' },
  { label: 'GIFTS', href: '#accessories-section' },
  { label: 'OFFERS', href: '#special-offers' },
  { label: 'SIGN IN', href: '#stores-intro' },
];

export const OPTION1_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'video-hero',
    title: 'SHOP NOW',
    ctaLabel: 'SHOP NOW',
    ctaHref: '#new-arrivals',
    mediaType: 'video',
    mediaSrc:
      '/assets/aistudio/74103e2bb734453e96fee51b327fa88b.HD-720p-1.6Mbps-102835848__1__c271c7b9.mp4',
  },
  {
    id: 'alamode-store-slide',
    title: 'SHOP NOW',
    ctaLabel: 'SHOP NOW',
    ctaHref: '#new-arrivals',
    mediaType: 'image',
    mediaSrc: '/assets/aistudio/Alamodeslide1600x570_A_-1600x570_8bd01be5.jpg',
  },
  {
    id: 'parfume-slide',
    title: 'SHOP NOW',
    ctaLabel: 'SHOP NOW',
    ctaHref: '#special-offers',
    mediaType: 'image',
    mediaSrc: '/assets/aistudio/parfume-banner-oct26-1600x570_cec98bb8.jpg',
  },
  {
    id: 'woolhouse-slide',
    title: 'SHOP NOW',
    ctaLabel: 'SHOP NOW',
    ctaHref: '#traditional-wear-section',
    mediaType: 'image',
    mediaSrc:
      '/assets/aistudio/WOOLHOUSE_WEBSITE_BANNER_2020_NEW_1600x570_-1600x570_75ab98f0.jpg',
  },
];

export const STORES_INTRO = {
  heading: 'A La Mode Stores',
  body: 'We are based in Bahrain with 8 outlets, offering the best selection of watches and jewelry. Our retail services extend across GCC region (KSA, UAE, Kuwait, Oman, and Qatar). We provide the latest fashionable, trendy, classic, luxury, sport, and casual collections from international brands. Suitable for any occasion such as birthday, wedding, anniversary, graduation, and such.',
  ctaLabel: 'EXPLORE OUR BRANDS',
  badges: [
    { id: 'shipping', title: 'FREE\nSHIPPING' },
    { id: 'checkout', title: 'SECURE\nCHECKOUT' },
    { id: 'service', title: 'CUSTOMER\nSERVICE' },
    { id: 'guarantee', title: 'SATISFACTION\nGUARANTEE' },
  ],
};

// Preserved verbatim original New Arrivals + newly uploaded Aigner items
export const NEW_ARRIVALS: ProductItem[] = [
  {
    id: 'agw-299001-s',
    brand: 'AIGNER',
    name: 'AIGNER Flora Sasso Ladies Watch',
    category: 'Watches',
    priceBHD: 'BHD 210.000',
    numericPrice: 210,
    image: '/assets/aistudio/AGW-299001-S-305x392_8fd3110b.jpg',
    isStudioCutout: true,
    description:
      'AIGNER Flora Sasso Ladies Watch featuring two-tone stainless steel & yellow gold bangle bracelet, crystal bezel, and mother-of-pearl dial.',
    specs: ['Swiss Quartz', 'Mother of Pearl Dial', 'Two-Tone Steel/Gold', 'Official Warranty'],
  },
  {
    id: 'agw-299002-s',
    brand: 'AIGNER',
    name: 'AIGNER Flora Sasso Ladies Watch',
    category: 'Watches',
    priceBHD: 'BHD 210.000',
    numericPrice: 210,
    image: '/assets/aistudio/AGW-299002-S-305x392_6ead6115.jpg',
    isStudioCutout: true,
    description:
      'AIGNER Flora Sasso Ladies Watch pairing brushed stainless steel and rose-gold tones with signature horseshoe bezel.',
    specs: ['Swiss Quartz', 'Rose Gold Accents', 'Mother of Pearl Dial', 'Official Warranty'],
  },
  {
    id: 'agw-299003-s',
    brand: 'AIGNER',
    name: 'AIGNER Flora Sasso Ladies Watch',
    category: 'Watches',
    priceBHD: 'BHD 215.000',
    numericPrice: 215,
    image: '/assets/aistudio/AGW-299003-S-305x392_f75b1038.jpg',
    isStudioCutout: true,
    description:
      'AIGNER Flora Sasso Ladies Watch crafted in radiant gold-tone finish with sparkling pavé stones.',
    specs: ['Swiss Quartz', 'Gold PVD Finish', 'Pavé Crystal Bezel', 'Official Warranty'],
  },
  {
    id: 'rc5l179m0035',
    brand: 'ROBERTO CAVALLI',
    name: 'Roberto Cavalli Ladies Watch',
    category: 'Watches',
    priceBHD: 'BHD 179.000',
    originalPriceBHD: 'BHD 199.000',
    numericPrice: 179,
    image: '/assets/aistudio/RC5L179M0035-305x392_196bf4cd.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'Roberto Cavalli Ladies Watch with signature two-tone bracelet and vibrant emerald green square dial.',
    specs: ['Swiss Made', 'Emerald Dial', 'Two-Tone Steel', '50m Water Resistance'],
  },
  {
    id: 'rc5l179m0045',
    brand: 'ROBERTO CAVALLI',
    name: 'Roberto Cavalli Ladies Watch',
    category: 'Watches',
    priceBHD: 'BHD 179.000',
    originalPriceBHD: 'BHD 199.000',
    numericPrice: 179,
    image: '/assets/aistudio/RC5L179M0045-305x392_d830cf04.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'Roberto Cavalli Ladies Watch featuring white sunray dial, Roman numerals, and two-tone bracelet.',
    specs: ['Swiss Made', 'Silver Dial', 'Two-Tone Steel', '50m Water Resistance'],
  },
  {
    id: 'rc5l179m0055',
    brand: 'ROBERTO CAVALLI',
    name: 'Roberto Cavalli Ladies Watch',
    category: 'Watches',
    priceBHD: 'BHD 179.000',
    originalPriceBHD: 'BHD 199.000',
    numericPrice: 179,
    image: '/assets/aistudio/RC5L179M0055-305x392_7f1b0302.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'Roberto Cavalli Ladies Watch blending black sunray dial with rose-gold and brushed steel bracelet.',
    specs: ['Swiss Made', 'Rose Gold Accents', 'Black Dial', '50m Water Resistance'],
  },
  {
    id: 'agj-251160',
    brand: 'AIGNER',
    name: 'AIGNER Steel Crest Pendant Necklace',
    category: 'Accessories',
    priceBHD: 'BHD 58.000',
    numericPrice: 58,
    image: '/assets/aistudio/AGJ-251160-SBNL-305x392_73dafeab.jpg',
    isStudioCutout: true,
    description:
      'Fine box-chain stainless steel necklace anchored by an Aigner cylindrical horseshoe crest pendant.',
    specs: ['Stainless Steel', 'Box Chain', 'Gift Box Included', 'Aigner Collection'],
  },
  {
    id: 'agj-251161',
    brand: 'AIGNER',
    name: 'AIGNER Black & Steel Band Ring',
    category: 'Accessories',
    priceBHD: 'BHD 49.000',
    numericPrice: 49,
    image: '/assets/aistudio/AGJ-251161-SRN-305x392_f261d7f4.jpg',
    isStudioCutout: true,
    badge: 'OUT OF STOCK',
    description:
      'Architectural stainless steel ring inlaid with matte black enamel and bold horseshoe medallion.',
    specs: ['Stainless Steel', 'Enamel Inlay', 'Signature Emblem', 'Gift Box Included'],
  },
];

// Preserved verbatim original Special Offers
export const SPECIAL_OFFERS: ProductItem[] = [
  {
    id: 'rouge-sublime',
    brand: 'MIRRORÉ',
    name: 'Rouge Sublime Edp',
    category: 'Fragrances',
    priceBHD: 'BHD 54.000',
    originalPriceBHD: 'BHD 68.000',
    numericPrice: 54,
    image: '/assets/aistudio/ROUGE-SUBLIME-EDP-1-305x392_e9a63ad6.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'MIRRORÉ Rouge Sublime Eau de Parfum with crimson glass bottle and rich saffron-floral signature.',
    specs: ['100ml EDP', 'Amber Floral', 'Signature Glass', 'Gift Packaging'],
  },
  {
    id: 'rabanne-one-million-edt',
    brand: 'RABANNE',
    name: '1 Million Edt',
    category: 'Fragrances',
    priceBHD: 'BHD 41.000',
    originalPriceBHD: 'BHD 52.000',
    numericPrice: 41,
    image: '/assets/aistudio/pr-one-million-edt-50ml-1-305x392_7d7f6706.jpg',
    isStudioCutout: true,
    badge: 'OUT OF STOCK',
    description:
      'Rabanne 1 Million Eau de Toilette 50ml crafted in signature golden ingot flacon.',
    specs: ['50ml EDT', 'Spicy Leather', 'Made in France', 'Authorized Stock'],
  },
  {
    id: 'rabanne-coffret',
    brand: 'RABANNE',
    name: '1 Million Edt Travel 2-Pc Gift Set',
    category: 'Fragrances',
    priceBHD: 'BHD 48.000',
    originalPriceBHD: 'BHD 62.000',
    numericPrice: 48,
    image: '/assets/aistudio/rabanne-one-million-edt-1-305x392_2a30a185.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'Rabanne 1 Million Eau de Toilette collector coffret pairing full bottle and matching travel spray.',
    specs: ['2-Piece Set', 'Presentation Coffret', 'Ready to Gift', 'Authorized Stock'],
  },
  {
    id: 'agp-254002',
    brand: 'AIGNER',
    name: 'AIGNER Matte Black Executive Pen',
    category: 'Accessories',
    priceBHD: 'BHD 42.000',
    originalPriceBHD: 'BHD 50.000',
    numericPrice: 42,
    image: '/assets/aistudio/AGP-254002-305x392_22206a42.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'Precision-balanced Aigner matte black lacquer ballpoint pen with chrome trim and clip emblem.',
    specs: ['Black Lacquer', 'Chrome Appointments', 'Gift Box Included', 'Refillable'],
  },
  {
    id: 'agj-251170',
    brand: 'AIGNER',
    name: 'AIGNER Carbon Crest Cufflinks',
    category: 'Accessories',
    priceBHD: 'BHD 64.000',
    originalPriceBHD: 'BHD 75.000',
    numericPrice: 64,
    image: '/assets/aistudio/AGJ-251170-SCL-305x392_4eb9f928.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description:
      'Round polished steel cufflinks framed with engraved Aigner bezel and woven carbon-textured inlay.',
    specs: ['Stainless Steel', 'Carbon Inlay', 'Swivel Bar Clasp', 'Presentation Case'],
  },
];

// All newly uploaded Aigner Accessories (Jewelry & Pens) incorporated into Accessories Showcase
export const ACCESSORIES_ITEMS: ProductItem[] = [
  {
    id: 'pen-cufflink-set',
    brand: 'FERRÉ MILANO',
    name: 'Executive Pen & Cufflink Gift Collection',
    category: 'Accessories',
    priceBHD: 'BHD 88.000',
    numericPrice: 88,
    image: '/assets/aistudio/PEN-Cufflink-261x216-261x216_572fed2f.jpg',
    isStudioCutout: true,
    description: 'Two-tone octagonal cufflinks paired with engraved writing instruments.',
    specs: ['Gift Box', 'Two-Tone Metal', 'Executive Collection', 'Authorized Stock'],
  },
  {
    id: 'agj-251160-acc',
    brand: 'AIGNER',
    name: 'Steel Crest Chain Necklace',
    category: 'Accessories',
    priceBHD: 'BHD 58.000',
    numericPrice: 58,
    image: '/assets/aistudio/AGJ-251160-SBNL-305x392_73dafeab.jpg',
    isStudioCutout: true,
    description: 'Stainless steel necklace featuring circular Aigner emblem.',
    specs: ['Stainless Steel', 'Gift Box'],
  },
  {
    id: 'agj-251161-acc',
    brand: 'AIGNER',
    name: 'Onyx Enamel Crest Ring',
    category: 'Accessories',
    priceBHD: 'BHD 49.000',
    numericPrice: 49,
    image: '/assets/aistudio/AGJ-251161-SRN-305x392_f261d7f4.jpg',
    isStudioCutout: true,
    description: 'Polished steel ring with black enamel centerpiece.',
    specs: ['Stainless Steel', 'Enamel Inlay'],
  },
  {
    id: 'agj-251163',
    brand: 'AIGNER',
    name: 'Smooth Black Leather Steel Bracelet',
    category: 'Accessories',
    priceBHD: 'BHD 52.000',
    numericPrice: 52,
    image: '/assets/aistudio/AGJ-251163-SBL-305x392_aef997c6.jpg',
    isStudioCutout: true,
    description: 'Genuine smooth black calfskin strap with steel Aigner emblem bar.',
    specs: ['Genuine Leather', 'Magnetic Steel Clasp'],
  },
  {
    id: 'agj-251164',
    brand: 'AIGNER',
    name: 'Octagonal Black Onyx Tag Necklace',
    category: 'Accessories',
    priceBHD: 'BHD 62.000',
    originalPriceBHD: 'BHD 74.000',
    numericPrice: 62,
    image: '/assets/aistudio/AGJ-251164-SNL-C-305x392_8ec29529.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description: 'Beveled black onyx pendant suspended on polished steel box chain.',
    specs: ['Stainless Steel', 'Onyx Inlay'],
  },
  {
    id: 'agj-251167',
    brand: 'AIGNER',
    name: 'Faceted Black Cylinder Bead Bracelet',
    category: 'Accessories',
    priceBHD: 'BHD 46.000',
    numericPrice: 46,
    image: '/assets/aistudio/AGJ-251167-SABL-305x392_a7ad1943.jpg',
    isStudioCutout: true,
    description: 'Adjustable woven cord bracelet strung with black cylindrical beads and steel crest.',
    specs: ['Adjustable Cord', 'Steel Beads'],
  },
  {
    id: 'agj-251168-black',
    brand: 'AIGNER',
    name: 'Polished Black Onyx Spheres Bracelet',
    category: 'Accessories',
    priceBHD: 'BHD 48.000',
    numericPrice: 48,
    image: '/assets/aistudio/AGJ-251168-SABL-305x392_9a669704.jpg',
    isStudioCutout: true,
    description: 'Glossy black onyx bead bracelet accented with engraved Aigner rings.',
    specs: ['Natural Onyx', 'Adjustable Drawstring'],
  },
  {
    id: 'agj-251168-blue',
    brand: 'AIGNER',
    name: 'Blue Sodalite Spheres Bracelet',
    category: 'Accessories',
    priceBHD: 'BHD 48.000',
    numericPrice: 48,
    image: '/assets/aistudio/AGJ-251168-SSBL-305x392_8292f18c.jpg',
    isStudioCutout: true,
    badge: 'OUT OF STOCK',
    description: 'Natural blue sodalite mineral beads framed by steel engraved spacers.',
    specs: ['Blue Sodalite', 'Adjustable Fit'],
  },
  {
    id: 'agj-251170-acc',
    brand: 'AIGNER',
    name: 'Carbon Textured Round Cufflinks',
    category: 'Accessories',
    priceBHD: 'BHD 64.000',
    originalPriceBHD: 'BHD 75.000',
    numericPrice: 64,
    image: '/assets/aistudio/AGJ-251170-SCL-305x392_4eb9f928.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description: 'Signature round carbon cufflinks in presentation box.',
    specs: ['Stainless Steel', 'Carbon Pattern'],
  },
  {
    id: 'agj-251172-silver',
    brand: 'AIGNER',
    name: 'Braided Chestnut Leather Bracelet — Silver',
    category: 'Accessories',
    priceBHD: 'BHD 54.000',
    numericPrice: 54,
    image: '/assets/aistudio/AGJ-251172-SBL-305x392_3372ef76.jpg',
    isStudioCutout: true,
    description: 'Hand-braided brown calfskin bracelet with silver-tone steel clasp and bead.',
    specs: ['Braided Calfskin', 'Steel Bead'],
  },
  {
    id: 'agj-251172-gold',
    brand: 'AIGNER',
    name: 'Braided Chestnut Leather Bracelet — Gold',
    category: 'Accessories',
    priceBHD: 'BHD 56.000',
    numericPrice: 56,
    image: '/assets/aistudio/AGJ-251172-SGBL-305x392_c89335a9.jpg',
    isStudioCutout: true,
    description: 'Hand-braided brown calfskin bracelet featuring golden crest slider.',
    specs: ['Braided Calfskin', 'Gold Crest Accent'],
  },
  {
    id: 'agp-253003',
    brand: 'AIGNER',
    name: 'Metallic Espresso Executive Pen',
    category: 'Accessories',
    priceBHD: 'BHD 44.000',
    numericPrice: 44,
    image: '/assets/aistudio/AGP-253003-305x392_192c839f.jpg',
    isStudioCutout: true,
    description: 'Satin bronze-brown lacquer writing pen with silver clip crest.',
    specs: ['Ballpoint Pen', 'Gift Case'],
  },
  {
    id: 'agp-254002-acc',
    brand: 'AIGNER',
    name: 'Matte Black Chrome Executive Pen',
    category: 'Accessories',
    priceBHD: 'BHD 42.000',
    originalPriceBHD: 'BHD 50.000',
    numericPrice: 42,
    image: '/assets/aistudio/AGP-254002-305x392_22206a42.jpg',
    isStudioCutout: true,
    badge: 'SALE',
    description: 'Timeless matte black barrel with brushed silver center band.',
    specs: ['Ballpoint Pen', 'Chrome Clip'],
  },
  {
    id: 'agp-254003',
    brand: 'AIGNER',
    name: 'Noir Gunmetal Crown Executive Pen',
    category: 'Accessories',
    priceBHD: 'BHD 46.000',
    numericPrice: 46,
    image: '/assets/aistudio/AGP-254003-305x392_1b7493ee.jpg',
    isStudioCutout: true,
    badge: 'OUT OF STOCK',
    description: 'Sleek dark gunmetal barrel crowned with subtle golden finial.',
    specs: ['Gunmetal Trim', 'Gold Finial'],
  },
  {
    id: 'agp-254004-a',
    brand: 'AIGNER',
    name: 'Royal Navy Gunmetal Executive Pen',
    category: 'Accessories',
    priceBHD: 'BHD 46.000',
    numericPrice: 46,
    image: '/assets/aistudio/AGP-254004-A-305x392_9040bfe3.jpg',
    isStudioCutout: true,
    description: 'Deep sapphire blue barrel paired with smoked gunmetal clip and gold cap rim.',
    specs: ['Navy Lacquer', 'Gunmetal Clip'],
  },
];

export const WATCHES_CATEGORY_CONTENT = {
  eyebrow: 'Discover Our',
  title: 'WATCHES',
  description:
    "Explore our beautiful watches. Combining contemporary design with traditional watchmaking skill, you'll find the perfect style in our collection.",
  ctaLabel: 'Explore More',
  mainImage: '/assets/aistudio/WATCHES-946x512_a7449aee.jpg',
  subImages: [
    {
      id: 'w-westend',
      brand: 'West End Watch Co.',
      title: 'Limited Edition Arabic Dial',
      image: '/src/assets/images/watch_westend_editorial_1796163282565.jpg',
    },
    {
      id: 'w-uspa',
      brand: 'U.S. Polo Assn.',
      title: 'Heritage Multi-Color Collection',
      image: '/src/assets/images/watch_uspa_editorial_1796163283702.jpg',
    },
    {
      id: 'w-pierre',
      brand: 'Pierre Cardin',
      title: 'Paris Champagne Edition',
      image: '/src/assets/images/watch_pierre_editorial_1796163283343.jpg',
    },
  ],
};

export const ACCESSORIES_CATEGORY_CONTENT = {
  eyebrow: 'Discover Our',
  title: 'ACCESSORIES',
  description:
    "Explore the different types of fashion accessories that will complete and enhance men and women's outfits.",
  ctaLabel: 'Explore More',
  mainImage: '/assets/aistudio/PEN-Cufflink-261x216-261x216_572fed2f.jpg',
};

export const TRADITIONAL_CATEGORY_CONTENT = {
  eyebrow: 'Discover Our',
  title: 'TRADITIONAL WEAR',
  description:
    'Explore our wide range of most internationally acclaimed brands of textiles, Shmagh and Gtra, and our ready made kids traditional wear that are tailored by our master hands.',
  ctaLabel: 'Explore More',
  mainImage: '/assets/aistudio/946_512_2_-946x512_e58ef57f.JPG',
  subImages: [
    {
      id: 't-woolhouse',
      title: 'Wool House Atelier',
      image:
        '/assets/aistudio/WOOLHOUSE_WEBSITE_BANNER_2020_NEW_1600x570_-1600x570_75ab98f0.jpg',
    },
    {
      id: 't-textiles',
      title: 'International Textiles',
      image: '/assets/hires/wool-textiles.jpg',
    },
    {
      id: 't-kids',
      title: 'Ready Made Kids Traditional Wear',
      image: '/assets/hires/wool-kids.jpg',
    },
    {
      id: 't-shawls',
      title: 'Shawls & Gtra',
      image: '/assets/hires/wool-shawl.jpg',
    },
  ],
};

export interface BrandLogoItem {
  id: string;
  name: string;
  image: string;
}

export const BRAND_LOGOS: BrandLogoItem[] = [
  { id: 'alpina', name: 'Alpina', image: '/assets/aistudio/alpina-logo-200x200_51f83027.jpg' },
  { id: 'aigner', name: 'Aigner', image: '/assets/aistudio/aigner-logo-200x200_ffec0388.jpg' },
  { id: 'candino', name: 'Candino', image: '/assets/aistudio/candino-logo-200x200_feed0bd9.jpg' },
  { id: 'cartier', name: 'Cartier', image: '/assets/aistudio/cartier-logo-200x200_4d03f4f3.jpg' },
  { id: 'casio', name: 'Casio', image: '/assets/aistudio/casio-logo-200x200_e0914a74.jpg' },
  {
    id: 'cavalli-class',
    name: 'Cavalli Class',
    image: '/assets/aistudio/cavalli-class-logo-200x200_d5aced8f.jpg',
  },
  { id: 'chopard', name: 'Chopard', image: '/assets/aistudio/chopard-logo-200x200_fe153416.jpg' },
  { id: 'coach', name: 'Coach', image: '/assets/aistudio/coach-logo-200x200_4df4c047.jpg' },
  { id: 'cross', name: 'Cross', image: '/assets/aistudio/cross-logo-200x200_98450dfc.jpg' },
  { id: 'dior', name: 'Dior', image: '/assets/aistudio/dior-logo-200x200_ecb8d533.jpg' },
  { id: 'dkny', name: 'DKNY', image: '/assets/aistudio/dkny-logo-200x200_c5afc498.jpg' },
  { id: 'esprit', name: 'Esprit', image: '/assets/aistudio/esprit-logo-200x200_77c04cf3.jpg' },
  {
    id: 'ferre-milano',
    name: 'Ferré Milano',
    image: '/assets/aistudio/ferre-milano-logo-200x200_e16ea5b5.jpg',
  },
  { id: 'g-shock', name: 'G-Shock', image: '/assets/aistudio/g-shock-logo-200x200_01fc3a4b.jpg' },
  { id: 'festina', name: 'Festina', image: '/assets/aistudio/festina-logo-200x200_a4467a34.jpg' },
];

export const ORIGINAL_BRANDS = [
  'AIGNER',
  'TESSUTI',
  'Reebok',
  'PIERRE CARDIN',
  'Just cavalli',
  'WEST END WATCH CO.',
  'ROBERTO CAVALLI',
  'FERRÉ MILANO',
  'RABANNE',
  'WOOL HOUSE',
];

export const FOOTER_CONTENT = {
  description:
    "Bahrain's leading authorized retailer for watches, fashion jewelry, accessories and leather items, perfumes, gifts, and traditional wear.",
  categoriesLinks: ['Watches', 'Gifts', 'Fragrances', 'Makeup', 'Offers', 'Contact Us'],
  sitemapLinks: [
    'About Us',
    'Store Locator',
    'Gift Cards',
    'Login/Register',
    'Privacy Policy',
    'Terms & Conditions',
  ],
  phone: '+973 17748 999',
  whatsapp: '97338498999',
  appStoreLabel: 'Download on the App Store',
  googlePlayLabel: 'GET IT ON Google Play',
  paymentMethods: [
    'VISA',
    'MasterCard',
    'VISA DEBIT',
    'JCB',
    'benefit',
    'PayGCC',
    'Knet',
    'mada',
    'AMERICAN EXPRESS',
    'Apple Pay',
  ],
  poweredBy: 'Powered By FABRIC',
  copyright: 'A LA MODE © 2026 All Rights Reserved.',
};

export const ALL_CATALOG_ITEMS: ProductItem[] = [
  ...NEW_ARRIVALS,
  ...SPECIAL_OFFERS,
  ...ACCESSORIES_ITEMS,
];
