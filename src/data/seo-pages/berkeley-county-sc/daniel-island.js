import { IMAGES, JOB_PHOTOS } from '../../media.js';

/**
 * Daniel Island, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/berkeley-county-sc/daniel-island',
  parentPath: '/service-areas/berkeley-county-sc',
  name: 'Daniel Island, SC',
  geoPlacename: 'Daniel Island',
  cardImage: '/images/service-areas/berkeley-county-sc/daniel-island.jpg',
  cardDescription: 'Front porches, painted siding and neighborhoods with standards to keep.',

  metaTitle: 'Daniel Island House Washing & Window Cleaning | Soakd',
  metaDescription:
    'Keep your Daniel Island home HOA-ready with soft washing, window cleaning and driveway washing. Locally owned and insured. Call 843-826-6708.',

  copy: {
    hero: {
      headline: 'House Washing and Window Cleaning on Daniel Island',
      subtext:
        'Daniel Island was planned around front porches, sidewalks and houses that sit close to the street, so everybody sees everybody’s siding. We keep painted trim, porches, windows and driveways looking the way the neighborhood expects.',
      image: '/images/service-areas/berkeley-county-sc/daniel-island.jpg',
      imageAlt: 'Aerial view of Daniel Island, SC waterfront park and homes',
      formTitle: 'Get a Free Quote in Daniel Island',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Street-facing and spotless',
      subheading: 'The details that show from the sidewalk.',
      image: IMAGES.truck,
      imageAlt: 'Soakd truck parked in front of a white home with double porches',
      items: [
        {
          title: 'Siding, columns and porch ceilings',
          text: '[Soft washing](/soft-washing) takes mildew, pollen and spider webs off painted siding and porches at low pressure, so the paint stays put.',
        },
        {
          title: 'Windows, front and back',
          text: 'Tall double-hung windows are standard here. Our [window cleaning](/window-cleaning) includes the screens, tracks and sills, not just the panes.',
        },
        {
          title: 'Walks, alleys and garage pads',
          text: 'Many homes have a rear garage on an alley. [Pressure washing](/pressure-washing) can cover the front walk and the back pad in the same visit.',
        },
      ],
    },
    why: {
      eyebrow: 'Daniel Island conditions',
      heading: 'Planned neighborhoods, river air',
      subheading: 'Newer homes still get dirty. They just show it differently.',
      image: JOB_PHOTOS.crewLadderDeck,
      imageAlt: 'Two Soakd technicians carrying a ladder across the deck of a white shingle home',
      items: [
        {
          title: 'Association standards',
          text: 'If you have a notice or an upcoming inspection, text us the wording and the deadline. We will quote exactly what it asks for.',
        },
        {
          title: 'Light paint shows everything',
          text: 'White and pale siding is common here, and it shows green on the shaded side well before a brick wall would.',
        },
        {
          title: 'Between two rivers',
          text: 'The Wando and the Cooper keep the air humid. Homes near the water get spotted glass, while homes near the parks and trails get more pollen and leaf litter.',
        },
      ],
    },
    faq: {
      title: 'Daniel Island Exterior Cleaning Questions',
      items: [
        {
          question: 'My Daniel Island home is only a few years old. Why is it green?',
          answer: 'Mildew needs shade, moisture and something to feed on, and pollen and dust are enough. It has little to do with the age of the house. Low-pressure soft washing takes it off without harming newer paint.',
        },
        {
          question: 'Can several neighbors book together?',
          answer: 'Yes. If a few houses on your street want work done the same day, tell us. Alley access and parking are easier to sort out once than three times.',
        },
        {
          question: 'Do you clean condos and townhomes?',
          answer: 'Yes, for the parts that are yours to maintain. Check with your association on siding and roofs, which are often its responsibility.',
        },
        {
          question: 'Is Daniel Island in Charleston or Berkeley County?',
          answer: 'Both, in a sense. It is inside Charleston city limits but sits in Berkeley County, which is why you will find it on our [Berkeley County](/service-areas/berkeley-county-sc) page.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Daniel Island, SC',
      heading: 'Neighborhoods across Daniel Island',
      subtext: 'From Center Park and Smythe Park to Daniel Island Park. Most Charleston-area jobs, Daniel Island included, are booked within 48 hours.',
    },
  },
};
