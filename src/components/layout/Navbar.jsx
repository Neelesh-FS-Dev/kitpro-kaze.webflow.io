import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../../config/site';

export default function Navbar() {
  return (
    <div className="navbar-wrap">
      <nav className="kp-topnav" aria-label="Main">
        <Link to="/" className="kp-topnav-logo">
          Kaarkhanaa
        </Link>
        <div className="kp-topnav-links">
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>
      <div className="wrapper-icon-menu">
        <div className="block-open">
          <div className="line-menu v1" />
          <div className="gap-menu-icon" />
          <div className="line-menu v2" />
        </div>
        <div className="block-close">
          <div className="line-menu v1" />
          <div className="gap-menu-icon" />
          <div className="line-menu v2" />
        </div>
      </div>
      <div className="wrapper-menu">
        <div className="wrapper-content-menu">
          <div className="block-logo-menu">
            <div className="logo-menu">
              <div className="text-xs">Kaarkhanaa</div>
            </div>
          </div>
          <div className="block-content-menu">
            <div className="content-menu left">
              <div className="wraper-image-menu">
                <div className="image-content-menu">
                  <img
                    src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=904&q=80"
                    loading="lazy"
                    alt="Calm, neutral primary bedroom with natural light."
                  />
                </div>
              </div>
              <div className="block-social navbar">
                <a href={SOCIAL_LINKS.instagram} className="menu-footer light w-inline-block">
                  <div className="text-xxs">Instagram</div>
                </a>
                <a href={SOCIAL_LINKS.facebook} className="menu-footer light w-inline-block">
                  <div className="text-xxs">Facebook</div>
                </a>
                <a href={SOCIAL_LINKS.linkedin} className="menu-footer light w-inline-block">
                  <div className="text-xxs">Linkedin</div>
                </a>
              </div>
            </div>
            <div className="content-menu right">
              <div className="block-list-menu">
                <div className="change-text-color menu">
                  <div className="text-xs">Explore</div>
                </div>
                <div className="wrapper-list-menu">
                  <Link to="/about" className="link-menu-wrapper w-inline-block">
                    <div className="block-menu-wrapper">
                      <div className="menu-number">
                        <div className="change-text-color">
                          <div className="text-ms">1</div>
                        </div>
                      </div>
                      <div className="text-ml">About</div>
                    </div>
                    <div className="menu-number italic">
                      <div className="change-text-color">
                        <div className="text-xs">Studio</div>
                      </div>
                    </div>
                  </Link>
                  <Link to="/projects" className="link-menu-wrapper w-inline-block">
                    <div className="block-menu-wrapper">
                      <div className="menu-number">
                        <div className="change-text-color">
                          <div className="text-ms">2</div>
                        </div>
                      </div>
                      <div className="text-ml">PROJECTS</div>
                    </div>
                    <div className="menu-number italic">
                      <div className="change-text-color">
                        <div className="text-xs">Selected Work</div>
                      </div>
                    </div>
                  </Link>
                  <Link to="/services" className="link-menu-wrapper w-inline-block">
                    <div className="block-menu-wrapper">
                      <div className="menu-number">
                        <div className="change-text-color">
                          <div className="text-ms">3</div>
                        </div>
                      </div>
                      <div className="text-ml">SERVICES</div>
                    </div>
                    <div className="menu-number italic">
                      <div className="change-text-color">
                        <div className="text-xs">What we do</div>
                      </div>
                    </div>
                  </Link>
                  <Link to="/contact" className="link-menu-wrapper w-inline-block">
                    <div className="block-menu-wrapper">
                      <div className="menu-number">
                        <div className="change-text-color">
                          <div className="text-ms">4</div>
                        </div>
                      </div>
                      <div className="text-ml">CONTACT</div>
                    </div>
                    <div className="menu-number italic">
                      <div className="change-text-color">
                        <div className="text-xs">Gurgaon, India</div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
              <div className="block-menu-mail">
                <a href="mailto:studio@kaarkhanaa.com" className="block-mail w-inline-block">
                  <div className="text-ms">studio@kaarkhanaa.com</div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="wrapper-bg-menu">
          <div className="blog-bg-menu v1" />
          <div className="blog-bg-menu v2" />
        </div>
      </div>
    </div>
  );
}
