import { Link, NavLink, useLocation } from 'react-router-dom';
import { SOCIAL_LINKS } from '../../config/site';
import MobileFooter from './MobileFooter';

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
    <>
      <MobileFooter />
      <section data-component-id="27d68c6b-9052-0862-a5ba-151127b5b0c0" className="main-section footer-section">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="footer-wrap">
            <div className="wrapper-menu-footer">
              <div className="block-menu-footer">
                <div className="text-xxs">EXPLORE</div>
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
                  <SectionLink id="project">
                    <div className="text-menu">
                      <div className="text-xxs">Projects</div>
                    </div>
                  </SectionLink>
                </div>
              </div>
              <div className="logo-footer">
                <div className="text-xs">Kaarkhanaa</div>
              </div>
            </div>
            <div className="wrapper-info-footer">
              <div className="block-info-footer">
                <div className="info-footer">
                  <div className="text-xs">Studio 04</div>
                  <div className="location-footer">
                    <div className="text-xxs">Golf Course Road, Sector 54, Gurgaon, Haryana 122002, India</div>
                  </div>
                  <div className="text-xxs">+91 98100 45678 · studio@kaarkhanaa.com</div>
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
                <div className="text-xxs">© 2026 Kaarkhanaa by </div>
                <a
                  href="https://kaarkhanaa.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="smalltext-gray-2 link-hover-break w-inline-block"
                >
                  <div className="text-xxs">Aditi Jain</div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
