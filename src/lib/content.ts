import { readFileSync } from 'node:fs';
import { linkTitle } from './link-title';
import { join } from 'node:path';
import * as cheerio from 'cheerio';
import editorial from '@/data/product-editorial';
import guide from '@/data/product-guide';
import crossLinks from '@/data/cross-links';
import { inr, priceRows } from './prices';
import imageSizes from '@/data/image-sizes.json';

const money = (n: number) => `<data data-inr="${n}" value="${n}">${inr(n)}</data>`;
const inch = (s: string) => s.replace(/\s*inch.*$/i, '');
const mm = (s: string) => s.match(/([\d.]+)\s*mm/i)?.[1] ?? '';

/** More copy for a machine page: key points beside the photos, and two sections in the description. */
function addGuide($: cheerio.CheerioAPI, slug: string) {
  const text = guide[slug];
  if (!text) return;
  const name = $('.product-single-title h1').text().trim();
  const spec = (label: string) => $('#second tr').filter((_, row) => $(row).find('td').first().text().trim() === label).find('td').last().text().trim();
  // Short, one line each: this column must end where the photo thumbnails end.
  const points = [
    ['Material', slug.includes('registered') ? 'Printed film and metalized window film' : slug.includes('eco') ? 'Film, metallized film and foil' : 'Film, foil and paper'],
    ['Automation', slug.includes('registered') ? 'Siemens PLC and servo control' : spec('Automation').startsWith('Manual') ? 'Manual, semi-automatic or automatic' : spec('Automation')],
    ['Width', 'Built to your roll width and plant layout'],
    // the points below fill the space that is left; those that do not fit stay hidden on desktop
    ['Lamination type', spec('Lamination Type') || spec('Lamination Technology')],
    ['Output', slug.includes('registered') ? 'Window packaging laminate in roll form' : 'Laminated rolls for flexible packaging'],
    ['Power load', slug.includes('combi') ? 'As per machine size and dryer system' : 'As per machine size and attachments'],
    ['Country of origin', 'Made in India'],
  ].filter(([, value]) => value);
  if (!editorial[slug]) $('.product-single-description').prepend('<p><strong>Manufacturer:</strong> Mohindra Mechanical Works, New Delhi, India</p>')
    .append('<p>The mixed adhesive is coated on the first web. The second web joins it at the laminating rollers, so the material does not pass through a dryer.</p><p>The machine is built around your roll width, and the finished rolls cure before slitting.</p>');
  $('.product-single-description').append(`<div class="lam-intro-fit"><ul class="lam-intro-points">${points.map(([label, value]) => `<li><strong>${label}:</strong> ${value}</li>`).join('')}</ul></div>`);
  const registered = slug.includes('registered'), combi = slug.includes('combi');
  const section = `<h2>Why Choose the <em>${name}</em></h2><p>${text[0]}</p><p>${text[1]}</p>
    <h2>How to Select the <em>Right Configuration</em></h2>
    <h3>Material and Pack Structure</h3><p>${registered ? 'Tell us which film is printed and which film carries the window. Mention the thickness of both, the repeat length and the size of the window.' : combi ? 'List the structures you run with solventless adhesive and those that need solvent based adhesive. Mention the thickness of each film, foil or paper.' : 'List the layers of your pack from outside to inside, for example printed film and sealing film. Mention the thickness or GSM of each layer.'}</p>
    <h3>Roll Width and Daily Output</h3><p>Give the widest roll you want to run, the core size and the roll diameter. Then tell us how many meters or kilograms you need in one shift. The width can be built according to your roll width and plant layout.</p>
    <h3>Space and Power</h3><p>${combi ? 'Share the floor size, the available power and the ventilation. The power load depends on the machine size, the dryer system and the attachments.' : 'Share the floor size and the available power. The power load depends on the machine size and the attachments. No solvent drying tunnel has to be planned.'}</p>`;
  const body = $('.lam-desc').first().addClass('lam-cb');
  const faq = body.children('.lam-editorial');
  if (faq.length) faq.before(section); else body.append(section);
}

