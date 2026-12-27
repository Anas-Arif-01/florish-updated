/*
  The catalog structure — used by BOTH the navbar "Catalog" dropdown and the
  card pages on /catalog (click a card → its sub-items show as cards → …).

    Level 1   e.g. Flooring            → /catalog?category=flooring
    Level 2   e.g. Wooden Flooring     → /catalog?category=flooring&path=wooden-flooring
    Level 3   e.g. Solid Wood          → …&path=wooden-flooring/solid-wood-flooring
    (you can nest deeper, everything handles it automatically)

  Built from the Product Catalog PDF. The PDF lists things flat, so the
  grouping (e.g. Solid Wood / Laminated under Wooden Floor) is a best guess —
  edit freely.

  Per item you can set:
    match  which products from data/products.ts belong to it (by the product's
           subCategory and/or part of its title). Products show as cards on
           that item's page.
    image  a photo for the item's card. If left out, the card uses
           a photo of one of its products, or a plain placeholder.
    note   text shown on the item's page when it has no products yet.
*/

export interface ProductMatch {
  category?: 'flooring' | 'wall-coverings' | 'ceiling' | 'window-coverings' | 'doors' | 'glass-paper';
  subCategories?: string[]; // product.subCategory is one of these
  titles?: string[]; // exact product titles
}

export interface MenuNode {
  label: string;
  slug?: string;
  legacyPaths?: string[][];
  children?: MenuNode[];
  match?: ProductMatch;
  image?: string;
  note?: string;
}

export interface MenuRoot extends MenuNode {
  id: string; // also the ?category= value
  href: string;
  dividerBefore?: boolean; // draws a thin line above this item in the dropdown
}

