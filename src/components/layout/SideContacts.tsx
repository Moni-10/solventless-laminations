/* Contact icons at the right edge of every page. The mail icon opens the enquiry popup (js/lam-modal.js).
   The blog has its own copy in public/blog-footer.php. */
export default function SideContacts() {
  return (
    <div className="lam-side-contacts">
      <a href="tel:+919988440777" className="lam-side-call" aria-label="Call +91 99884 40777" title="Call Mohindra Mechanical Works"><i className="fa-solid fa-phone"></i><span>+91 99884 40777</span></a>
      <a href="/contact/" className="lam-side-mail" aria-label="Send an enquiry by email" title="Send an enquiry to Mohindra Mechanical Works"><i className="fa-solid fa-envelope"></i><span>info@mohindraroto.com</span></a>
      <a suppressHydrationWarning href="https://wa.me/919988440777?text=Hello%20Mohindra%20Mechanical%20Works%2C%0AI%20want%20to%20enquire%20about%20your%20Solventless%20Lamination%20Machine.%0APlease%20share%20the%20price%2C%20available%20sizes%20and%20details." className="lam-side-wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp Mohindra Mechanical Works"><i className="fa-brands fa-whatsapp"></i><span>WhatsApp Chat</span></a>
      <a href="viber://chat?number=%2B919988440777" className="lam-side-viber" aria-label="Chat on Viber" title="Viber Mohindra Mechanical Works"><i className="fa-brands fa-viber"></i><span>Viber Chat</span></a>
      <a href="https://line.me/ti/p/X_uQYNJLXf" className="lam-side-line" target="_blank" rel="noopener" aria-label="Chat on LINE" title="LINE Mohindra Mechanical Works"><i className="fa-brands fa-line"></i><span>LINE Chat</span></a>
      <a href="https://www.instagram.com/mohindramechanical/" className="lam-side-insta" target="_blank" rel="noopener" aria-label="Instagram" title="Mohindra Mechanical Works on Instagram"><i className="fa-brands fa-instagram"></i><span>@mohindramechanical</span></a>
      <a href="https://www.youtube.com/@mohindramechanicalworks" className="lam-side-yt" target="_blank" rel="noopener" aria-label="YouTube" title="Mohindra Mechanical Works on YouTube"><i className="fa-brands fa-youtube"></i><span>@mohindramechanicalworks</span></a>
    </div>
  );
}
