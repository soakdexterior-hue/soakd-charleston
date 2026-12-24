/**
 * Single source of truth for business identity.
 *
 * Phone, site URL and review counts were previously hardcoded across ~15 files.
 * New work should import from here; existing pages get migrated opportunistically.
 * Safe to import from Node build scripts — no image or asset imports.
 */

export const SITE_URL = 'https://soakdcharleston.com';

export const BUSINESS = {
  name: 'Soakd Pressure Washing',
  shortName: 'Soakd',
  phone: '843-826-6708',
  phoneHref: 'tel:+18438266708',
  telephone: '+1-843-826-6708',
  email: 'info@soakdcharleston.com',
  // Address and hours mirror the Google Business Profile. Google cross-checks the
  // two, so change them there and here together.
  streetAddress: '62 South St',
  postalCode: '29403',
  address: '62 South St, Charleston, SC 29403',
  hours: 'Open 24 hours',
  city: 'Charleston',
  state: 'SC',
  tagline: 'Exterior Done Premium',
  description:
    'Professional pressure washing, window cleaning, soft washing and gutter cleaning across Charleston, SC and the Lowcountry. Fully insured, locally owned, 200+ five-star reviews.',
  url: SITE_URL,
  logo: 'https://media.base44.com/images/public/69bdabf65e992908c9993001/e35df7792_Soakdlogo1.jpg/v1/crop/x_80,y_70,w_1000,h_800/fill/w_500,h_400/soakd-logo.jpg',
  // Social share image: Base44's 1200x630 crop of the wide logo (house standard).
  ogImage: 'https://media.base44.com/images/public/69bdabf65e992908c9993001/e35df7792_Soakdlogo1.jpg/v1/fill/w_1200,h_630/e35df7792_Soakdlogo1.jpg',
};

// Google Business Profile — listing name "SoakD Pressure Washing".
//
// `cid` is the listing's Google Customer ID (hex 0xea41326144ec9fce), resolved
// from the short link Karan supplied. Links and embeds are keyed off the CID
// rather than a name search, so they always land on this exact listing and can
// never drift to a competitor's.
export const GOOGLE_BUSINESS = {
  cid: '16879828271710904270',
  shortUrl: 'https://maps.app.goo.gl/8fC9GcGmHBu2QHE57',
  profileUrl: 'https://www.google.com/maps?cid=16879828271710904270',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJi_Hr1c6ssiYRzp_sRGEyQeo',
  embedUrl: 'https://www.google.com/maps?cid=16879828271710904270&output=embed',
  rating: 5.0,
};

export const FACEBOOK_URL =
  'https://www.facebook.com/p/Soakd-Window-Cleaning-61577295965487/';

/**
 * GA4 Measurement ID ("G-XXXXXXXXXX"). Analytics stays off while this is empty —
 * see src/lib/analytics.js. Not a secret; it is visible on any site using GA4.
 */
export const GA4_MEASUREMENT_ID = '';
