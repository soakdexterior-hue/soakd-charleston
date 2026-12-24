/**
 * Google Analytics 4. Off until GA4_MEASUREMENT_ID is set in src/data/business.js.
 *
 * Page views on route changes come from GA4's enhanced measurement ("page
 * changes based on browser history events", on by default), so they are not sent
 * by hand here — doing both would count every page twice.
 *
 * Events, both to be marked as key events in GA4:
 *   generate_lead — a quote form was accepted by the server
 *   click_to_call — a phone link was tapped, anywhere on the site
 *
 * Never pass names, phone numbers, emails or addresses: Google prohibits
 * sending personal information to GA4.
 */
import { GA4_MEASUREMENT_ID } from '@/data/business';

function gtag() {
  // gtag.js only understands the raw `arguments` object, not an array.
  window.dataLayer.push(arguments);
}

const send = (event, params) => {
  if (GA4_MEASUREMENT_ID) gtag('event', event, params);
};

export const trackLead = (formLocation, service) =>
  send('generate_lead', { form_location: formLocation, service: service || 'not_specified' });

export default function initAnalytics() {
  if (!GA4_MEASUREMENT_ID) return;

  window.dataLayer = window.dataLayer || [];
  gtag('js', new Date());
  gtag('config', GA4_MEASUREMENT_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  document.addEventListener('click', (e) => {
    if (e.target.closest?.('a[href^="tel:"]')) {
      send('click_to_call', { page_path: window.location.pathname });
    }
  });
}
