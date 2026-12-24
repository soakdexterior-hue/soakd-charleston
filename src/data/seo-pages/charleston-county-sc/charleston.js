import { JOB_PHOTOS } from '../../media.js';

/**
 * Charleston, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/charleston',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Charleston, SC',
  geoPlacename: 'Charleston',
  cardImage: '/images/service-areas/charleston-county-sc/charleston.jpg',
  cardDescription: 'Piazzas, old brick and stucco downtown, brick ranches and big oaks in West Ashley.',

  metaTitle: 'Downtown Charleston & West Ashley Exterior Cleaning | Soakd',
  metaDescription:
    'Soft washing, pressure washing, windows and gutters for downtown Charleston and West Ashley homes, from piazzas to brick ranches. Call 843-826-6708.',

  copy: {
    hero: {
      headline: 'Exterior Cleaning for Downtown Charleston and West Ashley Homes',
      subtext:
        'We are based at 62 South Street on the peninsula, so downtown is home. We soft wash siding and stucco, pressure wash driveways and walks, clean windows and clear gutters, and we match the method to the house, because a stucco single house and a West Ashley brick ranch should not be cleaned the same way.',
      image: '/images/service-areas/charleston-county-sc/charleston.jpg',
      imageAlt: 'Charleston, SC skyline over the Ashley River',
      formTitle: 'Get a Free Quote in Charleston',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Old houses need a lighter hand',
      subheading: 'The surface decides the method, not the other way around.',
      image: JOB_PHOTOS.stuccoMultipaneWindows,
      imageAlt: 'Soakd technician scrubbing old multi-pane windows on a stucco building',
      items: [
        {
          title: 'Stucco, painted wood and piazzas',
          text: '[Soft washing](/soft-washing) lifts the green film off shaded walls, piazza ceilings and railings at low pressure. High pressure can chip old paint and push water behind wood siding.',
        },
        {
          title: 'Historic brick',
          text: 'Older Charleston brick is softer than modern brick and is often set in lime mortar, which a pressure washer can cut right out of the joint. We keep the pressure low on it and tell you up front if a wall should be left alone.',
        },
        {
          title: 'Driveways, walks and courtyards',
          text: '[Pressure washing](/pressure-washing) is for the hard surfaces: concrete, bluestone and paver courtyards that go slick and black where the sun never reaches.',
        },
        {
          title: 'Windows',
          text: '[Window cleaning](/window-cleaning) covers inside and outside glass, screens, tracks and sills, including small divided panes that have to be done one at a time.',
        },
      ],
    },
    why: {
      eyebrow: 'On the peninsula and across the Ashley',
      heading: 'Two very different places to clean a house',
      subheading: 'Same humidity, different problems.',
      image: JOB_PHOTOS.charlestonHymansStorefrontWindows,
      imageAlt: "Soakd technician on a ladder squeegeeing the front windows at Hyman's Seafood in downtown Charleston",
      items: [
        {
          title: 'Tight side yards downtown',
          text: 'Single houses sit close to their neighbors, so one side often gets almost no sun or breeze. That is usually the wall that turns green first, and getting to it takes planning around gates, gardens and parked cars.',
        },
        {
          title: 'Oaks over West Ashley',
          text: 'In neighborhoods like Byrnes Downs and Avondale, mature trees drop leaves, moss and pollen straight onto roofs. [Gutter cleaning](/gutter-cleaning) matters more there than on a treeless lot.',
        },
        {
          title: 'Salt from the harbor',
          text: 'Homes near the Battery and Lockwood Drive catch salt spray on windy days. It dries as a haze on glass and metal that rain does not fully rinse away.',
        },
      ],
    },
    faq: {
      title: 'Charleston Exterior Cleaning Questions',
      items: [
        {
          question: 'Can you clean a historic house without damaging it?',
          answer: 'Yes, when the method fits the material. We use low-pressure soft washing on stucco, painted wood and older brick, and save high pressure for concrete and similar hard surfaces. If you see loose mortar, flaking paint or cracked stucco, point it out when you ask for a quote so we can plan around it.',
        },
        {
          question: 'How do you handle parking and access downtown?',
          answer: 'Tell us about street parking, locked gates and shared driveways when you request your quote. Many peninsula homes share a narrow drive or a side gate with the house next door, and it goes more smoothly when both sides know the day.',
        },
        {
          question: 'Do you serve West Ashley and North Charleston too?',
          answer: 'Yes. We work across the peninsula, West Ashley and North Charleston, as well as [James Island](/service-areas/charleston-county-sc/james-island) and [Johns Island](/service-areas/charleston-county-sc/johns-island).',
        },
        {
          question: 'How soon can you come out?',
          answer: 'Most jobs are booked within 48 hours, and weekends are available. Spring fills up fastest because everyone wants the pollen gone at once.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Charleston, SC',
      heading: 'Exterior cleaning across the City of Charleston',
      subtext: 'We cover the peninsula from the Battery to Wagener Terrace, plus West Ashley on the other side of the [City of Charleston](https://www.charleston-sc.gov/). Not sure if you are in range? Call 843-826-6708 and ask.',
    },
  },
};
