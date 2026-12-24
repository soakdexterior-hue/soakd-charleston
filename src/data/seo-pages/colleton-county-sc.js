import { IMAGES, JOB_PHOTOS } from '../media.js';

/**
 * Colleton County, SC — county page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'county',
  path: '/service-areas/colleton-county-sc',
  parentPath: '/service-areas',
  name: 'Colleton County, SC',
  geoPlacename: 'Colleton County',
  cardImage: '/images/service-areas/colleton-county-sc.jpg',
  cardDescription: 'Walterboro homes, Edisto Beach houses and rural properties.',

  metaTitle: 'Walterboro & Colleton County Pressure Washing | Soakd',
  metaDescription:
    'Pressure washing, house washing and window cleaning for Walterboro, Edisto Beach and Colleton County properties. Free quotes: 843-826-6708.',

  copy: {
    hero: {
      headline: 'Pressure Washing and House Washing in Colleton County, SC',
      subtext:
        'Colleton County runs from Walterboro’s old main streets down through the ACE Basin to the sand at Edisto Beach. Some homes here deal with farm dust, some with swamp humidity and some with straight salt air, so tell us where you are and we will tell you what it needs.',
      image: '/images/service-areas/colleton-county-sc.jpg',
      imageAlt: 'The Colleton County Courthouse in Walterboro, SC',
      formTitle: 'Get a Free Quote in Colleton County',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Homes, storefronts and everything on the property',
      subheading: 'List it all once and get one price.',
      image: JOB_PHOTOS.brushOnWetGlass,
      imageAlt: 'Water-fed brush scrubbing a wet window, seen from inside',
      items: [
        {
          title: 'Houses and porches',
          text: '[Soft washing](/soft-washing) for wood, vinyl and brick homes with green siding or a mildewed porch.',
        },
        {
          title: 'Drives, walks and slabs',
          text: '[Pressure washing](/pressure-washing) for concrete driveways, carports, patios and sidewalks.',
        },
        {
          title: 'Storefronts',
          text: 'Clean glass and a clean sidewalk do a lot for a small-town shop. We do [window cleaning](/window-cleaning) for businesses too, on a regular schedule if you want one.',
        },
      ],
    },
    why: {
      eyebrow: 'Around the county',
      heading: 'Inland, marsh and beach',
      subheading: 'Same county, very different wear.',
      image: IMAGES.roofWashing,
      imageAlt: 'Soakd technician washing a standing-seam metal roof from above',
      items: [
        {
          title: 'Walterboro',
          text: 'Older homes under big trees near downtown collect leaves, mildew and roof algae. [Gutters](/gutter-cleaning) and a gentle house wash are the place to start.',
        },
        {
          title: 'Edisto Beach',
          text: 'Raised beach houses get salt on every side and sand in every track. Windows need attention every three to four months, especially on rentals.',
        },
        {
          title: 'Rural properties',
          text: 'Dust, pollen and well-water rust stains are common. Rust needs a different treatment from algae, so send a photo if you see orange.',
        },
      ],
    },
    faq: {
      title: 'Colleton County Exterior Cleaning Questions',
      items: [
        {
          question: 'Do you come out as far as Walterboro and Edisto Beach?',
          answer: 'Yes, by planned visit. Both are a drive from our base in Charleston, so ask about dates and list everything you want done in one trip.',
        },
        {
          question: 'What should I tell you about a rural property?',
          answer: 'Where the outdoor spigots are, roughly how long the driveway is, and which buildings you want done. If the house is on a well, tell us that too.',
        },
        {
          question: 'When is the best time to wash an Edisto Beach house?',
          answer: 'Late spring, after the pollen and before the busiest rental weeks. A second window cleaning in the fall takes off the summer’s salt.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Colleton County, SC',
      heading: 'Serving Colleton County',
      subtext: 'From Walterboro to Edisto Beach, across [Colleton County](https://www.colletoncounty.org/). Free quotes, and you know the price before we arrive.',
    },
  },
};
