import { JOB_PHOTOS } from '../../media.js';

/**
 * Isle of Palms, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/isle-of-palms',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Isle of Palms, SC',
  geoPlacename: 'Isle of Palms',
  cardImage: '/images/service-areas/charleston-county-sc/isle-of-palms.jpg',
  cardDescription: 'Ocean-view glass, pool decks and rental homes that need to be guest-ready.',

  metaTitle: 'Isle of Palms Window Cleaning & Pressure Washing | Soakd',
  metaDescription:
    'Clear ocean views and clean pool decks for Isle of Palms homes, villas and rentals. Windows, soft washing, pressure washing. Call 843-826-6708.',

  copy: {
    hero: {
      headline: 'Window Cleaning and Pressure Washing on Isle of Palms',
      subtext:
        'People pay for the view on Isle of Palms, and salt film is what gets in the way of it. We clean ocean-facing glass, soft wash siding, and pressure wash pool decks and driveways for year-round homes, second homes and rentals.',
      image: '/images/service-areas/charleston-county-sc/isle-of-palms.jpg',
      imageAlt: 'Isle of Palms, SC fishing pier over the Atlantic surf',
      imageCredit: 'DiscoverWithDima / Wikimedia Commons, CC BY-SA 4.0',
      formTitle: 'Get a Free Quote in Isle of Palms',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'The view, the pool deck and the walk up',
      subheading: 'What guests and neighbors see first.',
      image: JOB_PHOTOS.isleOfPalmsBeachHouse,
      imageAlt: 'Raised beach house on Isle of Palms seen from its dune walkover, with a ladder set on the porch',
      items: [
        {
          title: 'Ocean-facing windows and doors',
          text: '[Window cleaning](/window-cleaning) inside and out with screens, tracks and sills included. If your deck has glass railings, mention them when you ask for a quote.',
        },
        {
          title: 'Pool decks and patios',
          text: '[Pressure washing](/pressure-washing) lifts algae, sunscreen residue and leaf stains from concrete. On pavers we ease off so the sand stays in the joints.',
        },
        {
          title: 'Siding and stucco',
          text: '[Soft washing](/soft-washing) for fiber cement, stucco and painted trim, where high pressure can force water in behind the surface.',
        },
        {
          title: 'Gutters',
          text: 'Palmetto fronds and boots do not break down the way oak leaves do. They plug a downspout whole. [Gutter cleaning](/gutter-cleaning) includes flushing every downspout.',
        },
      ],
    },
    why: {
      eyebrow: 'Isle of Palms conditions',
      heading: 'Beachfront, Wild Dunes or back-island',
      subheading: 'Where you are on the island changes how often you need us.',
      image: JOB_PHOTOS.waterFedPoleUpperWindows,
      imageAlt: 'Soakd technician cleaning second-story windows with a water-fed pole',
      items: [
        {
          title: 'Front row',
          text: 'Oceanfront and second-row homes get salt on the glass within days of a windy spell. A regular schedule works better here than waiting until it looks bad.',
        },
        {
          title: 'Wild Dunes',
          text: 'Homes and villas in Wild Dunes sit behind a gate and often answer to an association. Let us know about vendor passes and quiet hours before the day of the job.',
        },
        {
          title: 'Waterway side',
          text: 'Homes along the Intracoastal deal more with mildew, marsh pollen and dock grime than with sand.',
        },
      ],
    },
    faq: {
      title: 'Isle of Palms Exterior Cleaning Questions',
      items: [
        {
          question: 'When should I book before rental season?',
          answer: 'Early spring, before the first long stays. If you can wait until the heaviest pollen has passed, the cleaning will hold up better. Tell us which dates the house is empty and we will aim for one of them.',
        },
        {
          question: 'Can you clean just the ocean side?',
          answer: 'Yes. Doing the salt-exposed side more often and the whole house once or twice a year is a sensible way to spend the money.',
        },
        {
          question: 'Will pressure washing hurt my pool deck?',
          answer: 'Not when the pressure suits the surface. Broom-finished concrete can take more than pavers, coral stone or a painted deck. Tell us what yours is made of, or send a photo.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Isle of Palms, SC',
      heading: 'From Breach Inlet to Wild Dunes',
      subtext: 'We serve the whole [City of Isle of Palms](https://www.iop.net/), beachfront to waterway. Allow extra time for the Connector on summer weekends, because we do.',
    },
  },
};
