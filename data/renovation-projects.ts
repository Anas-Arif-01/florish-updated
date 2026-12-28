import { CLIENT_IMAGES } from '@/data/client-images';

export interface RenovationProject {
  title: string;
  images: {
    src: string;
    alt: string;
  }[];
}

export const RENOVATION_PROJECTS: RenovationProject[] = [
  {
    title: 'Full-house renovation',
    images: [
      'WhatsApp Image 2026-11-23 at 6.37.07 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.08 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.08 PM (2).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.08 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.09 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.09 PM (2).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.09 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.10 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.10 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.11 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.11 PM (2).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.11 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.12 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.12 PM (2).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.12 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.23 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.24 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.24 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.25 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.25 PM (2).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.25 PM.jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.26 PM (1).jpeg',
      'WhatsApp Image 2026-11-23 at 6.37.26 PM.jpeg',
    ].map((filename) => ({
      src: `/images/images/${filename}`,
      alt: 'Interior and exterior from a completed full-house renovation',
    })),
  },
  {
    title: 'Custom curtains',
    images: CLIENT_IMAGES.curtains.map((src) => ({
      src,
      alt: 'Custom curtains and window treatments in a finished interior',
    })),
  },
];
