/* The site's own scripts (sliders, menu, animations), in the order they depend on each other.
   They run before React starts, so markup they change must sit in dangerouslySetInnerHTML or carry suppressHydrationWarning. */
const FILES = [
  'jquery.min.js', 'bootstrap.min.js', 'jquery.slicknav.js?v=2', 'swiper-bundle.min.js', 'jquery.waypoints.min.js', 'counter.min.js',
  'jquery.magnific-popup.min.js', 'lenis.min.js', 'parallaxie.js', 'gsap.min.js', 'SplitText.min.js', 'ScrollTrigger.min.js',
  'wow.min.js', 'function.js?v=20261231q', 'lam-menu.js?v=2',
];
const PRICES = ['lam-prices-data.js?v=20', 'lam-prices.js?v=20', 'lam-home.js?v=2'];
const LAST = ['lam-enquiry.js?v=9', 'lam-modal.js?v=18', 'lam-festival.js?v=7', 'lam-protect.js?v=1'];

export default function SiteScripts({ prices = false, search = false }: { prices?: boolean; search?: boolean }) {
  return [...FILES, ...(prices ? PRICES : []), ...(search ? ['lam-search.js?v=3'] : []), ...LAST].map((f) => <script key={f} src={`/js/${f}`} />);
}