/** Two-colour headings on the machine pages: "… Lamination Machine", or else the second half of the words, is in the accent colour. */
function twoColour($: cheerio.CheerioAPI) {
  $('.product-single-title').addClass('lam-cb-h1');
  $('.product-single-title h1, .lam-desc h2, .product-additional-content-title h2, .section-title h2, .privacy-policy-entry-header h3').each((_, el) => {
    const h = $(el);
    if (h.children().length) return;
    const words = h.text().trim().split(/\s+/);
    if (words.length < 2) return;
    const dash = words.indexOf('–');
    const machine = words.lastIndexOf('Lamination');
    const at = dash > 0 && !h.is('h1') && h.parent().is('.privacy-policy-entry-header') ? dash + 1 : machine > 0 && words[machine + 1] === 'Machine' ? machine : Math.ceil(words.length / 2);
    const esc = (w: string[]) => w.join(' ').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    h.html(`${esc(words.slice(0, at))} <em>${esc(words.slice(at))}</em>`);
  });
}

/** Machine cards: "View Details" and "Enquire Now" side by side. */
function cardButtons($: cheerio.CheerioAPI) {
  $('.lam-card-actions').each((_, el) => {
    const view = $(el).find('.lam-view');
    const name = $(el).closest('.lam-card').find('.product-item-title').text().trim();
    view.text('View Details').attr('aria-label', `View Details: ${name}`).prependTo(el);
  });
}

/** Heading levels follow the content: section h2, category h3, its machines h4. The footer adds h5 and h6. A price is not a heading. */
function headingLevels($: cheerio.CheerioAPI) {
  const set = (selector: string, tag: string) => $(selector).each((_, el) => { (el as { tagName: string }).tagName = tag; });
  set('h2.product-item-title', 'h3');
  set('.lam-cat-block h3.product-item-title', 'h4');
  $('.lam-cat-block').each((_, el) => { // a block without its own h3: its main machine is the h3
    if (!$(el).find('h3').length) $(el).find('h4.product-item-title').first().each((__, h) => { (h as { tagName: string }).tagName = 'h3'; });
  });
  set('.testimonial-item-author-content h2', 'h3');
  set('.privacy-policy-entry-header h3', 'h2');
  set('h2.lam-price', 'div');
  set('.lam-sizes h3', 'h2');
}

const smaller = imageSizes as Record<string, { width: number; widths: number[] }>;
const srcSet = (url: string) => {
  const [path, version] = url.split('?'), s = smaller[path];
  if (!s) return '';
  const base = '/img/w' + path.slice(4).replace(/\.\w+$/, '');
  return [...s.widths.map((w) => `${base}-${w}.webp${version ? '?' + version : ''} ${w}w`), `${url} ${s.width}w`].join(', ');
};
/* How wide each kind of photo is shown */
const PHOTO: [string, string][] = [
  ['.category-item-image', '(max-width: 575px) 88vw, (max-width: 991px) 48vw, 340px'],
  ['.offer-item-image', '(max-width: 991px) 94vw, 690px'],
  ['.lam-range-machine', '(max-width: 575px) 88vw, (max-width: 1199px) 44vw, 320px'],
  ['.product-item-image, .lam-pt-photo', '(max-width: 767px) 90vw, (max-width: 1199px) 48vw, 460px'],
  ['.product-single-image-item', '(max-width: 991px) 90vw, 690px'],
  ['.product-single-image-slider', '160px'],
  ['[class*="thumb"]', '110px'],
  ['main, :root, *', '(max-width: 767px) 90vw, 800px'],
];

