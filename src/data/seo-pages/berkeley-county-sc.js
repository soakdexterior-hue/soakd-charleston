import { JOB_PHOTOS } from '../media.js';

/**
 * Berkeley County, SC — county page.
 *
 * Covers every exterior service, not only windows. Keep the copy specific to
 * this place: if a paragraph would still be true with another town's name in it,
 * rewrite it. No invented jobs, prices, statistics or reviews.
 */
export default {
  type: 'county',
  path: '/service-areas/berkeley-county-sc',
  parentPath: '/service-areas',
  name: 'Berkeley County, SC',
  geoPlacename: 'Berkeley County',
  cardImage: '/images/service-areas/berkeley-county-sc.jpg',
  cardDescription: 'Goose Creek, Hanahan, Moncks Corner, Cane Bay and Daniel Island.',

  metaTitle: 'Berkeley County SC Pressure Washing & Gutters | Soakd',
  metaDescription:
    'Pressure washing, house washing, windows and gutters in Goose Creek, Hanahan, Moncks Corner and Daniel Island. Free quotes at 843-826-6708.',

  copy: {
    hero: {
      headline: 'Pressure Washing and House Washing in Berkeley County, SC',
      subtext:
        'Berkeley County is where much of the Lowcountry’s growth is happening, with new streets in Cane Bay and Nexton and long-settled neighborhoods in Goose Creek and Hanahan. There is less salt here than on the coast, but plenty of pine pollen, algae and construction dust.',
      image: '/images/service-areas/berkeley-county-sc.jpg',
      imageAlt: 'The county courthouse in Berkeley County, SC',
      formTitle: 'Get a Free Quote in Berkeley County',
    },
    benefits: {
      eyebrow: 'What we clean',
      heading: 'Driveways, siding, windows and gutters',
      subheading: 'The jobs Berkeley County homes call for most.',
      image: JOB_PHOTOS.surfaceCleanerCommercialWalk,
      imageAlt: 'Soakd technician cleaning a commercial sidewalk with a surface cleaner',
      items: [
        {
          title: 'Concrete driveways and patios',
          text: 'Two-car driveways gather algae along the edges and tire marks down the middle. [Pressure washing](/pressure-washing) evens it back out.',
        },
        {
          title: 'Vinyl and fiber cement siding',
          text: '[Soft washing](/soft-washing) is the safe way to take off green mildew. High pressure can crack vinyl or drive water behind it.',
        },
        {
          title: 'Pine-straw gutters',
          text: 'Straw slips through many gutter guards, then packs down underneath. [Gutter cleaning](/gutter-cleaning) in late spring and again in late fall covers both heavy drops.',
        },
      ],
    },
    why: {
      eyebrow: 'Around the county',
      heading: 'New streets, older streets and the lake',
      subheading: 'What we would look at first in each.',
      image: JOB_PHOTOS.crewWashingBoardAndBatten,
      imageAlt: 'Soakd technician washing a white board-and-batten building',
      items: [
        {
          title: 'Goose Creek and Hanahan',
          text: 'Established neighborhoods with grown trees tend to have shaded, streaked roofs. Low-pressure [roof washing](/roof-washing) handles those black streaks.',
        },
        {
          title: 'Cane Bay, Nexton and Carnes Crossroads',
          text: 'Newer homes near active building collect dust and splatter. Windows and driveways usually need the attention first.',
        },
        {
          title: 'Moncks Corner and Lake Moultrie',
          text: 'Waterfront homes on the lake get no salt, but docks, screens and shaded siding still grow algae in the damp air.',
        },
      ],
    },
    faq: {
      title: 'Berkeley County Exterior Cleaning Questions',
      items: [
        {
          question: 'Do you serve Goose Creek?',
          answer: 'Yes, along with Hanahan, Moncks Corner, Cane Bay, Nexton and [Daniel Island](/service-areas/berkeley-county-sc/daniel-island).',
        },
        {
          question: 'Do inland homes need cleaning as often as beach homes?',
          answer: 'Windows, no. Without salt, twice a year is plenty for most homes. Siding and roofs depend on shade, not distance from the ocean, so a wooded lot in Goose Creek can turn green as fast as one near the coast.',
        },
        {
          question: 'Can you wash my house and driveway the same day?',
          answer: 'Yes, and it makes sense to. The siding is done first so that anything rinsed onto the driveway gets cleaned up with it.',
        },
      ],
    },
    map: {
      variant: 'location',
      query: 'Berkeley County, SC',
      heading: 'Serving Berkeley County',
      subtext: 'We work across [Berkeley County](https://berkeleycountysc.gov/) from the Cooper River to the lake. Send your address and we will get you a quote.',
    },
  },
};
