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
    note:
      'Explore our flooring collection, from warm wood finishes to durable modern surfaces, and find the right foundation for your space.',
    children: [
      {
        label: 'Wooden Flooring',
        children: [
          {
            label: 'Oak Wood Flooring',
            match: { category: 'flooring', titles: ['Oak Solid Wood Flooring'] },
          },
          {
            label: 'Kasai Wood Flooring',
            match: { category: 'flooring', titles: ['Kasai Solid Wood Flooring'] },
          },
          {
            label: 'General Wooden Flooring',
            match: { category: 'flooring', titles: ['General Wooden Flooring'] },
            image: '/images/images/WhatsApp Image 2026-11-23 at 6.41.20 PM.jpeg',
          },
          {
            label: 'Turkish Wooden Flooring',
            match: {
              category: 'flooring',
              titles: ['Turkish Wooden Flooring'],
            },
            image: '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.16.00 PM.jpeg',
          },
          {
            label: 'Malaysian Wooden Flooring',
            match: {
              category: 'flooring',
              titles: ['Malaysian Wooden Flooring'],
            },
            image: '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.17.06 PM.jpeg',
          },
        ],
      },
      {
        label: 'Laminate Floor',
        match: { category: 'flooring', subCategories: ['Laminate Floor'] },
      },
      {
        label: 'Artificial Grass',
        match: { category: 'flooring', subCategories: ['Artificial Grass'] },
      },
      {
        label: 'Vinyl Floor',
        match: { category: 'flooring', subCategories: ['Vinyl Flooring'] },
      },
      {
        label: 'SPC Floor',
        match: { category: 'flooring', subCategories: ['SPC Flooring'] },
      },
      {
        label: 'Deck Flooring',
        match: { category: 'flooring', titles: ['Decking Flooring Collection'] },
      },
      {
        label: 'Carpet Tile',
        match: { category: 'flooring', subCategories: ['Carpet Tile'] },
      },
      {
        label: 'Gym Flooring',
        match: {
          category: 'flooring',
          titles: ['Gym & Outdoor Decking Flooring'],
        },
      },
      {
        label: 'Accessories',
        children: [
          {
            label: 'Skirting',
            image: '/images/products/accessories/skirting-board.jpg',
          },
          {
            label: 'Toe Molding',
            image: '/images/products/accessories/toe-molding.jpg',
          },
          {
            label: 'Reducer',
            image: '/images/products/accessories/flooring-reducer.jpg',
          },
          {
            label: 'Stopper',
            image: '/images/products/accessories/door-stopper.jpg',
          },
        ],
      },
    ],
  },

  {
    id: 'wall-coverings',
    label: 'Wall Coverings',
    href: '/catalog?category=wall-coverings',
    children: [
      {
        label: 'Imported Textured Paper Wallpapers',
        note: 'Imported textured paper wallpapers.',
        match: {
          category: 'wall-coverings',
          titles: ['Imported Textured Paper Wallpapers'],
        },
      },
      {
        label: 'Custom Printed Wallpaper Mural',
        match: {
          category: 'wall-coverings',
          titles: ['Custom Printed Wallpaper Mural'],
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
    children: [
      {
        label: 'Ceiling Finishes & Designs',
        match: { category: 'ceiling', subCategories: ['Ceilings'] },
      },
    ],
  },

  {
    id: 'window-coverings',
    label: 'Window Coverings',
    href: '/catalog?category=window-coverings',
    children: [
      {
        label: 'Curtains',
        match: { category: 'window-coverings', subCategories: ['Curtains'] },
      },
      {
        label: 'Blinds Selection',
        match: { category: 'window-coverings', subCategories: ['Window Blinds'] },
      },
    ],
  },

  {
    id: 'doors',
    label: 'Doors',
    href: '/catalog?category=doors',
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