export const MENU_TREE: MenuRoot[] = [
  { id: 'all', label: 'All Items', href: '/catalog' },

  {
    id: 'flooring',
    label: 'Flooring',
    href: '/catalog?category=flooring',
    image: '/images/category-covers/5e600031.jpeg',
    note:
      'Explore our flooring collection, from warm wood finishes to durable modern surfaces, and find the right foundation for your space.',
    children: [
      {
        label: 'Wooden Floor',
        slug: 'wooden-flooring',
        image: '/images/category-covers/5e600031.jpeg',
        children: [
          {
            label: 'Solid Wood Floor',
            children: [
              {
                label: 'Kasai Wood',
                slug: 'kasai-wood-flooring',
                legacyPaths: [['wooden-flooring', 'kasai-wood-flooring']],
                match: { category: 'flooring', titles: ['Kasai Solid Wood Flooring'] },
              },
              {
                label: 'Okan Wood',
                match: { category: 'flooring', titles: ['Okan Solid Wood Flooring'] },
              },
              {
                label: 'Oak Wood',
                slug: 'oak-wood-flooring',
                legacyPaths: [['wooden-flooring', 'oak-wood-flooring']],
                match: { category: 'flooring', titles: ['Oak Solid Wood Flooring'] },
              },
              {
                label: 'General Wooden Flooring',
                legacyPaths: [['wooden-flooring', 'general-wooden-flooring']],
                match: { category: 'flooring', titles: ['General Wooden Flooring'] },
                image: '/images/images/WhatsApp Image 2026-11-23 at 6.41.20 PM.jpeg',
              },
            ],
          },
          {
            label: 'Laminate Floor',
            image: '/images/category-covers/38a19461.jpeg',
            legacyPaths: [['laminate-floor']],
            children: [
              {
                label: 'Malaysian Wood',
                slug: 'malaysian-wooden-flooring',
                legacyPaths: [['wooden-flooring', 'malaysian-wooden-flooring']],
                match: { category: 'flooring', titles: ['Malaysian Wooden Flooring'] },
                image: '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.17.06 PM.jpeg',
              },
              {
                label: 'Turkish Wood',
                slug: 'turkish-wooden-flooring',
                legacyPaths: [['wooden-flooring', 'turkish-wooden-flooring']],
                match: { category: 'flooring', titles: ['Turkish Wooden Flooring'] },
                image: '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.16.00 PM.jpeg',
              },
              {
                label: 'Chinese',
                children: [
                  {
                    label: 'Chinese U-Groove Laminate Flooring',
                    legacyPaths: [['laminate-floor', 'chinese-u-groove-laminate-flooring']],
                    match: { category: 'flooring', titles: ['Chinese U-Groove Laminate Flooring'] },
                  },
                  {
                    label: 'Chinese Square Edge Economy Series',
                    legacyPaths: [['laminate-floor', 'chinese-square-edge-economy-series']],
                    match: { category: 'flooring', titles: ['Chinese Square Edge Economy Laminate'] },
                  },
                  {
                    label: 'Chinese EIR Surface Wooden Floor',
                    legacyPaths: [['laminate-floor', 'chinese-eir-surface-wooden-floor']],
                    match: { category: 'flooring', titles: ['Chinese EIR Laminate Floor'] },
                  },
                ],
              },
              {
                label: 'German',
                slug: 'german-laminate-flooring',
                legacyPaths: [['laminate-floor', 'german-laminate-flooring']],
                match: { category: 'flooring', titles: ['German Laminate Flooring'] },
              },
              {
                label: '3D Floor',
                slug: '3-d-chinese-floor',
                legacyPaths: [['3-d-chinese-floor']],
                match: { category: 'flooring', titles: ['3-D Chinese Floor'] },
                image: '/images/category-covers/3d-chinese-floor.webp',
              },
              {
                label: 'Herringbone Floor',
                slug: 'chinese-8mm-herringbone-floor',
                legacyPaths: [['chinese-8mm-herringbone-floor']],
                match: { category: 'flooring', titles: ['Chinese 8mm Herringbone Floor'] },
                image: '/images/category-covers/5fcf11ca.jpeg',
              },
              {
                label: 'Turkish Laminate Flooring',
                legacyPaths: [['laminate-floor', 'turkish-laminate-flooring']],
                match: { category: 'flooring', titles: ['Turkish Laminate Flooring'] },
              },
              {
                label: 'Krono Swiss Laminate Flooring',
                legacyPaths: [['laminate-floor', 'krono-swiss-laminate-flooring']],
                match: { category: 'flooring', titles: ['Krono Swiss Laminate Flooring'] },
              },
              {
                label: '12mm Semi-Gloss Laminate Flooring',
                legacyPaths: [['laminate-floor', '12mm-semi-gloss-laminate-flooring']],
                match: { category: 'flooring', titles: ['12mm Semi-Gloss Laminate Flooring'] },
              },
            ],
          },
        ],
      },
      {
        label: 'Deck Flooring',
        match: { category: 'flooring', titles: ['Decking Flooring Collection'] },
        image: '/images/category-covers/9961bc44.jpeg',
      },
      {
        label: 'Gym Flooring',
        image: '/images/category-covers/f3a53bce.jpeg',
        children: [
          {
            label: 'American Tile',
            match: { category: 'flooring', titles: ['American Tile'] },
          },
          {
            label: 'Roll Gym Floor',
            match: { category: 'flooring', titles: ['Roll Gym Floor'] },
          },
          {
            label: 'Gym & Outdoor Decking Flooring',
            match: { category: 'flooring', titles: ['Gym & Outdoor Decking Flooring'] },
          },
        ],
      },
      {
        label: 'Carpet Tile',
        match: { category: 'flooring', subCategories: ['Carpet Tile'] },
        image: '/images/category-covers/carpet-tile.webp',
      },
      {
        label: 'Vinyl Floor',
        match: { category: 'flooring', subCategories: ['Vinyl Flooring'] },
        image: '/images/category-covers/vinyl-floor.webp',
      },
      {
        label: 'Artificial Grass',
        match: { category: 'flooring', subCategories: ['Artificial Grass'] },
        image: '/images/category-covers/d890e300.jpeg',
      },
      {
        label: 'SPC Floor',
        match: { category: 'flooring', subCategories: ['SPC Flooring'] },
        image: '/images/category-covers/spc-floor.webp',
      },
      {
        label: 'Accessories',
        image: '/images/category-covers/flooring-accessories.webp',
        children: [
          {
            label: 'Skirting',
            match: { category: 'flooring', subCategories: ['Skirting'] },
          },
          {
            label: 'PVC Skirting',
            match: { category: 'flooring', subCategories: ['PVC Skirting'] },
          },
          {
            label: 'Aluminium Tee & Reducer',
            match: { category: 'flooring', subCategories: ['Aluminium Tee & Reducer'] },
          },
          {
            label: 'Reducers & Profiles',
            match: { category: 'flooring', subCategories: ['Reducers & Profiles'] },
          },
        ],
      },
    ],
  },

  {
    id: 'wall-coverings',
    label: 'Wall Coverings',
    href: '/catalog?category=wall-coverings',
    image: '/images/category-covers/19c91194.jpeg',
    children: [
      {
        label: 'Wallpapers',
        match: {
          category: 'wall-coverings',
          subCategories: ['Wallpapers'],
        },
      },
      {
        label: 'Wooden Texture Wallpaper',
        match: {
          category: 'wall-coverings',
          subCategories: ['Wooden Texture Wallpaper'],
        },
      },
      {
        label: 'Customised Murals',
        match: {
          category: 'wall-coverings',
          subCategories: ['Customised Murals'],
        },
      },
      {
        label: 'Wall Moulding',
        match: {
          category: 'wall-coverings',
          subCategories: ['Wall Moulding'],
        },
      },
      {
        label: 'Feature Wall',
        match: {
          category: 'wall-coverings',
          subCategories: ['Feature Wall'],
        },
      },
      {
        label: '3D PU Panels',
        match: { category: 'wall-coverings', subCategories: ['3D PU Panels'] },
      },
      {
        label: '3D Wavy PU Panels',
        match: { category: 'wall-coverings', subCategories: ['3D Wavy PU Panels'] },
      },
      {
        label: 'Mushroom Series PU Panels (4 Colours)',
        match: {
          category: 'wall-coverings',
          subCategories: ['Mushroom Series PU Panels'],
        },
      },
      {
        label: 'Stone Design PU Panels',
        match: {
          category: 'wall-coverings',
          subCategories: ['Stone Design PU Panels'],
        },
      },
      {
        label: 'Cobble Stone Series PU Panels',
        match: {
          category: 'wall-coverings',
          subCategories: ['Cobble Stone Series PU Panels'],
        },
      },
      {
        label: 'Rock Series PU Stone',
        match: {
          category: 'wall-coverings',
          subCategories: ['Rock Series PU Stone'],
        },
      },
      {
        label: 'Wall Panels',
        match: { category: 'wall-coverings', subCategories: ['Wall Panels'] },
      },
      {
        label: 'Glass Paper',
        match: { category: 'wall-coverings', subCategories: ['Glass Paper'] },
      },
    ],
  },

  {
    id: 'ceiling',
    label: 'Ceilings',
    href: '/catalog?category=ceiling',
    image: '/images/category-covers/2e0535eb.jpeg',
    children: [
      {
        label: 'Ceiling Design',
        match: { category: 'ceiling', subCategories: ['Ceiling Design'] },
      },
      {
        label: 'POP Ceiling Design',
        match: { category: 'ceiling', subCategories: ['POP Ceiling Design'] },
      },
      {
        label: 'Ceiling Finishes & Designs',
        match: { category: 'ceiling', subCategories: ['Ceilings'] },
        image: '/images/category-covers/2e0535eb.jpeg',
      },
    ],
  },

  {
    id: 'window-coverings',
    label: 'Window Coverings',
    href: '/catalog?category=window-coverings',
    image: '/images/category-covers/4621e635.jpeg',
    children: [
      {
        label: 'Curtain Cloths',
        match: { category: 'window-coverings', subCategories: ['Curtain Cloths'] },
      },
      {
        label: 'Curtains',
        match: { category: 'window-coverings', subCategories: ['Curtains'] },
      },
      {
        label: 'Blinds',
        match: { category: 'window-coverings', subCategories: ['Blinds'] },
      },
    ],
  },

  {
    id: 'doors',
    label: 'Doors',
    href: '/catalog?category=doors',
    image: '/images/category-covers/14fb1fac.jpeg',
    children: [
      {
        label: 'Door Partition / Folding Door (PVC Material)',
        match: { category: 'doors', subCategories: ['Door Partition / Folding Door (PVC Material)'] },
      },
      {
        label: 'Wooden Door',
        match: { category: 'doors', subCategories: ['Wooden Door'] },
      },
      {
        label: 'Aluminium Sliding Door',
        match: { category: 'doors', subCategories: ['Aluminium Sliding Door'] },
      },
    ],
  },
];
