/**
 * Named catalog of the site's image assets (hosted on the Base44 CDN).
 *
 * SEO page copy picks Benefits/Why imagery from here. Karan's rule: within a
 * single monthly batch, no image may be reused for a Benefits or Why slot on
 * two different pages — naming them makes that easy to audit.
 *
 * Safe to import from Node build scripts — these are plain URL strings, not
 * bundler asset imports.
 */

const CDN = 'https://media.base44.com/images/public/69bdabf65e992908c9993001';

export const IMAGES = {
  logo: `${CDN}/e35df7792_Soakdlogo1.jpg/v1/crop/x_80,y_70,w_1000,h_800/fill/w_500,h_400/soakd-logo.jpg`,

  // Service imagery
  windowCleaningHero: `${CDN}/5c61a750a_waterfedpolepic.jpg`,
  windowCleaningCrew: `${CDN}/29793a4e1_Jackwashingwindow.png`,
  windowBeforeAfter: `${CDN}/3332bdd29_Beforeandafter.jpg`,
  pressureWashingHero: `${CDN}/b6652a928_AJwashingporch2.png`,
  pressureWashingCrew: `${CDN}/5345576dc_baylorsoakd.jpg`,
  porchWashing: `${CDN}/b6652a928_AJwashingporch2.png`,
  softWashingHero: `${CDN}/b6652a928_AJwashingporch2.png`,
  roofWashing: `${CDN}/2fc103a53_roofwash.png`,
  gutterCleaningHero: `${CDN}/5650f7cc5_doublecleaning.png`,
  doubleCleaning: `${CDN}/5650f7cc5_doublecleaning.png`,

  // Brand / team
  truck: `${CDN}/3227f4cb6_Soakdtruck2.png`,
  teamWalking: `${CDN}/0aa3f1106_Soakdteamwalking.jpg`,
  team: `${CDN}/cd46ad0fb_Soakdteam.jpg`,
  waterFedPole: `${CDN}/5c61a750a_waterfedpolepic.jpg`,
  soap: `${CDN}/91ca4afcd_soappic.jpg`,
};

/**
 * Soakd's own job photos, WebP, served from public/images/jobs/. Everything is
 * a 4:3 crop except the *Portrait entry (4:5, for the soft washing page).
 *
 * Keys that start with a place name were taken there (checked against the
 * photo's GPS, or the building is recognisable). The rest have no confirmed
 * location: keep their alt text free of place names. Location data has been
 * stripped from the published files, and house numbers blurred or cropped out.
 */
const JOB_BASE = '/images/jobs';

export const JOB_PHOTOS = {
  // Place confirmed
  charlestonHymansStorefrontWindows: `${JOB_BASE}/charleston-hymans-storefront-windows.webp`,
  dorchesterCountyKitchenWindows: `${JOB_BASE}/dorchester-county-kitchen-windows.webp`,
  dorchesterCountyTallWindow: `${JOB_BASE}/dorchester-county-tall-window.webp`,
  isleOfPalmsBeachHouse: `${JOB_BASE}/isle-of-palms-beach-house.webp`,
  jamesIslandNavyHome: `${JOB_BASE}/james-island-navy-home.webp`,
  johnsIslandBrickHome: `${JOB_BASE}/johns-island-brick-home.webp`,
  johnsIslandCrewTruck: `${JOB_BASE}/johns-island-crew-truck.webp`,
  mountPleasantRaisedHome: `${JOB_BASE}/mount-pleasant-raised-home.webp`,
  mountPleasantStuccoEntry: `${JOB_BASE}/mount-pleasant-stucco-entry.webp`,
  mountPleasantWhiteHomeStairs: `${JOB_BASE}/mount-pleasant-white-home-stairs.webp`,
  seabrookIslandRaisedHome: `${JOB_BASE}/seabrook-island-raised-home.webp`,
  sullivansIslandModernHome: `${JOB_BASE}/sullivans-island-modern-home.webp`,

  // Place not confirmed
  bluePorchHomeWash: `${JOB_BASE}/blue-porch-home-wash.webp`,
  brushOnWetGlass: `${JOB_BASE}/brush-on-wet-glass.webp`,
  crewLadderDeck: `${JOB_BASE}/crew-ladder-deck.webp`,
  crewThumbsUpHouseWash: `${JOB_BASE}/crew-thumbs-up-house-wash.webp`,
  crewWashingBoardAndBatten: `${JOB_BASE}/crew-washing-board-and-batten.webp`,
  crewWindowGraniteBuilding: `${JOB_BASE}/crew-window-granite-building.webp`,
  liveOakWoodHomeWash: `${JOB_BASE}/live-oak-wood-home-wash.webp`,
  patioBeforeAfter: `${JOB_BASE}/patio-before-after.webp`,
  softWashShingleHome: `${JOB_BASE}/soft-wash-shingle-home.webp`,
  softWashShinglesClose: `${JOB_BASE}/soft-wash-shingles-close.webp`,
  softWashShinglesPortrait: `${JOB_BASE}/soft-wash-shingles-portrait.webp`,
  squeegeeSoapyWindow: `${JOB_BASE}/squeegee-soapy-window.webp`,
  stuccoMultipaneWindows: `${JOB_BASE}/stucco-multipane-windows.webp`,
  surfaceCleanerCommercialWalk: `${JOB_BASE}/surface-cleaner-commercial-walk.webp`,
  waterFedPoleUpperWindows: `${JOB_BASE}/water-fed-pole-upper-windows.webp`,
};

