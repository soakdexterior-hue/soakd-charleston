import { JOB_PHOTOS } from '../media.js';

/**
 * Charleston County, SC — county page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'county',
  path: '/service-areas/charleston-county-sc',
  parentPath: '/service-areas',
  name: 'Charleston County, SC',
  geoPlacename: 'Charleston County',
  cardImage: '/images/service-areas/charleston-county-sc.jpg',
  cardDescription: 'Beach towns, the historic peninsula, the sea islands and everything between.',

  metaTitle: 'Charleston County Pressure Washing & Exterior Cleaning | Soakd',
  metaDescription:
    'Exterior cleaning across Charleston County: beach houses, historic homes and shaded suburbs. Find your town or call Soakd at 843-826-6708.',

  copy: {
    hero: {
      headline: 'Exterior Cleaning Across Charleston County',
      subtext:
        'Charleston County is long and thin, with ocean down one whole side. A house on the front beach at Folly and a brick ranch in West Ashley are twenty-some minutes apart and need completely different care. Find your town below, or read on for how we think about each part of the county.',
      image: '/images/service-areas/charleston-county-sc.jpg',
      imageAlt: 'Historic Charleston County, SC',
      formTitle: 'Get a Free Quote in Charleston County',
    },
    benefits: {
      eyebrow: 'Our services',
      heading: 'What we do in every corner of the county',
      subheading: 'Five services, matched to the surface in front of us.',
      image: JOB_PHOTOS.johnsIslandBrickHome,
      imageAlt: 'Brick home with a cobbled motor court in Charleston County',
      items: [
        {
          title: 'Pressure washing',
          text: 'High pressure for hard surfaces only: driveways, sidewalks, pool decks and patios. [See pressure washing](/pressure-washing).',
        },
        {
          title: 'Soft washing and roof washing',
          text: 'Low pressure for siding, stucco and painted wood, and for the [black algae streaks](/roof-washing) that show up on so many local roofs. [See soft washing](/soft-washing).',
        },
        {
          title: 'Window cleaning',
          text: 'Inside, outside, screens, tracks and sills. [See window cleaning](/window-cleaning).',
        },
        {
          title: 'Gutter cleaning',
          text: 'Debris out, downspouts flushed, photos when we are done. [See gutter cleaning](/gutter-cleaning).',
        },
      ],
    },
    why: {
      eyebrow: 'County conditions',
      heading: 'Three kinds of dirty in one county',
      subheading: 'Which one sounds like your house?',
      image: JOB_PHOTOS.mountPleasantRaisedHome,
      imageAlt: 'Pale aqua raised home with double porches in Mount Pleasant',
      items: [
        {
          title: 'Salt: the barrier islands',
          text: '[Folly Beach](/service-areas/charleston-county-sc/folly-beach), [Sullivan’s Island](/service-areas/charleston-county-sc/sullivans-island) and [Isle of Palms](/service-areas/charleston-county-sc/isle-of-palms) need windows cleaned every three to four months and a regular rinse of everything else.',
        },
        {
          title: 'Shade: the older neighborhoods',
          text: '[James Island](/service-areas/charleston-county-sc/james-island), West Ashley and parts of [Johns Island](/service-areas/charleston-county-sc/johns-island) sit under mature oaks. Mildew and full gutters are the main fights.',
        },
        {
          title: 'Pollen: everywhere, every spring',
          text: 'Pine pollen turns the whole [county](https://www.charlestoncounty.org/) yellow. If you wash once a year, do it after the pollen stops.',
        },
      ],
    },
    faq: {
      title: 'Charleston County Exterior Cleaning Questions',
      items: [
        {
          question: 'Which service should I start with?',
          answer: 'Start with what is causing harm, not what looks worst. Overflowing gutters come first, then slippery walks, then mildew on siding, then windows. If the house is going on the market, reverse it.',
        },
        {
          question: 'Do you serve North Charleston and West Ashley?',
          answer: 'Yes. They do not have pages of their own yet, but we work in both. The [Charleston](/service-areas/charleston-county-sc/charleston) page covers West Ashley in more detail.',
        },
        {
          question: 'Do you clean storefronts and offices?',
          answer: 'Yes. We handle commercial storefronts, offices and maintenance contracts. Tell us your opening hours so we can work around customers.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Charleston County, SC',
      heading: 'All of Charleston County',
      subtext: 'From the beach towns to the Ashley River and out to Seabrook. Most jobs are booked within 48 hours, and quotes are free.',
    },
  },
};