/** Loads fast on phones: photos in the size that is shown, videos only when they come on the screen (js/function.js starts them). */
function addCrossLinks($: cheerio.CheerioAPI, slug: string) {
  const text = crossLinks[slug], body = $('.lam-desc').first();
  if (!text || !body.length) return;
  const section = `<h2>Compare with <em>Other Lamination Machines</em></h2><p class="lam-cross-links">${text.replace(/\[([^\]]+)\]\(([a-z0-9-]+)\)/g, '<a href="/$2/">$1</a>')} Not sure which one fits? See <a href="/products/">all lamination machines</a> or <a href="/contact/">send us your material and roll width</a>.</p>`;
  const end = body.children('.lam-editorial, .lam-cb-end').first();
  if (end.length) end.before(section); else body.append(section);
  // the maker's name opens the company page
  const maker = $('.product-single-description p').filter((_, el) => /^\s*Manufacturer:/.test($(el).text())).first();
  if (!maker.find('a').length) maker.html((maker.html() ?? '').replace('Mohindra Mechanical Works', '<a href="/about/">Mohindra Mechanical Works</a>'));
}
function linkTitles($: cheerio.CheerioAPI) {
  $('a[href]:not([title])').each((_, el) => { const a = $(el); a.attr('title', linkTitle(a.attr('href')!, `${a.text()} ${a.attr('aria-label') ?? ''}`)); });
}
/** Every image gets an alt text and the same text as its title. */
const ICON_ALT: [string, string][] = [
  ['/img/flags/in.png', 'India flag'],
  ['/img/icon-home-primary.svg', 'Address icon'],
  ['/img/icon-clock-primary.svg', 'Working hours icon'],
  ['/img/icon-testimonials-quotes.svg', 'Customer review quote icon'],
  ['/img/video-circle-mmw.svg', 'Play Mohindra Mechanical Works video'],
  ['/img/404-error-image.png', '404 page not found'],
  ['hero-banner-poster', 'Mohindra Mechanical Works Solventless Lamination Machine'],
];
function imageText($: cheerio.CheerioAPI) {
  $('img').each((_, el) => {
    const img = $(el), src = img.attr('src') ?? '';
    const alt = img.attr('alt')?.trim() || ICON_ALT.find(([s]) => src.includes(s))?.[1] || 'Mohindra Mechanical Works';
    img.attr('alt', alt);
    if (!img.attr('title')) img.attr('title', alt);
  });
}
function lightMedia($: cheerio.CheerioAPI) {
  $('video[autoplay]').each((_, el) => {
    const v = $(el), hero = v.is('.lam-banner-video'), poster = v.attr('poster') ?? '';
    v.removeAttr('autoplay').attr('data-autoplay', '').attr('preload', 'none').removeAttr('poster');
    if (hero) v.wrap('<div class="lam-banner-media"></div>').before(`<img class="lam-banner-poster" src="${poster}" srcset="${srcSet(poster)}" sizes="100vw" alt="" width="1920" height="1080" fetchpriority="high">`);
    else v.attr('data-poster', poster);
  });
  $('img[src]:not([srcset])').each((_, el) => {
    const img = $(el), set = srcSet(img.attr('src')!);
    if (set) img.attr('srcset', set).attr('sizes', PHOTO.find(([s]) => img.closest(s).length)?.[1] ?? '100vw');
  });
  $('.offer-item-image img').attr('loading', 'lazy');
}

