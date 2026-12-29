/* Google Tag Manager code for the <head> of every page. public/blog-header.php has the same code for the blog. */

/** Must run before the tag: cookies stay off for visitors in the EEA, UK and Switzerland, because the site has no consent banner. */
export const CONSENT_DEFAULTS = "window.dataLayer=window.dataLayer||[];(function(){function c(){dataLayer.push(arguments)}var d={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};c('consent','default',Object.assign({},d,{region:'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH'.split(' ')}));c('consent','default',Object.assign({},d,{analytics_storage:'granted'}))})();";

export const GTAG_START = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;
