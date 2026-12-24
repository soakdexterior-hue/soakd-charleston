import { WINDOW_CLEANING } from '../../media.js';

/**
 * Hilton Head Island, SC — city page (Broad Stroke), nested under Beaufort County.
 * December '26 batch: "Window Cleaning - Hilton Head Island, SC".
 *
 * Copy is Karan's, verbatim. The external Town of Hilton Head Island link sits
 * in the third Why bullet; the internal home link opens the map description.
 *
 * Area photo: "Hilton Head Island Lighthouse June 2026" by Locust member,
 * Wikimedia Commons, CC BY 4.0. The hero carries the credit line the licence requires.
 */
export default {
  type: 'city',
  path: '/service-areas/beaufort-county-sc/hilton-head-island',
  parentPath: '/service-areas/beaufort-county-sc',
  name: 'Hilton Head Island, SC',
  geoPlacename: 'Hilton Head Island',
  // Image path mirrors the page URL.
  cardImage: '/images/service-areas/beaufort-county-sc/hilton-head-island.jpg',

  metaTitle: 'High-Quality Window Cleaning in Hilton Head Island, SC | Soakd Pressure Washing',
  metaDescription:
    'Soakd offers high-quality window cleaning in Hilton Head Island, SC for coastal homes, vacation properties, and clearer ocean views. Call Now!',

  copy: {
    hero: {
      headline: 'High-Quality Window Cleaning in Hilton Head Island, SC',
      subtext:
        'Soakd provides high-quality window cleaning in Hilton Head Island, SC for homeowners seeking unobstructed views and well-maintained coastal residences. Oceanfront properties and vacation homes can accumulate salt deposits, windblown sand, and everyday grime on glass. Detailed cleaning of interior and exterior windows, screens, tracks, and sills helps restore clarity and simplify seasonal property maintenance.',
      image: '/images/service-areas/beaufort-county-sc/hilton-head-island.jpg',
      imageAlt: 'Harbour Town Lighthouse and marina on Hilton Head Island, SC',
      imageCredit: 'Locust member / Wikimedia Commons, CC BY 4.0',
      formTitle: 'Get a Free Quote in Hilton Head Island',
    },

    benefits: {
      heading: 'Why Choose Soakd for High-Quality Window Cleaning in Hilton Head Island, SC?',
      subheading: 'Convenient Care. Exceptional Attention.',
      image: WINDOW_CLEANING.oceanViewPictureWindow,
      imageAlt: 'Squeegeeing an ocean-view picture window in a Hilton Head Island SC vacation home',
      items: [
        {
          title: 'Convenient Service for Seasonal Property Owners',
          text: 'Managing a second home or vacation residence can involve coordinating several maintenance responsibilities before returning to the island. Soakd simplifies window upkeep by addressing multiple window components during professional service, helping property owners reduce their maintenance workload and spend more time enjoying their coastal surroundings.',
        },
        {
          title: 'Window Cleaning for Expansive Residential Glass',
          text: "Oceanfront residences, golf-course homes, and properties with large picture windows can present different cleaning requirements. Soakd provides residential window care suited to varying window configurations and accessibility needs, helping homeowners maintain the glass surfaces that frame their property's distinctive outdoor views and architectural features.",
        },
        {
          title: 'Consistent Attention Across Interior and Exterior Surfaces',
          text: 'Windows facing the ocean may accumulate considerably more residue than sheltered panes elsewhere in the same residence. Soakd addresses these varying conditions through organized window care, helping maintain a consistent appearance across the property while giving attention to screens, tracks, and sills alongside the glass.',
        },
      ],
    },

    why: {
      heading: 'Why High-Quality Window Cleaning in Hilton Head Island, SC Matters',
      subheading: 'Clear Views. Coastal Living.',
      image: WINDOW_CLEANING.saltFilmBeachHouse,
      imageAlt: 'Wiping salt film off beach house windows on Hilton Head Island SC',
      items: [
        {
          title: 'Oceanfront Exposure Can Leave Persistent Surface Deposits',
          text: 'Salt carried by coastal winds can settle on exterior windows, leaving a cloudy film that becomes particularly noticeable in direct sunlight. High-quality window cleaning in Hilton Head Island, SC helps remove surface residue, allowing homeowners to enjoy clearer views of beaches, tidal waterways, and surrounding coastal landscapes.',
        },
        {
          title: 'Natural Light Enhances Island Living Spaces',
          text: "Many coastal residences feature expansive windows that connect indoor living areas with outdoor scenery. Accumulated dirt and smudges can diminish the clarity of these views and reduce the amount of natural light entering rooms. Regular glass cleaning helps maintain brighter interiors that complement the island's outdoor-oriented lifestyle.",
        },
        {
          title: 'Seasonal Occupancy Requires Thoughtful Property Preparation',
          text: 'Vacation residences throughout <a href="https://hiltonheadislandsc.gov/" target="_blank" style="text-decoration: underline; display: inline">Hilton Head Island, SC</a> may remain unoccupied between visits while exterior windows continue collecting environmental debris. Including window cleaning in seasonal property preparation helps address accumulated grime before homeowners return, creating a more welcoming environment and reducing maintenance responsibilities during their stay.',
        },
      ],
    },

    faq: {
      items: [
        {
          question: 'Can I arrange window cleaning for my Hilton Head Island, SC vacation home before returning to the island?',
          answer:
            "Yes. Arranging window cleaning before returning to a seasonal residence can help address accumulated grime and reduce maintenance tasks upon arrival. Property access and appointment availability should be discussed beforehand. Soakd can coordinate residential window care according to the property's cleaning requirements and the homeowner's preferred scheduling arrangements.",
        },
        {
          question: 'How frequently should oceanfront homes receive window cleaning in Hilton Head Island, SC?',
          answer:
            "Oceanfront windows may need more frequent cleaning than sheltered inland properties because of airborne salt, coastal winds, and humidity. Visible film or spotting can indicate that maintenance is needed. Soakd provides residential window cleaning that helps homeowners manage these deposits according to their property's exposure and individual maintenance preferences.",
        },
        {
          question: 'Should I schedule window cleaning after exterior house washing in Hilton Head Island, SC?',
          answer:
            'Scheduling window cleaning after exterior house washing can help remove residual water spots or loosened debris that may remain on glass. This sequence can be useful when coordinating a broader coastal property refresh. Soakd provides detailed window care that homeowners can incorporate into their overall exterior maintenance plans.',
        },
      ],
    },

    map: {
      variant: 'location',
      query: 'Hilton Head Island, SC',
      heading: 'Hilton Head Island, SC Residential Window Washing Coverage',
      subtext:
        '<a href="https://soakdcharleston.com/" style="text-decoration: underline; display: inline">Soakd</a> provides residential window washing for homeowners seeking detailed glass care across coastal residential settings. Window washing in Hilton Head Island, SC helps address salt deposits, windblown sand, fingerprints, and accumulated debris affecting oceanfront homes, seasonal residences, and properties near landscaped communities. Attention to glass and surrounding window components supports clearer views and manageable property upkeep.',
    },
  },
};
