import { WINDOW_CLEANING } from '../../media.js';

/**
 * Beaufort, SC — city page (Broad Stroke), nested under Beaufort County.
 * December '26 batch: "Window Cleaning - Beaufort, SC".
 *
 * Copy is Karan's, verbatim. The external City of Beaufort link sits in the
 * second Benefits bullet; the internal home link sits in the first FAQ answer.
 *
 * Area photo: "Woods Bridge from Ladys Island" by Cantbeatpie, Wikimedia
 * Commons, public domain. No credit line is required.
 */
export default {
  type: 'city',
  path: '/service-areas/beaufort-county-sc/beaufort',
  parentPath: '/service-areas/beaufort-county-sc',
  name: 'Beaufort, SC',
  geoPlacename: 'Beaufort',
  // Image path mirrors the page URL.
  cardImage: '/images/service-areas/beaufort-county-sc/beaufort.jpg',

  metaTitle: 'Specialized Window Cleaning in Beaufort, SC | Soakd Pressure Washing',
  metaDescription:
    'Soakd offers specialized window cleaning in Beaufort, SC for historic and modern homes, with detailed glass and window care. Call Now!',

  copy: {
    hero: {
      headline: 'Specialized Window Cleaning in Beaufort, SC',
      subtext:
        'Soakd provides specialized window cleaning in Beaufort, SC for homeowners maintaining historic residences, waterfront properties, and contemporary family homes. From traditional divided-light windows to expansive modern panes, detailed cleaning helps restore clarity and remove accumulated grime. Attention to interior and exterior glass, screens, tracks, and sills supports a brighter, well-maintained living environment.',
      image: '/images/service-areas/beaufort-county-sc/beaufort.jpg',
      imageAlt: 'Woods Memorial Bridge spanning the Beaufort River in Beaufort, SC',
      formTitle: 'Get a Free Quote in Beaufort',
    },

    benefits: {
      heading: 'Why Choose Soakd for Specialized Window Cleaning in Beaufort, SC?',
      subheading: 'Thoughtful Care. Detailed Results.',
      image: WINDOW_CLEANING.dividedLightHistoric,
      imageAlt: 'Squeegeeing divided-light panes on a historic Beaufort SC home',
      items: [
        {
          title: 'Attention to Individual Window Details',
          text: 'Traditional windows with multiple small panes can collect dirt around corners, edges, and adjoining surfaces that ordinary household cleaning may overlook. Soakd provides detailed window care that addresses glass and surrounding components, helping homeowners achieve a more complete clean without individually managing every intricate window area.',
        },
        {
          title: 'Window Care for Historic and Contemporary Homes',
          text: 'Residential properties throughout <a href="https://www.cityofbeaufort.org/" target="_blank" style="text-decoration: underline; display: inline">Beaufort, SC</a> feature varied architectural styles, ranging from historic houses to newer residences with expansive glass. Soakd approaches window cleaning according to property layout, accessibility, and window configuration, providing a practical solution for homeowners with different architectural features and maintenance requirements.',
        },
        {
          title: 'An Organized Approach to Complete Window Maintenance',
          text: 'Cleaning glass without addressing accumulated debris on screens, tracks, and sills can leave surrounding areas looking unfinished. Soakd incorporates these components into its residential window cleaning service, helping homeowners achieve a more cohesive result while reducing the effort involved in coordinating separate window maintenance tasks.',
        },
      ],
    },

    why: {
      heading: 'Why Specialized Window Cleaning in Beaufort, SC Matters',
      subheading: 'Preserving Clarity and Character',
      image: WINDOW_CLEANING.ladderHistoricRiverHome,
      imageAlt: 'Cleaning upper windows of a riverfront historic home in Beaufort SC',
      items: [
        {
          title: 'Waterfront Exposure Creates Additional Maintenance Needs',
          text: 'Properties near the Beaufort River and surrounding tidal waterways can encounter humid conditions, airborne salt, and windblown debris that settle on exterior glass. Periodic window cleaning helps remove these surface deposits, allowing homeowners to enjoy clearer waterfront views while maintaining the appearance of exposed windows.',
        },
        {
          title: 'Traditional Window Designs Require Careful Upkeep',
          text: 'Older residences may feature divided-light windows, decorative frames, and detailed architectural elements that make cleaning more involved than maintaining large, uninterrupted panes. Specialized window cleaning in Beaufort, SC helps address accumulated dirt around these features while supporting the overall presentation of properties with distinctive architectural character.',
        },
        {
          title: "Clean Windows Complement Beaufort's Architectural Appeal",
          text: "From traditional Southern porches to contemporary waterfront living spaces, windows contribute significantly to a property's visual character. Removing cloudy residue, fingerprints, and visible dirt helps maintain an attractive appearance that complements landscaping, exterior finishes, and the architectural details associated with Beaufort's established residential neighborhoods.",
        },
      ],
    },

    faq: {
      items: [
        {
          question: 'Can professional window cleaning accommodate historic homes with divided-light windows in Beaufort, SC?',
          answer:
            'Yes. Historic homes with divided-light windows often require additional attention around individual panes, edges, and frames. Existing glass conditions and accessibility should be considered before cleaning. <a href="https://soakdcharleston.com/" style="text-decoration: underline; display: inline">Soakd</a> provides detailed residential window care, allowing homeowners to discuss their property\'s architectural features and specific cleaning requirements before arranging service.',
        },
        {
          question: 'Can window cleaning remove stubborn water spots from waterfront homes in Beaufort, SC?',
          answer:
            "Professional cleaning can remove many surface-level water spots and environmental deposits. However, deeply embedded mineral stains or permanent glass etching may require specialized restoration beyond routine cleaning. Soakd can address ordinary window buildup, while homeowners should communicate persistent spotting or discoloration when discussing their property's cleaning requirements.",
        },
        {
          question: 'What factors affect the cost of residential window cleaning in Beaufort, SC?',
          answer:
            'Window cleaning costs can depend on the number of windows, pane configuration, accessibility, buildup, and whether interior and exterior surfaces require attention. Historic properties with numerous individual panes may have different requirements from newer homes. Soakd can discuss these property-specific details when homeowners request a personalized service estimate.',
        },
      ],
    },

    map: {
      variant: 'location',
      query: 'Beaufort, SC',
      heading: 'Beaufort, SC Residential Window Washing Coverage',
      subtext:
        "Soakd provides residential window washing for homeowners seeking detailed glass maintenance across Beaufort's historic neighborhoods, waterfront settings, and contemporary residential areas. Window washing in Beaufort, SC helps address environmental residue, household fingerprints, and accumulated debris on interior and exterior panes. Attention to screens, tracks, and sills complements routine property maintenance while supporting clearer views and attractive window areas.",
    },
  },
};
