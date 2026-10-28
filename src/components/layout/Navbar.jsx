import { SOCIAL_LINKS } from '../../config/site';

export default function Navbar() {
  return (
    <div className="navbar-wrap">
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
              <img
                src="/images/6a9782f72ee541fb9b714c12_d3382d31b97c295084b3796b4e70959f_offsitelogo.da723.png"
                loading="lazy"
                alt="offsite logo Abstract radial flower logo with symmetrical petal shapes"
              />
            </div>
          </div>
          <div className="block-content-menu">
            <div className="content-menu left">
              <div className="wraper-image-menu">
                <div className="image-content-menu">
                  <img
                    src="/images/6a9782f72ee541fb9b714c0d_8156887462d3c265aa080eda90779b97_Monochrome_20Elegance_201.da723.webp"
                    loading="lazy"
                    sizes="(max-width: 904px) 100vw, 904px"
                    srcSet="/images/6a9782f72ee541fb9b714c0d_8156887462d3c265aa080eda90779b97_Monochrome_20Elegance_201-p-500.da723.webp 500w, /images/6a9782f72ee541fb9b714c0d_8156887462d3c265aa080eda90779b97_Monochrome_20Elegance_201-p-800.da723.webp 800w, /images/6a9782f72ee541fb9b714c0d_8156887462d3c265aa080eda90779b97_Monochrome_20Elegance_201.da723.webp 904w"
                    alt="Fashion model in a white ribbed turtleneck sweater, white pants, white loafers, and holding a white handbag."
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
                  <div className="text-xs">Our Focus</div>
                </div>
                <div className="wrapper-list-menu">
                  <a href="#about" className="link-menu-wrapper w-inline-block">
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
                  </a>
                  <a href="#project" className="link-menu-wrapper w-inline-block">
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
                        <div className="text-xs">Selected Works</div>
                      </div>
                    </div>
                  </a>
                  <a href="#concept" className="link-menu-wrapper w-inline-block">
                    <div className="block-menu-wrapper">
                      <div className="menu-number">
                        <div className="change-text-color">
                          <div className="text-ms">3</div>
                        </div>
                      </div>
                      <div className="text-ml">VISION</div>
                    </div>
                    <div className="menu-number italic">
                      <div className="change-text-color">
                        <div className="text-xs">Ma & Nature</div>
                      </div>
                    </div>
                  </a>
                  <a href="#contact" className="link-menu-wrapper w-inline-block">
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
                        <div className="text-xs">Tokyo / Japan</div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
              <div className="block-menu-mail">
                <a href={SOCIAL_LINKS.mail} className="block-mail w-inline-block">
                  <div className="text-ms">contact@kazemail.es</div>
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
