import { JOB_PHOTOS } from '../../media.js';

/**
 * Seabrook Island, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/seabrook-island',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Seabrook Island, SC',
  geoPlacename: 'Seabrook Island',
  cardImage: '/images/service-areas/charleston-county-sc/seabrook-island.jpg',
  cardDescription: 'Homes and villas tucked into maritime forest behind the gate.',

  metaTitle: 'Seabrook Island Exterior Cleaning & Windows | Soakd',
  metaDescription:
    'Window cleaning, soft washing and roof cleaning for Seabrook Island homes and villas under the maritime forest. Free quotes: 843-826-6708.',

  copy: {
    hero: {
      headline: 'Exterior Cleaning for Seabrook Island Homes and Villas',
      subtext:
        'Seabrook’s houses are tucked into the trees on purpose, and that shade comes with a cost: mildew on the siding, moss and algae on the roof, and leaves in every valley. Add salt from the beach side and you have a house that needs regular, gentle cleaning.',
      image: '/images/service-areas/charleston-county-sc/seabrook-island.jpg',
      imageAlt: 'Egrets on a marsh boardwalk on Seabrook Island, SC',
      imageCredit: 'chucka_nc / Wikimedia Commons, CC BY-SA 2.0',
      formTitle: 'Get a Free Quote in Seabrook Island',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Clean the house, keep the setting',
      subheading: 'Low-pressure work that respects wood siding and the woods around it.',
      image: JOB_PHOTOS.seabrookIslandRaisedHome,
      imageAlt: 'Soakd work truck parked outside a raised white home under live oaks on Seabrook Island',
      items: [
        {
          title: 'Stained and painted wood siding',
          text: '[Soft washing](/soft-washing) removes green and black growth from natural-toned siding without leaving the stripes and gouges a pressure washer can.',
        },
        {
          title: 'Roofs under the canopy',
          text: 'Leaves and moss hold water against the shingles. [Roof washing](/roof-washing) clears the growth at low pressure, and it pairs well with a [gutter cleaning](/gutter-cleaning).',
        },
        {
          title: 'Screened porches',
          text: 'Porch screens catch pollen and mildew long before the windows show it. Cleaning them brings back both the light and the breeze.',
        },
      ],
    },
    why: {
      eyebrow: 'Seabrook conditions',
      heading: 'Behind the gate and under the trees',
      subheading: 'A little planning saves everyone a trip.',
      image: JOB_PHOTOS.liveOakWoodHomeWash,
      imageAlt: 'Soakd technician washing a tall wood-sided home shaded by oaks and palmettos',
      items: [
        {
          title: 'Gate access',
          text: 'Seabrook is private, so we need to be on the list before we arrive. Tell us how your vendor passes work when you book.',
        },
        {
          title: 'Villas and shared buildings',
          text: 'If your villa’s exterior is maintained by a regime, check which parts are yours to clean. Windows, screens and porches often are. Siding and roofs often are not.',
        },
        {
          title: 'Marsh, beach or golf course',
          text: 'Marsh-front homes along Bohicket Creek see humid air and midges on the glass. Beach-side homes see salt. Wooded interior lots see the most mildew.',
        },
      ],
    },
    faq: {
      title: 'Seabrook Island Exterior Cleaning Questions',
      items: [
        {
          question: 'How often should a wooded Seabrook home be washed?',
          answer: 'Check it each spring. Shaded siding often needs a wash every year, while roofs usually go two to three years between soft washes.',
        },
        {
          question: 'Will you disturb the wildlife or landscaping?',
          answer: 'We use biodegradable solutions and low pressure on the house. If there is a nest, a pond or a planting you want us to stay away from, show us before we start.',
        },
        {
          question: 'Can you clean a second home while we are away?',
          answer: 'Exterior work, usually yes, as long as gate access is arranged. Inside glass needs someone to open the house.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Seabrook Island, SC',
      heading: 'Serving Seabrook Island',
      subtext: 'We come out through [Johns Island](/service-areas/charleston-county-sc/johns-island) to homes and villas across the [Town of Seabrook Island](https://www.townofseabrookisland.org/). It is a longer drive, so grouping services into one visit makes sense.',
    },
  },
};
