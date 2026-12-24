import { IMAGES, JOB_PHOTOS } from '../../media.js';

/**
 * Johns Island, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/johns-island',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Johns Island, SC',
  geoPlacename: 'Johns Island',
  cardImage: IMAGES.team,
  cardDescription: 'Long driveways, farm dust, oak debris and brand-new neighborhoods.',

  metaTitle: 'Pressure Washing & Gutter Cleaning Johns Island SC | Soakd',
  metaDescription:
    'Dusty siding, rust stains, long driveways and oak-filled gutters: exterior cleaning for Johns Island homes old and new. Call 843-826-6708.',

  copy: {
    hero: {
      headline: 'Exterior Cleaning on Johns Island, From New Builds to Old Farm Roads',
      subtext:
        'Johns Island is part farmland, part oak forest and part construction site right now. That means road dust on windows, muddy tire tracks on new concrete, and gutters buried in leaves on the older lots. We clean all of it.',
      image: IMAGES.team,
      imageAlt: 'Soakd crew standing under a live oak hung with Spanish moss',
      formTitle: 'Get a Free Quote in Johns Island',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'For acreage and for new neighborhoods',
      subheading: 'Two kinds of property, two kinds of dirty.',
      image: JOB_PHOTOS.johnsIslandCrewTruck,
      imageAlt: 'Soakd crew unloading ladders from the work truck outside a brick home',
      items: [
        {
          title: 'Long driveways and wide pads',
          text: 'A longer drive simply takes more time, so give us a rough length for your quote. [Pressure washing](/pressure-washing) is for the concrete and paver sections. Gravel and dirt stay as they are.',
        },
        {
          title: 'New-construction grime',
          text: 'Homes near active building pick up dust on the siding, stickers and splatter on the glass, and muddy tire tracks on the driveway. A [soft wash](/soft-washing) and a full [window cleaning](/window-cleaning) make a new house look new.',
        },
        {
          title: 'Gutters under the oaks',
          text: 'On wooded lots off River Road and Bohicket Road, oak leaves, moss and small limbs come down all year. [Gutter cleaning](/gutter-cleaning) twice a year is a sensible minimum there.',
        },
      ],
    },
    why: {
      eyebrow: 'Johns Island conditions',
      heading: 'Details that change the job out here',
      subheading: 'Worth mentioning when you call.',
      image: JOB_PHOTOS.patioBeforeAfter,
      imageAlt: 'Before and after: a covered concrete patio green with moss, then clean the same evening',
      items: [
        {
          title: 'Orange stains from well water',
          text: 'If your sprinklers run off a well, iron in the water can leave orange streaks on walls and walks. Rust is a mineral stain, not algae, so normal washing will not lift it. Point it out and we will tell you honestly what can be done.',
        },
        {
          title: 'Unpaved roads',
          text: 'Dust from dirt roads settles on screens and sills first. If your screens are dusty, cleaning only the glass will not last through the next rain.',
        },
        {
          title: 'Fences and extra buildings',
          text: 'If you want a fence line or a detached garage included, tell us when you ask for a quote so it is in the price from the start.',
        },
      ],
    },
    faq: {
      title: 'Johns Island Exterior Cleaning Questions',
      items: [
        {
          question: 'My house is brand new. Does it really need cleaning?',
          answer: 'Often, yes. Builders clean before closing, but the lots around you may be under construction for a while after. Windows, porches and driveways take the worst of it.',
        },
        {
          question: 'Can you wash a wood fence or deck?',
          answer: 'Yes, at low pressure. High pressure tears up the wood grain and leaves it fuzzy. Let us know if you plan to stain it afterward, because the wood needs time to dry first.',
        },
        {
          question: 'Do you go out to Kiawah and Seabrook?',
          answer: 'We have a page for [Seabrook Island](/service-areas/charleston-county-sc/seabrook-island). For Kiawah, call 843-826-6708 and we will talk through access and dates.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Johns Island, SC',
      heading: 'Where we work on Johns Island',
      subtext: 'From Maybank Highway to the end of Bohicket Road. If your turn is easy to miss, tell us what to look for when you call.',
    },
  },
};
