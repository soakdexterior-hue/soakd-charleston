import { WINDOW_CLEANING } from '../../media.js';

/**
 * Bluffton, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/beaufort-county-sc/bluffton',
  parentPath: '/service-areas/beaufort-county-sc',
  name: 'Bluffton, SC',
  geoPlacename: 'Bluffton',
  cardImage: '/images/service-areas/beaufort-county-sc/bluffton.jpg',
  cardDescription: 'Old Town cottages on the May River and fast-growing new communities.',

  metaTitle: 'Bluffton SC House Washing & Pressure Washing | Soakd',
  metaDescription:
    'House washing, driveways, windows and gutters for Bluffton homes, from Old Town to the newer communities on 170. Free quotes: 843-826-6708.',

  copy: {
    hero: {
      headline: 'House Washing and Pressure Washing in Bluffton, SC',
      subtext:
        'Bluffton is really two towns: a small historic one on the May River, and a much larger, newer one spreading out along 278 and 170. We wash the old cottages gently, and get construction dust, algae and pollen off the new homes.',
      image: '/images/service-areas/beaufort-county-sc/bluffton.jpg',
      imageAlt: 'Live oaks overlooking the May River in Bluffton, SC',
      imageCredit: 'Townofbluffton / Wikimedia Commons, CC BY-SA 3.0',
      formTitle: 'Get a Free Quote in Bluffton',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'For the porch in Old Town and the driveway off 170',
      subheading: 'Pick what you need, or have the whole exterior done.',
      image: WINDOW_CLEANING.screenRinseBackyard,
      imageAlt: 'Technician rinsing window screens on a lawn under pine trees',
      items: [
        {
          title: 'Driveways and lanais',
          text: 'Wide concrete drives and screened back patios are standard in the newer communities. [Pressure washing](/pressure-washing) handles the concrete, and we go lighter on pavers.',
        },
        {
          title: 'Siding',
          text: 'Fiber cement and vinyl get a [soft wash](/soft-washing). In Old Town, painted wood and tin-roofed porches get the same treatment, only slower.',
        },
        {
          title: 'Windows and screens',
          text: 'If you have kids, dogs or a screened porch, the screens and lower panes need it most. See what is included in [window cleaning](/window-cleaning).',
        },
      ],
    },
    why: {
      eyebrow: 'Bluffton conditions',
      heading: 'What gets on a Bluffton house',
      subheading: 'River humidity on one side, building sites on the other.',
      image: WINDOW_CLEANING.familyKitchenDoor,
      imageAlt: 'Technician wiping smudges off a glass kitchen door while a dog watches',
      items: [
        {
          title: 'Building dust',
          text: 'If the next phase of your neighborhood is still going up, expect a film on windows and siding. Waiting until the work beside you is done makes a cleaning last.',
        },
        {
          title: 'Pines and retention ponds',
          text: 'Many newer lots back up to pines or a pond. That means pollen in spring, straw in the gutters by fall, and damp shade on the back wall.',
        },
        {
          title: 'Oaks along the May River',
          text: 'Old Town’s live oaks drop leaves, moss and tannin on roofs and walks all year. [Gutter cleaning](/gutter-cleaning) should be on the list twice a year.',
        },
      ],
    },
    faq: {
      title: 'Bluffton Exterior Cleaning Questions',
      items: [
        {
          question: 'Our community has exterior rules. Can you work within them?',
          answer: 'Yes. Text us the relevant rule or notice before we quote. Some communities limit work hours or need vendors registered at the gate, so tell us that too.',
        },
        {
          question: 'Is it worth washing a house before putting it on the market?',
          answer: 'Yes, if the siding is green or the driveway is dark, because buyers see both before they reach the door. Windows make the biggest difference in the listing photos.',
        },
        {
          question: 'How far ahead should I book?',
          answer: 'Farther ahead than you would in Charleston. We are based there, so Bluffton jobs are planned in advance. Ask about dates when you request a quote.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Bluffton, SC',
      heading: 'Old Town, Buckwalter and Okatie',
      subtext: 'We take jobs in the [Town of Bluffton](https://www.townofbluffton.sc.gov/) and the communities around it. Headed over the bridge? See [Hilton Head Island](/service-areas/beaufort-county-sc/hilton-head-island).',
    },
  },
};
