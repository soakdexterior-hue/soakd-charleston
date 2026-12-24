import { JOB_PHOTOS } from '../../media.js';

/**
 * Sullivan's Island, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/sullivans-island',
  parentPath: '/service-areas/charleston-county-sc',
  name: "Sullivan's Island, SC",
  geoPlacename: "Sullivan's Island",
  cardImage: '/images/service-areas/charleston-county-sc/sullivans-island.jpg',
  cardDescription: 'Old cottages, tall raised homes and salt air on every side.',

  metaTitle: 'Sullivan’s Island House Washing & Window Cleaning | Soakd',
  metaDescription:
    'Careful soft washing, window and roof cleaning for Sullivan’s Island cottages and raised homes. Locally owned and insured. Call 843-826-6708.',

  copy: {
    hero: {
      headline: 'House Washing and Window Cleaning on Sullivan’s Island',
      subtext:
        'Homes on Sullivan’s Island range from restored cottages near Fort Moultrie to tall new builds on pilings, and salt air reaches every one of them. We clean with low pressure and patience, because out here the finishes are often either very old or very expensive.',
      image: '/images/service-areas/charleston-county-sc/sullivans-island.jpg',
      imageAlt: "Sullivan's Island, SC homes and palmettos seen from Fort Moultrie",
      formTitle: "Get a Free Quote in Sullivan's Island",
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Gentle methods for exposed homes',
      subheading: 'Low pressure on the house, higher pressure only on the hard stuff.',
      image: JOB_PHOTOS.sullivansIslandModernHome,
      imageAlt: "Modern white home with tall glass doors on Sullivan's Island, ladder and tools set out",
      items: [
        {
          title: 'Painted and cedar siding',
          text: '[Soft washing](/soft-washing) clears mildew and salt from wood siding, shutters and porch ceilings without raising the grain or lifting paint.',
        },
        {
          title: 'Big glass and old glass',
          text: 'Newer homes have walls of windows, and older ones have small wavy panes. Both are part of our [window cleaning](/window-cleaning), with screens, tracks and sills included.',
        },
        {
          title: 'Metal roofs and shingles',
          text: 'Low-pressure [roof washing](/roof-washing) removes algae and grime without scouring the finish on a metal roof or the granules on a shingle one.',
        },
      ],
    },
    why: {
      eyebrow: 'Sullivan’s Island conditions',
      heading: 'Salt, sand and thick greenery',
      subheading: 'A small island with a lot of exposure.',
      image: JOB_PHOTOS.softWashShingleHome,
      imageAlt: 'Soakd technician rinsing a shingle-sided home beside a palmetto',
      items: [
        {
          title: 'Salt on metal',
          text: 'Hinges, light fixtures and railings show corrosion first. Rinsing salt off as part of a house wash is an easy way to be kinder to them.',
        },
        {
          title: 'Dense plants near the house',
          text: 'The maritime thicket behind the dunes gives great privacy and holds moisture. Walls behind wax myrtles and oleanders stay damp and grow mildew.',
        },
        {
          title: 'Height',
          text: 'With living space raised above flood level, the first floor is really the second. We use water-fed poles to reach much of that glass from the ground.',
        },
      ],
    },
    faq: {
      title: "Sullivan's Island Exterior Cleaning Questions",
      items: [
        {
          question: 'Can you clean old wavy glass?',
          answer: 'Yes, by hand and with light pressure. Tell us if any panes are cracked or the glazing putty is loose, since those should be repaired before anyone scrubs them.',
        },
        {
          question: 'Is soft washing safe for cedar shingles?',
          answer: 'Yes, when it is done at low pressure. The wood will look lighter once the mildew is gone. If you like the silvered look, tell us so we can talk about how much to take off.',
        },
        {
          question: 'Do you clean second homes when the owners are away?',
          answer: 'Exterior-only work can usually be arranged that way. For inside windows, someone needs to let us in. Tell us your preference when you request a quote.',
        },
        {
          question: 'Which nearby areas do you cover?',
          answer: '[Isle of Palms](/service-areas/charleston-county-sc/isle-of-palms) across Breach Inlet and [Mount Pleasant](/service-areas/charleston-county-sc/mount-pleasant) across the Ben Sawyer Bridge.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: "Sullivan's Island, SC",
      heading: 'Every station on the island',
      subtext: 'We work throughout the [Town of Sullivan’s Island](https://sullivansisland.sc.gov/). Give us your station number and which side of Middle Street you are on, and we will know what kind of exposure to expect.',
    },
  },
};
