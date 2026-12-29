export default function Header() {
  return (
    <header suppressHydrationWarning className="main-header active-sticky-header">
      <div className="header-sticky" suppressHydrationWarning>
        <nav className="navbar navbar-expand-lg">
          <div className="header-action-box">
            <div className="header-contact-info-list mobile-hide">
              <div className="header-contact-info">
                <div className="icon-box">
                  <img src="/img/icon-phone-primary.svg" alt="Phone icon" title="Call Mohindra Mechanical Works" />
                </div>
                <div className="header-contact-info-content">
                  <p>
                    Need Help ?
                  </p>
                  <span>
                    <a href="tel:+919988440777" title="Call Mohindra Mechanical Works">
                      +91 99884 40777
                    </a>
                  </span>
                </div>
              </div>
            </div>
            <a className="navbar-brand lam-brand" href="/" title="Mohindra Mechanical Works - Home">
              {/* phones: white header, so the logo with dark letters */}
              <picture className="lam-logo-pic">
                <source media="(max-width: 767px)" srcSet="/img/logo-dark-web-240.webp" />
                <img src="/img/w/logo-white-web-240.webp" alt="Mohindra Mechanical Works" title="Mohindra Mechanical Works" className="lam-logo" />
              </picture>
              <span className="lam-brand-text" aria-hidden="true">
                <b>
                  Mohindra Mechanical Works
                </b>
                <small>
                  Solventless Lamination Machine
                </small>
              </span>
            </a>
            <div className="header-action-details lam-header-mail">
              <div className="header-contact-info-list mobile-hide">
                <div className="header-contact-info">
                  <div className="icon-box">
                    <img src="/img/icon-mail-primary.svg" alt="Email icon" title="Email Mohindra Mechanical Works" />
                  </div>
                  <div className="header-contact-info-content">
                    <p>
                      Email Us
                    </p>
                    <span>
                      <a href="mailto:info@mohindraroto.com" title="Email Mohindra Mechanical Works">
                        info@mohindraroto.com
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="main-menu">
            <div className="collapse navbar-collapse">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  <li className="nav-item">
                    <a className="nav-link" href="/" title="Mohindra Mechanical Works - Home">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/about/" title="About Mohindra Mechanical Works">
                      About Us
                    </a>
                  </li>
                  <li className="nav-item submenu">
                    <a className="nav-link" href="/products/" title="All Lamination Machines">
                      Our Machines
                    </a>
                    <ul className="lam-nav-list">
                      <li className="nav-item">
                        <a className="nav-link" href="/solventless-lamination-machine/" title="Solventless Lamination Machine">
                          Solventless Lamination Machine
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="/combi-lamination-machine-manufacturer/" title="Combi Lamination Machine">
                          Combi Lamination Machine
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="/registered-lamination-machine-manufacturer/" title="Registered Lamination Machine">
                          Registered Lamination Machine
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="/eco-solventless-lamination-machine/" title="ECO-Solventless Lamination Machine">
                          ECO-Solventless Lamination Machine
                        </a>
                      </li>
                      <li className="nav-item lam-nav-all">
                        <a className="nav-link" href="/products/" title="All Lamination Machines">
                          View all machines →
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/blog/" title="Mohindra Mechanical Works Blog">
                      Blog
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/contact/" title="Contact Mohindra Mechanical Works">
                      Contact Us
                    </a>
                  </li>
                  <li className="nav-item lam-menu-search-item">
                    <form className="lam-menu-search" action="/products/" method="get" role="search">
                      <input type="search" name="q" placeholder="Search machine..." aria-label="Search machine" />
                      <button type="submit" aria-label="Search">
                        <i className="fa-solid fa-magnifying-glass"></i>
                      </button>
                    </form>
                  </li>
                </ul>
              </div>
            </div>
            <div className="navbar-toggle" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />
          </div>
        </nav>
        {/* js/jquery.slicknav.js fills this box; React must leave it alone */}
        <div className="responsive-menu" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />
      </div>
    </header>
  );
}
