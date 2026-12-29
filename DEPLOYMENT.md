# Upload to GoDaddy cPanel

Nothing has been uploaded yet. Everything below is done by hand on the live hosting.

## Before
1. cPanel > File Manager > `public_html`: select all > Compress > download the zip. This is the backup.
2. The domain must point to this hosting, and cPanel > SSL/TLS Status must show a valid certificate for the name **with and without www**. Without it the website shows a security warning, because `.htaccess` sends everybody to https.
3. cPanel > Select PHP Version: PHP 8.0 or newer with `curl`, `dom` and `mbstring` switched on.
4. In the blog panel add the website `solventlesslaminationmachines.com`.

## Upload
1. Open the `out` folder, select everything **inside** it, make a zip, upload it to `public_html` and Extract there. `index.html` must be directly in `public_html`.
2. File Manager > Settings > Show Hidden Files: check that `.htaccess` is there. If the server already had one, keep any cPanel PHP lines (`AddHandler ... php`) by adding them at the end of the new file.
3. Permissions: folders 755, files 644. Delete the uploaded zip.

## Enquiry e-mail
The form (`enquiry.php`) sends every enquiry to the addresses in `public/mail-config.php`. To change them, edit `MMW_MAIL_TO` in `public/mail-config.php` (`enquiry.php` does not work without that file: upload both).
The sender (`MMW_MAIL_FROM`) is `noreply@solventlesslaminationmachines.com`. This domain has no SPF and no DKIM record (checked 2026-12-29), so Gmail may refuse the mail or put it in spam. Add both in GoDaddy > DNS (type TXT): SPF name `@`, value `v=spf1 ip4:118.139.182.29 include:secureserver.net ~all`; DKIM from cPanel > Email Deliverability.
1. If mohindraroto.com is in the same cPanel: cPanel > Email Routing > mohindraroto.com > **Remote Mail Exchanger**. Its mailbox is at Google; with "Local" the server keeps the mails and they never reach Gmail.
2. In each of the three mailboxes: Gmail > Settings > Filters > From `noreply@solventlesslaminationmachines.com` > **Never send it to Spam**.
3. Send a test enquiry. In Gmail open the mail > three dots > Show original: SPF and DMARC must say PASS.
4. If a mail does not arrive: cPanel > Track Delivery shows what the receiving server answered.

**Sending through Gmail (most reliable):** script.google.com > New project > paste `scripts/google-mail-relay.gs` > run `testMail` once and allow it > Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone. Paste the `/exec` address into `MMW_GOOGLE_RELAY_URL` in `public/mail-config.php`, then upload that file. The recipients are then the `TO` line in the script; keep `MMW_MAIL_TO` the same, it is the backup. A free Gmail account can send to about 100 recipients a day; after that the server's own mail is used.

Every enquiry is also written to `sendmail-log.txt` in the website folder (cPanel > File Manager). The file is made by the first enquiry. The visitor gets the Thank You page as soon as this line is saved; the mail goes out right after it. `PHP mail: 3/3` means the server accepted the e-mail for all three mailboxes; it does not prove they reached the inbox. Do not delete this file when you upload a new version. Visitors cannot open it (`.htaccess`).

## Test
| Open | Expected |
|---|---|
| `http://solventlesslaminationmachines.com/about.html` | goes to `https://www.solventlesslaminationmachines.com/about/` |
| `/about`, `/products.html` | go to `/about/`, `/products/` |
| `/`, `/products/`, one machine page, refresh each | page opens |
| `/abcd` | "Page Not Found" page |
| `/blog/` and one article | blogs from the panel |
| `/sitemap.xml`, `/sitemap-blogs.xml`, `/robots.txt` | open without error |
| Solventless machine page, choose United States | price in USD |
| Enquiry form | e-mail arrives in all three mailboxes, not in spam |
| `/sendmail-log.txt` after a test enquiry | "Forbidden" for visitors; the enquiry is in the file in File Manager |
| Phone | menu, gallery and forms work |

When https works, take away the `#` before `Strict-Transport-Security` in `.htaccess`.

## Google and Bing
1. search.google.com/search-console > Add property > Domain > add the TXT record in GoDaddy DNS > Verify.
2. Sitemaps > enter `sitemap.xml` > Submit. The blog sitemap is included in it.
3. URL Inspection > the home page and main machine pages > Request indexing.
4. bing.com/webmasters > Import from Google Search Console.
5. Test one machine page at search.google.com/test/rich-results and pagespeed.web.dev.

Indexing and ranking are decided by Google and cannot be guaranteed.
