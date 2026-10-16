// Google Analytics 4 for Relay's public pages (G-8GP9TEXJ05; measurement IDs are public).
// It runs on relay.kevinliu.studio only, so previews, local servers and agent runs send
// nothing. A same-origin file because the CSP blocks inline scripts. The Consent Mode
// defaults run before gtag.js loads: no ads storage, and no analytics cookies in the EEA,
// UK and Switzerland.
(function () {
  'use strict';
  if (location.hostname !== 'relay.kevinliu.studio') return;
  const id = 'G-8GP9TEXJ05';
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    region: (
      'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE ' +
      'CH GB'
    ).split(' '),
  });
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('js', new Date());
  gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
})();