/**
 * Window-cleaning action photography, 1200x900 (4:3) WebP, served from public/.
 * Sized for the Benefits/Why split sections, which render a 4:3 crop.
 *
 * Keyed by what each photo actually SHOWS, not by where it is used — the
 * Benefits/Why rule is that images must be unique across a batch AND relevant
 * to the page's subject, so picking well means matching the photo to the copy.
 * Residential vs commercial is called out because the county page copy is
 * written for homeowners.
 */
export const WINDOW_CLEANING = {
  // Residential
  interiorSqueegee: '/images/window-cleaning/window-cleaning-01.webp', // interior, large picture window
  waterFedPoleExterior: '/images/window-cleaning/window-cleaning-02.webp', // pole reaching upper storey
  ladderSecondStorey: '/images/window-cleaning/window-cleaning-03.webp', // ladder work, upper window
  slidingDoor: '/images/window-cleaning/window-cleaning-05.webp', // exterior sliding glass door
  kitchenInterior: '/images/window-cleaning/window-cleaning-07.webp', // interior kitchen window
  twoTechsExterior: '/images/window-cleaning/window-cleaning-09.webp', // two technicians, exterior
  sunroom: '/images/window-cleaning/window-cleaning-10.webp', // sunroom / conservatory glass
  squeegeeCloseUp: '/images/window-cleaning/window-cleaning-11.webp', // close-up, squeegee on wet glass
  clothWipeSunset: '/images/window-cleaning/window-cleaning-12.webp', // interior, cloth wipe at sunset
  poleStoneFrontHome: '/images/window-cleaning/window-cleaning-13.webp', // pole, stone-front house exterior
  conservatorySqueegee: '/images/window-cleaning/window-cleaning-15.webp', // conservatory / glass room
  ladderHomeExterior: '/images/window-cleaning/window-cleaning-16.webp', // ladder, upper window, house
  livingRoomInterior: '/images/window-cleaning/window-cleaning-18.webp', // interior, living room window
  patioSlidingDoor: '/images/window-cleaning/window-cleaning-19.webp', // exterior patio glass door

  // Coastal residential (November '26 batch — beach, marsh and island homes)
  elevatedBeachHouseSqueegee: '/images/window-cleaning/window-cleaning-21.webp', // exterior squeegee, raised beach house, ocean
  screenScrub: '/images/window-cleaning/window-cleaning-22.webp', // scrubbing a window screen, waterfront porch
  sillTrackDetail: '/images/window-cleaning/window-cleaning-23.webp', // wiping sill, brushing track, marsh view
  interiorMarshView: '/images/window-cleaning/window-cleaning-24.webp', // interior squeegee, window onto marsh
  poleElevatedHome: '/images/window-cleaning/window-cleaning-25.webp', // water-fed pole, upper windows on a raised home
  oceanfrontSlidingDoor: '/images/window-cleaning/window-cleaning-26.webp', // sliding glass door onto oceanfront deck

  // Beaufort County residential (December '26 batch — historic, island and family homes)
  dividedLightHistoric: '/images/window-cleaning/window-cleaning-27.webp', // squeegee on six-over-six panes, shuttered historic house
  ladderHistoricRiverHome: '/images/window-cleaning/window-cleaning-28.webp', // ladder, upper windows, porch home on a tidal river
  oceanViewPictureWindow: '/images/window-cleaning/window-cleaning-29.webp', // interior squeegee, floor-to-ceiling glass onto dunes
  saltFilmBeachHouse: '/images/window-cleaning/window-cleaning-30.webp', // wiping salt film, beach house on pilings, sea oats
  screenRinseBackyard: '/images/window-cleaning/window-cleaning-31.webp', // hosing removed screens on a lawn under pines
  familyKitchenDoor: '/images/window-cleaning/window-cleaning-32.webp', // wiping smudges off kitchen back door, dog watching

  // Commercial / urban
  storefront: '/images/window-cleaning/window-cleaning-04.webp', // street-level storefront
  officeInterior: '/images/window-cleaning/window-cleaning-06.webp', // office interior glazing
  highRiseExterior: '/images/window-cleaning/window-cleaning-08.webp', // balcony, high-rise
  balconyCityView: '/images/window-cleaning/window-cleaning-14.webp', // balcony glass, city skyline
  ropeAccessHighRise: '/images/window-cleaning/window-cleaning-17.webp', // rope access, high-rise
  storefrontScrubber: '/images/window-cleaning/window-cleaning-20.webp', // street-level storefront
};

export const VIDEOS = {
  heroAd: 'https://media.base44.com/videos/public/69bdabf65e992908c9993001/0d47be3ae_soakdadinstavid.mp4',
};
