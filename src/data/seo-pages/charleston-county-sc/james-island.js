import { IMAGES, JOB_PHOTOS } from '../../media.js';

/**
 * James Island, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/james-island',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'James Island, SC',
  geoPlacename: 'James Island',
  cardImage: '/images/service-areas/charleston-county-sc/james-island.jpg',
  cardDescription: 'Shaded lots, green siding and gutters full of oak leaves.',

  metaTitle: 'Soft Washing & Pressure Washing James Island SC | Soakd',
  metaDescription:
    'Mildew on shaded siding, black roof streaks and oak-filled gutters: exterior cleaning for James Island homes. Free quotes at 843-826-6708.',

  copy: {
    hero: {
      headline: 'House Washing for James Island’s Shaded Streets',
      subtext:
        'The big oaks are why people love James Island, and they are also why so many houses here turn green. Shade keeps siding, roofs and driveways damp long after the rain stops. We soft wash the mildew off, clear out the gutters and get the concrete back to its real color.',
      image: '/images/service-areas/charleston-county-sc/james-island.jpg',
      imageAlt: 'Marsh boardwalk and fishing dock on James Island, SC',
      formTitle: 'Get a Free Quote in James Island',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Built around shade and moisture',
      subheading: 'The services James Island homes tend to need most.',
      image: JOB_PHOTOS.jamesIslandNavyHome,
      imageAlt: 'Navy raised home with white trim and a screened porch on James Island',
      items: [
        {
          title: 'Green siding',
          text: '[Soft washing](/soft-washing) treats the mildew itself instead of just knocking off the top layer, so it is slower to come back on a wall that never dries out.',
        },
        {
          title: 'Black streaks on the roof',
          text: 'Those streaks are algae, not dirt. [Roof washing](/roof-washing) removes them at low pressure, without blasting the granules off your shingles.',
        },
        {
          title: 'Gutters under live oaks',
          text: 'Live oaks drop most of their leaves in spring, not fall, and the tassels and pollen follow right behind. A gutter cleaned at Thanksgiving can be packed again by April. See [gutter cleaning](/gutter-cleaning).',
        },
      ],
    },
    why: {
      eyebrow: 'James Island conditions',
      heading: 'Why houses here go green faster',
      subheading: 'It is not neglect. It is trees, shade and marsh air.',
      image: IMAGES.windowBeforeAfter,
      imageAlt: 'Before and after photos of windows cleaned by Soakd',
      items: [
        {
          title: 'Riverland Terrace and other older streets',
          text: 'Low brick ranches and cottages under a full canopy get very little direct sun on the back and north sides. Those walls are worth checking once a year.',
        },
        {
          title: 'Creek and marsh lots',
          text: 'Along the Stono, Wappoo Creek and Clark Sound, salt and humid air settle on glass, screens and railings. [Window cleaning](/window-cleaning) with the screens and tracks included makes the biggest difference there.',
        },
        {
          title: 'Slick walks and steps',
          text: 'Algae on shaded brick or concrete is a slipping hazard before it is an eyesore. [Pressure washing](/pressure-washing) the front walk and back steps is a small job worth doing.',
        },
      ],
    },
    faq: {
      title: 'James Island Exterior Cleaning Questions',
      items: [
        {
          question: 'How often should a shaded James Island house be washed?',
          answer: 'Look at the north side every spring. If it has a green cast, it is time. Heavily shaded homes often need it yearly, while a house in full sun can go longer.',
        },
        {
          question: 'Can you clean around my azaleas and camellias?',
          answer: 'Yes. We use biodegradable solutions that are safe for landscaping. Mention any plants you are especially protective of, and any beds right against the wall, when you ask for a quote.',
        },
        {
          question: 'Should gutters be cleaned before or after the roof is washed?',
          answer: 'Have both done in the same visit if you can. Washing a roof sends debris toward the gutters, and full gutters cannot carry the rinse water away.',
        },
        {
          question: 'Do you also work on Folly Road toward the beach?',
          answer: 'Yes, all the way out. Homes past the bridge have more salt and sand to deal with, so we wrote a separate page for [Folly Beach](/service-areas/charleston-county-sc/folly-beach).',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'James Island, SC',
      heading: 'Where we work on James Island',
      subtext: 'We cover the island from the Wappoo Cut to the Folly River, in both the Town of James Island and the parts inside Charleston city limits.',
    },
  },
};
