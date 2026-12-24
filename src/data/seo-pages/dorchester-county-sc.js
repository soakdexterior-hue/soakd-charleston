import { JOB_PHOTOS } from '../media.js';

/**
 * Dorchester County, SC — county page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'county',
  path: '/service-areas/dorchester-county-sc',
  parentPath: '/service-areas',
  name: 'Dorchester County, SC',
  geoPlacename: 'Dorchester County',
  cardImage: '/images/service-areas/dorchester-county-sc.jpg',
  cardDescription: 'Summerville’s pines, porches and pollen, plus the rest of the county.',

  metaTitle: 'Summerville & Dorchester County Pressure Washing | Soakd',
  metaDescription:
    'House washing, driveways, roofs and gutters in Summerville and Dorchester County, where the pines never stop dropping. Call 843-826-6708.',

  copy: {
    hero: {
      headline: 'Pressure Washing in Summerville and Dorchester County, SC',
      subtext:
        'Summerville calls itself the Flower Town in the Pines, and if you own a house here you know what the pines do. Straw in the gutters, pollen on the porch, and shade that keeps siding and driveways damp. We clean up after all of it.',
      image: '/images/service-areas/dorchester-county-sc.jpg',
      imageAlt: 'Colonial Dorchester State Historic Site, Dorchester County, SC',
      formTitle: 'Get a Free Quote in Dorchester County',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Made for life under the pines',
      subheading: 'Where we would start on most Dorchester County homes.',
      image: JOB_PHOTOS.dorchesterCountyTallWindow,
      imageAlt: 'Soakd technician on a ladder cleaning a tall interior window in a Dorchester County home',
      items: [
        {
          title: 'Gutters and downspouts',
          text: 'Pine straw weaves into a mat that water runs right over. [Gutter cleaning](/gutter-cleaning) clears it out and flushes the downspouts so you know they drain.',
        },
        {
          title: 'Driveways and front walks',
          text: 'Straw left on concrete leaves brown stains, and algae fills in the shade. [Pressure washing](/pressure-washing) brings the color back.',
        },
        {
          title: 'Porches and siding',
          text: '[Soft washing](/soft-washing) for painted porches in the historic district and vinyl siding in newer neighborhoods. Same low pressure, different amount of care.',
        },
        {
          title: 'Windows after pollen',
          text: 'Wait for the yellow to stop falling, then have the [windows](/window-cleaning), screens and sills done together.',
        },
      ],
    },
    why: {
      eyebrow: 'Around the county',
      heading: 'Old Summerville, new Summerville and farther out',
      subheading: 'One county, a few different kinds of house.',
      image: JOB_PHOTOS.dorchesterCountyKitchenWindows,
      imageAlt: 'Kitchen windows being cleaned from outside at a Dorchester County home',
      items: [
        {
          title: 'Historic Summerville',
          text: 'Raised cottages with wraparound porches sit under tall pines and azaleas. Old paint and wood trim need low pressure and a close look first.',
        },
        {
          title: 'Oakbrook, Knightsville and Summers Corner',
          text: 'Mostly newer siding and shingle roofs. Green north walls and black roof streaks are the usual requests, and both are soft-wash jobs.',
        },
        {
          title: 'Ridgeville and St. George',
          text: 'Longer driveways, more dust and more outbuildings. Tell us what you want included so the quote covers the whole property.',
        },
      ],
    },
    faq: {
      title: 'Dorchester County Exterior Cleaning Questions',
      items: [
        {
          question: 'How often do gutters need cleaning under pine trees?',
          answer: 'At least twice a year. If pines hang directly over the roof, check them every season. Straw comes down all year, with the biggest drop in fall.',
        },
        {
          question: 'Can you wash the house without hurting my azaleas?',
          answer: 'Yes. Our soft washing solutions are biodegradable and safe for landscaping. If your azaleas are in bloom, you may want to wait a couple of weeks so the rinse does not knock the flowers off.',
        },
        {
          question: 'Do you charge extra to come to Summerville?',
          answer: 'You will see the full price before we start, wherever you are. Summerville is a regular part of our service area.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Dorchester County, SC',
      heading: 'Summerville and beyond',
      subtext: 'We serve Summerville and the rest of [Dorchester County](https://www.dorchestercountysc.gov/). Call 843-826-6708 for a free quote.',
    },
  },
};
