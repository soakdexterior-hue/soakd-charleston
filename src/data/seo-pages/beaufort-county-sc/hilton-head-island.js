import { WINDOW_CLEANING } from '../../media.js';

/**
 * Hilton Head Island, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/beaufort-county-sc/hilton-head-island',
  parentPath: '/service-areas/beaufort-county-sc',
  name: 'Hilton Head Island, SC',
  geoPlacename: 'Hilton Head Island',
  cardImage: '/images/service-areas/beaufort-county-sc/hilton-head-island.jpg',
  cardDescription: 'Villas and vacation homes under a heavy tree canopy.',

  metaTitle: 'Hilton Head Pressure Washing & Window Cleaning | Soakd',
  metaDescription:
    'Villas, vacation homes and shaded driveways cleaned on Hilton Head Island. Windows, soft washing, pressure washing. Free quotes: 843-826-6708.',

  copy: {
    hero: {
      headline: 'Pressure Washing and Window Cleaning on Hilton Head Island',
      subtext:
        'Hilton Head hides its houses in the trees, usually behind a gate and painted in quiet, natural colors. Dark siding and deep shade can hide mildew for a long time. By the time you notice it, the walkway is slick and the windows are spotted too.',
      image: '/images/service-areas/beaufort-county-sc/hilton-head-island.jpg',
      imageAlt: 'Harbour Town Lighthouse and marina on Hilton Head Island, SC',
      imageCredit: 'Locust member / Wikimedia Commons, CC BY 4.0',
      formTitle: 'Get a Free Quote in Hilton Head Island',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'For owners who live here and owners who don’t',
      subheading: 'Exterior care for homes, villas and rentals.',
      image: WINDOW_CLEANING.oceanViewPictureWindow,
      imageAlt: 'Technician cleaning floor-to-ceiling glass that looks out on the dunes',
      items: [
        {
          title: 'Walks and driveways',
          text: 'Pine straw and oak leaves leave brown tannin stains on concrete, and algae follows. [Pressure washing](/pressure-washing) takes care of both.',
        },
        {
          title: 'Earth-tone siding and stucco',
          text: 'Growth is hard to see on tan, gray and brown walls. [Soft washing](/soft-washing) often shows owners how far the color had drifted.',
        },
        {
          title: 'View windows',
          text: '[Window cleaning](/window-cleaning) for salt-hazed ocean glass and pollen-coated golf and lagoon views, inside and out.',
        },
        {
          title: 'Roofs and gutters',
          text: 'Pine straw collects in roof valleys and holds moisture. [Roof washing](/roof-washing) and [gutter cleaning](/gutter-cleaning) are best done together.',
        },
      ],
    },
    why: {
      eyebrow: 'Hilton Head conditions',
      heading: 'Gates, managers and guests',
      subheading: 'The logistics matter as much as the cleaning.',
      image: WINDOW_CLEANING.saltFilmBeachHouse,
      imageAlt: 'Technician wiping salt film off the windows of a beach house on pilings',
      items: [
        {
          title: 'Gated communities',
          text: 'Sea Pines, Hilton Head Plantation, Palmetto Dunes and others each have their own gate rules. Let us know who arranges the vendor pass.',
        },
        {
          title: 'Turnover days',
          text: 'In season, many rentals change over on the same weekend days. Midweek gaps or the shoulder months are easier on guests and on scheduling.',
        },
        {
          title: 'Off-island owners',
          text: 'If you manage your house from another state, tell us how you would like to approve the quote and who has the keys for any inside glass.',
        },
      ],
    },
    faq: {
      title: 'Hilton Head Island Exterior Cleaning Questions',
      items: [
        {
          question: 'Can you clean my villa if I don’t own the building exterior?',
          answer: 'Usually the windows, screens, patio and entry are yours, and the siding and roof belong to the regime. Check your documents, then ask us to quote only your part.',
        },
        {
          question: 'What is the best time of year?',
          answer: 'Late spring, once the pine pollen is down, suits most owners. For rentals, we suggest a second window cleaning in the fall, after the busiest months.',
        },
        {
          question: 'Why is my shaded walkway so slippery?',
          answer: 'That is algae. It thrives where concrete stays damp under trees. Washing removes it, and trimming back low branches to let in some sun slows its return.',
        },
        {
          question: 'Do you travel to Hilton Head from Charleston?',
          answer: 'Yes, by appointment. It is a long drive for us, so we plan these jobs ahead. Ask for available dates when you request a quote.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Hilton Head Island, SC',
      heading: 'Serving Hilton Head Island',
      subtext: 'We take planned jobs across the [Town of Hilton Head Island](https://hiltonheadislandsc.gov/), and in nearby [Bluffton](/service-areas/beaufort-county-sc/bluffton) on the way.',
    },
  },
};