/** Page content, with INR prices already written into the HTML (js/lam-prices.js then makes the size buttons work). */
export function getContent(slug: string): string {
  const html = readFileSync(join(process.cwd(), 'src/content/pages', `${slug}.html`), 'utf8');
  const $ = cheerio.load(html, null, false);
  const copy = editorial[slug];
  if (copy) {
    const registered = slug.includes('registered');
    const combi = slug.includes('combi');
    const eco = slug.includes('eco');
    const paper = slug.includes('paper');
    const description = $('.product-single-description');
    const intro = $('.lam-desc p').first().html();
    const speed = $('#second tr').filter((_, row) => $(row).find('td').first().text().trim() === 'Speed').find('td').last().text().trim();
    description.html(`
      <p><strong>Manufacturer:</strong> Mohindra Mechanical Works, New Delhi, India</p>
      <p>We manufacture the <strong>${copy.name}</strong> ${registered ? 'for matching the clear window in metallised film with the printed design on each pack.' : combi ? 'with two separate coating heads for solventless and solvent based lamination.' : paper ? 'for laminating printed paper with film or foil for sachet production.' : 'for bonding flexible packaging materials with solvent-free adhesive.'}</p>
      <p>${slug.startsWith('high-speed-combi') ? 'The solventless section runs at up to <strong>450 MPM</strong>. For solvent based work, the coated film passes through the hot air chamber before lamination.' : intro}</p>
      <p>${registered ? 'The <strong>Siemens servo drive</strong> and encoder help keep the window in position as the roll runs.' : eco ? 'The ECO model uses <strong>three induction motors</strong> and two air brakes.' : combi ? 'The operator selects one coating head for each job. The film bypasses the other head.' : speed.includes('meters') ? 'Production speed is <strong>'+speed+'</strong> depending on the material.' : copy.benefits[0]+'.'}</p>`);
    const body = $('.lam-desc').first().addClass('lam-cb');
    if (combi && !body.find('.lam-cb-work').length) {
      const reference = cheerio.load(readFileSync(join(process.cwd(), 'src/content/pages/automatic-combi-lamination-machine-manufacturer.html'), 'utf8'));
      body.append((reference('.lam-cb-work').prev('h2').toString()+reference('.lam-cb-work').toString())
        .replaceAll('Automatic Combi Lamination Machine', copy.name).replaceAll('Automatic Combi Machine', 'Combi Machine'));
    } else if (!combi) {
      body.append(`<h2>Working Process of <em>${copy.name}</em></h2>
        <div class="lam-cb-work"><section class="lam-cb-mode"><h3>${registered ? 'Window Registration' : 'Solventless Adhesive Coating'}</h3>
        <p>${registered ? 'The printed reel and the metallised window film unwind separately. The encoder feeds back the web movement to the controller. The servo adjusts the feed so the clear portion of the film falls over the intended area of the print.' : 'The mixer supplies adhesive to the coating rollers. The rollers spread a thin layer over the web. The second reel feeds into the laminating rollers where both materials come together under pressure.'}</p>
        <p>${paper ? 'The converter checks the paper for wrinkles and the bond across each sachet lane before slitting the reel.' : registered ? 'For a pack with a clear panel, check the position of the window against the printed border over several repeats.' : 'The finished roll is rewound and left to cure for the time specified by the adhesive supplier before conversion.'}</p></section>
        <figure class="lam-cb-diagram"><h3>Material Flow</h3><ol class="lam-flow"><li>Unwinding</li><li>Adhesive Coating</li><li>${registered ? 'Window-to-Print Alignment' : 'Second Web Feed'}</li><li>Lamination</li><li>Rewinding</li></ol></figure></div>`);
    }
    const list = (items: string[]) => items.map((item) => `<li>${item}</li>`).join('');
    const faqs = copy.faqs.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('');
    $('.lam-desc').first().append(`
      <section class="lam-editorial" aria-labelledby="editorial-${slug}">
        <h2 id="editorial-${slug}">Materials and <em>Applications</em></h2>
        <div class="lam-editorial-grid">
          <p>${registered ? 'The printed web carries the artwork. The metallised film carries the clear window. Both rolls must have matching repeat lengths for the window to line up with the design.' : copy.materials}</p>
          <ul class="lam-desc-points">${list(copy.applications)}</ul>
          <h2>Benefits of <em>${copy.name}</em></h2><ul class="lam-desc-points">${list(copy.benefits)}</ul>
        </div>
        <div class="lam-editorial-faq"><h2>Frequently Asked Questions</h2>${faqs}</div>
      </section>`);
  }
  addGuide($, slug);
  addCrossLinks($, slug);
  twoColour($);
  headingLevels($);
  cardButtons($);
  lightMedia($);
  imageText($);
  linkTitles($);
  if (!html.includes('data-lam-sizes')) return $.html();
  const box = $('[data-lam-sizes]').first();
  const rows = priceRows(box.attr('data-lam-sizes') ?? '');
  if (!rows.length) return $.html();
  $('.product-single-price [data-lam-price]').html(money(rows[0].amount));
  $('.product-single-price .lam-price-size').text(`Size: ${rows[0].size}`).after('<div id="lam-currency"></div>');
  box.find('.lam-size-options').html(rows.map((r, i) => `<button type="button"${i ? '' : ' class="active"'}><span>${inch(r.size)} inch</span><small>${mm(r.size)} mm</small><b>${money(r.amount)}</b></button>`).join(''));
  box.find('.lam-size-table').removeAttr('hidden').find('tbody').html(rows.map((r, i) => `<tr${i ? '' : ' class="active"'}><td>${r.size}</td><td>${money(r.amount)}</td></tr>`).join(''));
  $('[data-lam-spec-sizes]').text(`${rows.map((r) => inch(r.size)).join(' / ')} inch (${rows.map((r) => mm(r.size)).join(' / ')} mm)`);
  return $.html();
}
