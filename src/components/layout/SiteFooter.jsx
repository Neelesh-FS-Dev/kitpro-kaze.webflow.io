import { Link, NavLink, useLocation } from 'react-router-dom';
import { SOCIAL_LINKS, STUDIO_URL } from '../../config/site';

const FOOTER_LOGO = {
  src: '/images/6a9782f72ee541fb9b714c12_d3382d31b97c295084b3796b4e70959f_offsitelogo.da723.png',
  alt: 'offsite logo Abstract radial flower logo with symmetrical petal shapes',
};

// Section links go to the home page anchors; from other pages they route home first.
function SectionLink({ id, children }) {
  const { pathname } = useLocation();
  const className = 'menu-footer w-inline-block';
  if (pathname === '/') {
    return (
      <a href={`#${id}`} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={`/#${id}`} className={className}>
      {children}
    </Link>
  );
}

function PageLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => (isActive ? 'menu-footer w-inline-block w--current' : 'menu-footer w-inline-block')}
    >
      <div className="text-menu">
        <div className="text-xxs">{children}</div>
      </div>
    </NavLink>
  );
}

export default function SiteFooter() {
  return (
    <section data-component-id="27d68c6b-9052-0862-a5ba-151127b5b0c0" className="main-section footer-section">
      <div className="w-layout-blockcontainer main-container full-width w-container">
        <div id="contact" className="footer-wrap">
          <div className="wrapper-menu-footer">
            <div className="block-menu-footer">
              <div className="text-xxs">OUR FEATURED</div>
              <div className="list-menu-footer">
                <SectionLink id="about">
                  <div className="text-menu">
                    <div className="text-xxs">About</div>
                  </div>
                </SectionLink>
                <SectionLink id="concept">
                  <div className="text-menu">
                    <div className="text-xxs">Philosophy</div>
                  </div>
                </SectionLink>
                <SectionLink id="service">
                  <div className="text-menu">
                    <div className="text-xxs">Services</div>
                  </div>
                </SectionLink>
                <SectionLink id="concept">
                  <div className="text-menu">
                    <div className="text-xxs">Concept</div>
                  </div>
                </SectionLink>
              </div>
            </div>
            <div className="logo-footer">
              <img src={FOOTER_LOGO.src} loading="lazy" alt={FOOTER_LOGO.alt} />
            </div>
          </div>
          <div className="wrapper-info-footer">
            <div className="block-info-footer">
              <div className="info-footer">
                <div className="text-xs">Kyoto Atelier</div>
                <div className="location-footer">
                  <div className="text-xxs">45 Higashiyama Street, Gion District Kyoto 605-0074, Japan</div>
                </div>
                <div className="text-xxs">+81 3 6455 0832</div>
              </div>
              <div className="wrapper-utility">
                <div className="text-xs">Utility Pages</div>
                <div className="list-menu-footer v2">
                  <PageLink to="/style-guide">Style Guide</PageLink>
                  <PageLink to="/licenses">Licenses</PageLink>
                  <PageLink to="/changelog">Changelog</PageLink>
                  <PageLink to="/instructions">Instructions</PageLink>
                </div>
              </div>
            </div>
            <div className="block-social">
              <a href={SOCIAL_LINKS.instagram} className="menu-footer w-inline-block">
                <div className="text-menu">
                  <div className="text-xxs">Instagram</div>
                </div>
              </a>
              <a href={SOCIAL_LINKS.facebook} className="menu-footer w-inline-block">
                <div className="text-menu">
                  <div className="text-xxs">Facebook</div>
                </div>
              </a>
              <a href={SOCIAL_LINKS.linkedin} className="menu-footer w-inline-block">
                <div className="text-menu">
                  <div className="text-xxs">Linkedin</div>
                </div>
              </a>
            </div>
          </div>
          <div className="wrapper-license-footer">
            <div className="footer-smalltext-wrap">
              <div className="text-xxs">Kaze by</div>
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noreferrer"
                className="smalltext-gray-2 link-hover-break w-inline-block"
              >
                <div className="text-xxs">Kitpro</div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
