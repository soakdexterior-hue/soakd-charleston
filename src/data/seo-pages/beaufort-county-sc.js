import { WINDOW_CLEANING } from '../media.js';

/**
 * Beaufort County, SC — county page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'county',
  path: '/service-areas/beaufort-county-sc',
  parentPath: '/service-areas',
  name: 'Beaufort County, SC',
  geoPlacename: 'Beaufort County',
  cardImage: '/images/service-areas/beaufort-county-sc.jpg',
  cardDescription: 'Beaufort, Bluffton and Hilton Head Island, by planned visit.',

  metaTitle: 'Beaufort County SC Exterior Cleaning Services | Soakd',
  metaDescription:
    'Planned exterior cleaning visits for Beaufort, Bluffton and Hilton Head Island homes, villas and rentals. Request dates and a free quote online.',

  copy: {
    hero: {
      headline: 'Exterior Cleaning in Beaufort County, SC',
      subtext:
        'Beaufort County is the southern end of our service area. We are based in Charleston, so we plan these visits ahead and try to get as much done as we can in one trip: house wash, windows, driveway and gutters together.',
      image: '/images/service-areas/beaufort-county-sc.jpg',
      imageAlt: 'Historic architecture in Beaufort County, SC',
      formTitle: 'Get a Free Quote in Beaufort County',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Make one visit count',
      subheading: 'A full exterior service, in the order we would do it.',
      image: WINDOW_CLEANING.waterFedPoleExterior,
      imageAlt: 'Water-fed pole reaching the upper windows of a home',
      items: [
        {
          title: 'First, gutters and roof',
          text: '[Gutter cleaning](/gutter-cleaning) and low-pressure [roof washing](/roof-washing) come first, since everything up there ends up below.',
        },
        {
          title: 'Then siding and porches',
          text: '[Soft washing](/soft-washing) removes mildew and salt from walls, trim and porch ceilings.',
        },
        {
          title: 'Then windows',
          text: '[Window cleaning](/window-cleaning) goes after the wash, so the glass is not splashed once it is clean.',
        },
        {
          title: 'Last, concrete',
          text: '[Pressure washing](/pressure-washing) the driveway and walks clears away whatever came off the house.',
        },
      ],
    },
    why: {
      eyebrow: 'Around the county',
      heading: 'Three towns, three sets of priorities',
      subheading: 'Pick yours for the details.',
      image: WINDOW_CLEANING.highRiseExterior,
      imageAlt: 'Technician cleaning balcony glass from outside',
      items: [
        {
          title: 'Beaufort',
          text: 'Historic porches, old glass and tabby call for the gentlest methods. See [Beaufort](/service-areas/beaufort-county-sc/beaufort).',
        },
        {
          title: 'Bluffton',
          text: 'Old Town cottages on one hand, new communities with construction dust on the other. See [Bluffton](/service-areas/beaufort-county-sc/bluffton).',
        },
        {
          title: 'Hilton Head Island',
          text: 'Gate passes, rental calendars and heavy shade shape the job. See [Hilton Head Island](/service-areas/beaufort-county-sc/hilton-head-island).',
        },
      ],
    },
    faq: {
      title: 'Beaufort County Exterior Cleaning Questions',
      items: [
        {
          question: 'Do you really come from Charleston?',
          answer: 'Yes. We are a Charleston company, not a franchise with a local office. That is why we ask Beaufort County customers to plan ahead and tell us everything they want done.',
        },
        {
          question: 'Can you handle a rental or second home?',
          answer: 'Yes. Give us your open dates, the gate instructions and the name of the person who can approve the quote. Exterior-only visits usually do not need anyone at the house.',
        },
        {
          question: 'Can neighbors share a visit?',
          answer: 'Yes, and it helps. If two or three homes nearby want work done, mention it in your request so we can plan them for the same trip.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Beaufort County, SC',
      heading: 'Serving Beaufort County',
      subtext: 'Beaufort, Port Royal, Bluffton, Okatie and Hilton Head Island are all in [Beaufort County](https://www.beaufortcountysc.gov/). Not listed? Ask us.',
    },
  },
};
