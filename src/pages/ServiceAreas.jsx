import React from 'react';
import SEOHead, {
  localBusinessSchema,
  serviceSchema,
  breadcrumbSchema,
} from '@/components/seo/SEOHead';
import CardHub from '@/components/seo-template/CardHub';
import CTASection from '@/components/shared/CTASection';
import { childrenOf } from '@/data/seo-pages';
import { areas } from '@/data/serviceAreas';
import { BUSINESS } from '@/data/business';

/**
 * `/service-areas` — the Top Level Service Area page.
 *
 * Card hub ONLY (Karan's rule) — no hero, benefits, why, FAQ or map sections.
 * The hub heading carries the page's single H1, so `headingLevel={1}`.
 *
 * Cards are derived from the registry: every page whose parentPath is
 * '/service-areas'. Counties appear here automatically as they are built.
 *
 * Copy covers all services, not only window cleaning.
 */
export default function ServiceAreas() {
  const hub = {
    variant: 'location',
    eyebrow: 'Our Locations',
    heading: 'Where We Work in the Lowcountry',
    subtext:
      'We are based in downtown Charleston and wash houses, driveways, roofs, windows and gutters from the beach towns to Summerville. Farther out, in Beaufort and Colleton counties, we work by planned visit. Pick your county to see what homes there deal with.',
    items: childrenOf('/service-areas').map((child) => ({
      name: child.name,
      href: child.path,
      image: child.cardImage,
      description: child.cardDescription,
    })),
  };

  return (
    <>
      <SEOHead
        title="Service Areas: Charleston, Summerville & Beaufort | Soakd"
        description="Pressure washing, soft washing, windows, roofs and gutters across Charleston, Berkeley, Dorchester, Beaufort and Colleton counties. Find your town."
        canonical="/service-areas"
        geoRegion="US-SC"
        geoPlacename="South Carolina"
        jsonLd={[
          {
            ...localBusinessSchema,
            areaServed: areas.map((a) => ({ '@type': 'City', name: `${a.name}, ${BUSINESS.state}` })),
          },
          serviceSchema(
            'Exterior cleaning',
            'Pressure washing, soft washing, roof washing, window cleaning and gutter cleaning for homes and businesses.',
            'South Carolina Lowcountry'
          ),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Service Areas', url: '/service-areas' },
          ]),
        ]}
      />

      <CardHub hub={hub} headingLevel={1} />
      <CTASection />
    </>
  );
}
