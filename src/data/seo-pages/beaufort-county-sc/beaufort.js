import { WINDOW_CLEANING } from '../../media.js';

/**
 * Beaufort, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/beaufort-county-sc/beaufort',
  parentPath: '/service-areas/beaufort-county-sc',
  name: 'Beaufort, SC',
  geoPlacename: 'Beaufort',
  cardImage: '/images/service-areas/beaufort-county-sc/beaufort.jpg',
  cardDescription: 'Historic porches, tabby and Spanish moss on the Beaufort River.',

  metaTitle: 'Beaufort SC Soft Washing & Window Cleaning | Soakd',
  metaDescription:
    'Low-pressure cleaning for Beaufort’s historic homes, tabby, porches and windows, plus driveways and gutters. Request a free quote: 843-826-6708.',

  copy: {
    hero: {
      headline: 'Soft Washing and Window Cleaning in Beaufort, SC',
      subtext:
        'Beaufort’s oldest homes were built with wide porches, tall windows and, in many cases, tabby, a mix of lime, sand and oyster shell that no one should aim a pressure washer at. We clean historic and newer homes here with the lightest method that will do the job.',
      image: '/images/service-areas/beaufort-county-sc/beaufort.jpg',
      imageAlt: 'Woods Memorial Bridge spanning the Beaufort River in Beaufort, SC',
      formTitle: 'Get a Free Quote in Beaufort',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Careful with the old, thorough with the rest',
      subheading: 'How we approach the materials you find in Beaufort.',
      image: WINDOW_CLEANING.dividedLightHistoric,
      imageAlt: 'Technician cleaning small divided panes on a shuttered historic house',
      items: [
        {
          title: 'Porches and painted wood',
          text: '[Soft washing](/soft-washing) clears mildew from two-story porches, columns and clapboard without forcing water into old joints.',
        },
        {
          title: 'Tabby and soft masonry',
          text: 'Tabby and lime mortar wear away under pressure. We will look at photos first, and if a surface is too fragile to clean safely, we will say so.',
        },
        {
          title: 'Multi-pane windows',
          text: 'Six-over-six sashes mean a lot of small panes and corners. [Window cleaning](/window-cleaning) on these is handwork, and we price it that way up front.',
        },
        {
          title: 'Modern concrete',
          text: 'Driveways, sidewalks and pool decks are the right place for [pressure washing](/pressure-washing).',
        },
      ],
    },
    why: {
      eyebrow: 'Beaufort conditions',
      heading: 'Moss, river air and deep shade',
      subheading: 'What wears on a house along the Beaufort River.',
      image: WINDOW_CLEANING.ladderHistoricRiverHome,
      imageAlt: 'Technician on a ladder at the upper windows of a porch-fronted home',
      items: [
        {
          title: 'Spanish moss and oak litter',
          text: 'Moss blows out of the live oaks and into gutters, where it ropes together and blocks the outlet. [Gutter cleaning](/gutter-cleaning) twice a year helps keep water off old foundations.',
        },
        {
          title: 'The Point and downtown',
          text: 'Shaded lots and river humidity mean mildew on porch ceilings and north walls. These are the first spots to check.',
        },
        {
          title: 'Lady’s Island and newer neighborhoods',
          text: 'Vinyl and fiber cement siding clean up quickly with a soft wash, and shingle roofs here grow the same black algae streaks seen all over the coast.',
        },
      ],
    },
    faq: {
      title: 'Beaufort Exterior Cleaning Questions',
      items: [
        {
          question: 'Can tabby be pressure washed?',
          answer: 'We do not recommend it. Tabby is a soft lime material with exposed shell, and pressure can wash the surface away for good. A gentle, low-pressure approach is the most we would consider, and only after seeing its condition.',
        },
        {
          question: 'Do I need approval to clean a house in the historic district?',
          answer: 'Routine cleaning and exterior changes are different things, but rules vary and we are not the authority on them. If your home is in the historic district, check with the city before booking anything beyond a gentle wash.',
        },
        {
          question: 'How does scheduling work, since you are based in Charleston?',
          answer: 'Ask us for dates when you request your quote. Beaufort is a longer trip than our Charleston jobs, so we plan it ahead, and combining several services into one visit is worth it.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Beaufort, SC',
      heading: 'Beaufort, Port Royal and Lady’s Island',
      subtext: 'We take jobs in and around the [City of Beaufort](https://www.cityofbeaufort.org/). Text photos of anything old or delicate to 843-826-6708 and we can give you a better answer.',
    },
  },
};
