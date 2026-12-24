import { WINDOW_CLEANING } from '../../media.js';

/**
 * Isle of Palms, SC — city page (Broad Stroke), nested under Charleston County.
 * November '26 batch: "Window Cleaning - Isle of Palms, SC".
 *
 * Copy is Karan's, verbatim. The external Isle of Palms link sits in the third
 * Benefits bullet; the internal home link sits in the second FAQ answer.
 *
 * Area photo: "Isle of Palms, South Carolina (Pier)" by Dima Sergiyenko
 * (credited as DiscoverWithDima, per the author's request), Wikimedia Commons,
 * CC BY-SA 4.0 — the hero carries the credit line the licence requires.
 */
export default {
  type: 'city',
  path: '/service-areas/charleston-county-sc/isle-of-palms',
  parentPath: '/service-areas/charleston-county-sc',
  name: 'Isle of Palms, SC',
  geoPlacename: 'Isle of Palms',
  // Image path mirrors the page URL.
  cardImage: '/images/service-areas/charleston-county-sc/isle-of-palms.jpg',

  metaTitle: 'Thorough Window Cleaning in Isle of Palms, SC | Soakd Pressure Washing',
  metaDescription:
    'Soakd offers thorough window cleaning in Isle of Palms, SC for clearer glass and detailed coastal property care. Schedule service. Call Now!',

  copy: {
    hero: {
      headline: 'Thorough Window Cleaning in Isle of Palms, SC',
      subtext:
        'Soakd provides thorough window cleaning in Isle of Palms, SC for homeowners maintaining coastal residences, vacation properties, and family homes. Salt-related residue, fingerprints, and windblown debris can affect glass between cleaning visits. Detailed attention to interior and exterior panes, screens, tracks, and sills helps restore clearer views while making regular property upkeep easier to manage.',
      image: '/images/service-areas/charleston-county-sc/isle-of-palms.jpg',
      imageAlt: 'Isle of Palms, SC fishing pier over the Atlantic surf',
      imageCredit: 'DiscoverWithDima / Wikimedia Commons, CC BY-SA 4.0',
      formTitle: 'Get a Free Quote in Isle of Palms',
    },

    benefits: {
      heading: 'Why Choose Soakd for Thorough Window Cleaning in Isle of Palms, SC?',
      subheading: 'Convenient. Attentive. Property-Focused.',
      image: WINDOW_CLEANING.poleElevatedHome,
      imageAlt: 'Water-fed pole cleaning upper windows on an Isle of Palms SC home',
      items: [
        {
          title: 'Convenient Cleaning Around Property Needs',
          text: 'Preparing a coastal home for visitors or handling routine maintenance can leave little time for detailed window care. Soakd offers professional service that brings glass, screens, tracks, and sills into one cleaning process, helping property owners reduce the effort involved in maintaining numerous window areas independently.',
        },
        {
          title: 'Window Care for Different Residential Settings',
          text: 'Beachfront houses, vacation residences, and multi-story homes can present different window layouts and cleaning challenges. Soakd provides residential window care suited to the property being serviced, helping address accessible interior glass and exterior panes that may require more specialized attention due to their position or exposure.',
        },
        {
          title: 'Detailed Attention to Coastal Window Buildup',
          text: 'Homes throughout <a href="https://www.iop.net/" target="_blank" style="text-decoration: underline; display: inline">Isle of Palms, SC</a> can experience windblown sand, salt-related residue, and humidity that leave windows looking spotted or cloudy. Soakd addresses visible buildup on interior and exterior glass while also cleaning screens, tracks, and sills, helping maintain a more complete and consistent appearance around the property.',
        },
      ],
    },

    why: {
      heading: 'Why Thorough Window Cleaning in Isle of Palms, SC Matters',
      subheading: 'Coastal Living. Cleaner Windows.',
      image: WINDOW_CLEANING.oceanfrontSlidingDoor,
      imageAlt: 'Cleaning an oceanfront sliding glass door at an Isle of Palms SC vacation home',
      items: [
        {
          title: 'Guest Preparation Calls for Detailed Upkeep',
          text: 'Vacation homes and frequently visited coastal properties may need attention before family gatherings, guest arrivals, or seasonal occupancy. Clean windows complement refreshed living spaces by removing visible fingerprints and exterior residue, helping a property feel more inviting without leaving glass and surrounding components out of the preparation process.',
        },
        {
          title: 'Clean Glass Supports Property Readiness',
          text: 'When a coastal residence is being prepared for an upcoming stay, windows can influence how bright and maintained the interior feels. Thorough window cleaning in Isle of Palms, SC helps address spots, smudges, and accumulated debris so homeowners can complete a more comprehensive property refresh before visitors arrive.',
        },
        {
          title: 'Ocean Exposure Influences Maintenance Needs',
          text: 'Coastal winds, humidity, airborne salt, and changing weather can contribute to residue on exterior glass. Homes closer to exposed beachfront areas may experience different conditions from more sheltered properties. Cleaning windows according to visible buildup helps maintain clearer views without assuming that every coastal residence needs an identical maintenance schedule.',
        },
      ],
    },

    faq: {
      items: [
        {
          question: 'When should vacation homeowners schedule window cleaning in Isle of Palms, SC?',
          answer:
            'Window cleaning is useful before guest arrivals, seasonal occupancy, or whenever coastal residue begins affecting glass clarity. The ideal timing depends on exposure, property use, and visible buildup. Soakd provides residential window care that helps Isle of Palms homeowners prepare their properties without relying on a fixed cleaning interval.',
        },
        {
          question: 'How should I prepare my Isle of Palms, SC vacation home for professional window cleaning?',
          answer:
            'Homeowners can move fragile decorations and personal belongings away from interior window areas and make accessible spaces available for cleaning. Specific preparation depends on the property layout and service scope. <a href="https://soakdcharleston.com/" style="text-decoration: underline; display: inline">Soakd</a> provides detailed window care for glass, screens, tracks, and sills, helping property owners incorporate the service into guest-readiness preparations.',
        },
        {
          question: 'Can I schedule window cleaning before guests arrive at my Isle of Palms, SC property?',
          answer:
            'Yes, requesting service before an upcoming stay can help address fingerprints, spots, and outdoor buildup that may be noticeable to visitors. Appointment availability should be confirmed before making arrangements. Soakd offers residential window cleaning that can support vacation-property preparation when scheduling and access requirements are discussed in advance.',
        },
      ],
    },

    map: {
      variant: 'location',
      query: 'Isle of Palms, SC',
      heading: 'Isle of Palms, SC Residential Window Washing Coverage',
      subtext:
        'Soakd provides residential window washing within its Charleston-area service region, supporting homeowners who maintain coastal residences and vacation properties. Window washing in Isle of Palms, SC helps remove visible salt-related residue, windblown debris, fingerprints, and pollen from glass and surrounding components. Detailed attention to screens, tracks, and sills supports clearer views and more manageable property upkeep.',
    },
  },
};
