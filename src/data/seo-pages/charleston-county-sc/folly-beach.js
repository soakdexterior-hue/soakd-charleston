import { JOB_PHOTOS } from '../../media.js';

/**
 * Folly Beach, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/folly-beach',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Folly Beach, SC',
  geoPlacename: 'Folly Beach',
  cardImage: '/images/service-areas/charleston-county-sc/folly-beach.jpg',
  cardDescription: 'Salt on the glass, sand in the tracks, and rentals on a tight turnaround.',

  metaTitle: 'Folly Beach Window Cleaning & House Washing | Soakd',
  metaDescription:
    'Salt film, sand and mildew cleaned off Folly Beach homes and rentals. Windows, soft washing, decks and driveways. Free quotes at 843-826-6708.',

  copy: {
    hero: {
      headline: 'Window Cleaning and House Washing on Folly Beach',
      subtext:
        'On Folly, the ocean is on one side of your house and the marsh is on the other. Salt film builds up on the glass, sand packs into the door tracks, and the shaded space underneath stays damp. We clean raised beach houses from the pilings to the top-floor windows.',
      image: '/images/service-areas/charleston-county-sc/folly-beach.jpg',
      imageAlt: 'Aerial view of Folly Beach, SC shoreline and beachfront homes',
      formTitle: 'Get a Free Quote in Folly Beach',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Top to bottom on a raised house',
      subheading: 'Including the parts guests notice.',
      image: JOB_PHOTOS.bluePorchHomeWash,
      imageAlt: 'Soakd technician washing a blue two-story house with screened porches',
      items: [
        {
          title: 'Ocean-side glass',
          text: '[Window cleaning](/window-cleaning) takes off the salt haze that makes a beach view look foggy. For homes this close to the water we suggest every three to four months.',
        },
        {
          title: 'Sliding door tracks',
          text: 'Sand in the track is what makes a slider grind and stick. Tracks and sills are part of our window service, not an extra.',
        },
        {
          title: 'Siding, stairs and railings',
          text: '[Soft washing](/soft-washing) removes salt and mildew from siding, stair rails and porch ceilings without stripping paint that already has a hard life out here.',
        },
        {
          title: 'Under the house',
          text: '[Pressure washing](/pressure-washing) clears sand and algae from the parking pad, outdoor shower area and concrete beneath the house.',
        },
      ],
    },
    why: {
      eyebrow: 'Folly Beach conditions',
      heading: 'Rentals, year-round homes and salt',
      subheading: 'The calendar matters as much as the weather.',
      image: JOB_PHOTOS.squeegeeSoapyWindow,
      imageAlt: 'Soakd technician pulling a squeegee across a soapy window',
      items: [
        {
          title: 'Between guests',
          text: 'If your house is a rental, tell us your open dates when you ask for a quote. Exterior work fits best in a gap between bookings, when nobody is on the porch.',
        },
        {
          title: 'Beach side or river side',
          text: 'Oceanfront homes near East and West Ashley Avenue take direct spray. Homes facing the Folly River get less salt but more mildew and marsh pollen, so the priorities are different.',
        },
        {
          title: 'After a storm',
          text: 'Wind-driven salt and grit cover every side of the house, even the ones that normally stay clean. A rinse and a window cleaning soon after keeps it from sitting on metal fixtures and glass.',
        },
      ],
    },
    faq: {
      title: 'Folly Beach Exterior Cleaning Questions',
      items: [
        {
          question: 'How often should beach house windows be cleaned?',
          answer: 'Every three to four months is a good starting point near the ocean. If you rent the house, a cleaning before the season starts and another midway through covers the months that matter most.',
        },
        {
          question: 'Why not just hose the salt off?',
          answer: 'Hosing helps, and it is a good habit between cleanings. But hose water dries into spots of its own, and it does not get the film that has already baked on.',
        },
        {
          question: 'Can you work with my property manager?',
          answer: 'Yes. Give us their name and number when you call or text 843-826-6708, and tell us who should approve the price.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Folly Beach, SC',
      heading: 'From the Washout to the west end',
      subtext: 'We clean homes across the [City of Folly Beach](https://www.cityoffollybeach.com/). Beach traffic on Folly Road is real, so summer jobs go best early in the day.',
    },
  },
};
