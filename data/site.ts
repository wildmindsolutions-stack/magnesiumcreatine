import type { Site } from '@/lib/types';

// Settings for magnesiumcreatine.com. This file only chooses headings, layout and which products to show.
// Every fact on the site (specifications, descriptions, features, company details) comes from
// lib/catalog.ts and lib/company.ts, which are copied from adityachemicals.in. Don't add claims here.
const site: Site = {
  key: 'magnesiumcreatine',
  domain: 'magnesiumcreatine.com',
  wordmark: ['Magnesium', 'Creatine'],
  name: 'Magnesium Creatine',
  tagline: 'Magnesium creatine & creatine salts · Aditya Chemicals',
  keywords: ['magnesium creatine', 'magnesium creatine chelate', 'magnesium creatine bulk', 'magnesium creatine supplier', 'CAS 290357-35-6', 'creatine malate', 'creatine citrate', 'creatine gluconate', 'creatine orotate'],
  market: 'global',
  nav: [
    { label: 'Magnesium Creatine', href: '/products/magnesium-creatine/' },
    { label: 'Specification', href: '/#specification' },
    { label: 'Creatine salts', href: '/products/' },
    { label: 'Quality', href: '/quality/' },
    { label: 'About', href: '/about/' },
  ],
  products: ['magnesium-creatine', 'creatine-malate', 'creatine-citrate', 'creatine-gluconate', 'creatine-orotate'],
  owns: ['magnesium-creatine', 'creatine-malate', 'creatine-citrate', 'creatine-gluconate', 'creatine-orotate'],
  productsTitle: 'Magnesium creatine and creatine salts',
  home: {
    metaTitle: 'Magnesium Creatine Manufacturer & Bulk Supplier | CAS 290357-35-6',
    heroTitle: 'Magnesium Creatine manufacturer and bulk supplier',
    heroHighlight: 'Magnesium Creatine',
    focus: 'product',
    photos: { intro: '/img/scenes/food-2.jpg', features: '/img/scenes/banner-magnesium.jpg' },
  },
};

export default site;
