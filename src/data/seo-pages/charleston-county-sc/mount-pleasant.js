import { JOB_PHOTOS } from '../../media.js';

/**
 * Mount Pleasant, SC — city page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/mount-pleasant',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Mount Pleasant, SC',
  geoPlacename: 'Mount Pleasant',
  cardImage: '/images/service-areas/charleston-county-sc/mount-pleasant.jpg',
  cardDescription: 'From Old Village cottages to newer homes in Park West and Carolina Park.',

  metaTitle: 'Pressure Washing & Window Cleaning Mount Pleasant SC | Soakd',
  metaDescription:
    'Driveways, siding, windows and gutters cleaned from the Old Village to Park West. Locally owned and insured. Free quotes at 843-826-6708.',

  copy: {
    hero: {
      headline: 'Pressure Washing, Soft Washing and Window Cleaning in Mount Pleasant, SC',
      subtext:
        'Mount Pleasant runs from hundred-year-old cottages in the Old Village to brand-new streets in Carolina Park, and pine pollen lands on all of it. We wash driveways, siding, roofs and windows on both ends of town, with a price you know before we start.',
      image: '/images/service-areas/charleston-county-sc/mount-pleasant.jpg',
      imageAlt: 'Arthur Ravenel Jr. Bridge at dusk from Mount Pleasant, SC',
      formTitle: 'Get a Free Quote in Mount Pleasant',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'One crew for the whole outside of the house',
      subheading: 'Book one service or have it all done in the same visit.',
      image: JOB_PHOTOS.mountPleasantWhiteHomeStairs,
      imageAlt: 'Soakd technician carrying a hose up the front stairs of a white Mount Pleasant home',
      items: [
        {
          title: 'Driveways and sidewalks',
          text: '[Pressure washing](/pressure-washing) takes algae, tire marks and ground-in dirt off concrete. Shaded driveways under pines tend to go dark first.',
        },
        {
          title: 'Siding and trim',
          text: '[Soft washing](/soft-washing) cleans fiber cement, vinyl and painted wood at low pressure, so water is not driven behind the boards.',
        },
        {
          title: 'Windows on two and three stories',
          text: 'We clean high exterior glass from the ground with a water-fed pole where we can, then handle inside panes, screens, tracks and sills by hand. More on [window cleaning](/window-cleaning).',
        },
        {
          title: 'Gutters',
          text: 'Pine straw mats together in a gutter and holds water like a sponge. [Gutter cleaning](/gutter-cleaning) includes flushing the downspouts and photos of the finished work.',
        },
      ],
    },
    why: {
      eyebrow: 'Mount Pleasant homes',
      heading: 'What the job looks like east of the Cooper',
      subheading: 'And what two neighbors had to say.',
      image: JOB_PHOTOS.mountPleasantStuccoEntry,
      imageAlt: 'Soakd technician on a ladder beside the front door of a stucco Mount Pleasant home',
      items: [
        {
          title: 'Old Village',
          text: 'Older cottages near the harbor have painted wood, brick piers and deep porches. These get the gentlest treatment, and salt haze on harbor-side glass is common.',
        },
        {
          title: 'Park West, Dunes West and Carolina Park',
          text: 'Newer two-story homes on wooded lots deal with pine pollen, shaded north walls and streaked roofs. Many are in neighborhoods with an HOA that notices.',
        },
        {
          title: 'Mason, Mount Pleasant',
          text: '“Soaked did an incredible job on my home here in Mount Pleasant. Crew showed up on time and were I have to say very efficient!” Mason Lukowski, Google review',
        },
        {
          title: 'Alan, Mount Pleasant',
          text: '“Jack and Aj did a great job cleaning our exterior windows here in mount pleasant. I will definitely use them again, our windows have never looked better!” Alan Richey, Google review',
        },
      ],
    },
    faq: {
      title: 'Mount Pleasant Exterior Cleaning Questions',
      items: [
        {
          question: 'I got an HOA letter about my driveway or siding. Can you help?',
          answer: 'Yes. Call or text us with what the letter lists and the date it gives you. Green siding and dark concrete are the usual complaints, and both can normally be handled in one visit.',
        },
        {
          question: 'When should I wash the house, before or after pollen season?',
          answer: 'After, if you are only doing it once a year. Pine pollen coats everything in late winter and spring, so washing once it has stopped falling means you are not cleaning twice. If the yellow film bothers you sooner, windows and the front porch are worth doing on their own.',
        },
        {
          question: 'Will pressure washing damage my siding?',
          answer: 'High pressure can, which is why we do not use it there. Siding gets soft washing, where a biodegradable cleaning solution does the work at low pressure. High pressure is for concrete and other hard surfaces.',
        },
        {
          question: 'Do you work in I’On, Snee Farm and Belle Hall?',
          answer: 'Yes, we work throughout Mount Pleasant, and just over the bridges on [Sullivan’s Island](/service-areas/charleston-county-sc/sullivans-island), [Isle of Palms](/service-areas/charleston-county-sc/isle-of-palms) and [Daniel Island](/service-areas/berkeley-county-sc/daniel-island).',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Mount Pleasant, SC',
      heading: 'Exterior cleaning throughout Mount Pleasant',
      subtext: 'From Shem Creek up Highway 17 to Carolina Park, we cover the whole [Town of Mount Pleasant](https://www.tompsc.com/). Most jobs are booked within 48 hours.',
    },
  },
};
