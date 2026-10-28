import usePageMeta from '../hooks/usePageMeta';

export default function StyleGuidePage() {
  usePageMeta({
    title: 'Style guide - Kaze - React website template',
    description:
      "Explore Kaze's comprehensive style guide featuring color palettes, typography standards, button styles, and design guidelines for consistent branding.",
  });
  return (
    <>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="utility-title">
            <h1 className="text-l">Style guide</h1>
            <p>Standards and guidelines of this template.</p>
          </div>
        </div>
      </section>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="style-guide">
            <div className="guide-menu">
              <div className="text-m">Theme style</div>
              <div className="guide-menu-list-wrap">
                <a href="#color-guide" className="guide-menu-list w-inline-block">
                  <div className="text-s">Color</div>
                </a>
                <a href="#typo-guide" className="guide-menu-list w-inline-block">
                  <div className="text-s">Typography</div>
                </a>
                <a href="#button-guide" className="guide-menu-list w-inline-block">
                  <div className="text-s">Button</div>
                </a>
              </div>
            </div>
            <div className="guide-content-list">
              <div id="color-guide" className="guide-single-content">
                <div className="text-m">Color style</div>
                <div className="guide-item-list">
                  <div className="guide-item">
                    <div className="guide-color var-1" />
                    <div className="guide-description">
                      <div className="text-s bold">Whitesmoke</div>
                      <div className="text-s">#F5F5F5</div>
                    </div>
                  </div>
                  <div className="guide-item">
                    <div className="guide-color var-2" />
                    <div className="guide-description">
                      <div className="text-s bold">White</div>
                      <div className="text-s">#FFFFFF</div>
                    </div>
                  </div>
                  <div className="guide-item">
                    <div className="guide-color var-3" />
                    <div className="guide-description">
                      <div className="text-s bold">Almost Black</div>
                      <div className="text-s">#00000</div>
                    </div>
                  </div>
                  <div className="guide-item">
                    <div className="guide-color var-4" />
                    <div className="guide-description">
                      <div className="text-s bold">Grey</div>
                      <div className="text-s">#9E9E9E</div>
                    </div>
                  </div>
                  <div className="guide-item">
                    <div className="guide-color var-5" />
                    <div className="guide-description">
                      <div className="text-s bold">Light Grey</div>
                      <div className="text-s">#D1D1D1</div>
                    </div>
                  </div>
                  <div className="guide-item">
                    <div className="guide-color var-7" />
                    <div className="guide-description">
                      <div className="text-s bold">Dark Grey</div>
                      <div className="text-s">#5D5D5D</div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="typo-guide" className="guide-single-content">
                <div className="text-m">Typography style</div>
                <div className="guide-single-content-group">
                  <div className="guide-item-list typo">
                    <div className="guide-item typo">
                      <h1>H1- A B C</h1>
                      <div className="guide-typo-description">
                        <div className="text-s bold">Heading 1</div>
                        <div className="text-s">Anton - 700</div>
                      </div>
                    </div>
                    <div className="guide-item typo">
                      <h2>H2- A B C</h2>
                      <div className="guide-typo-description">
                        <div className="text-s bold">Heading 2</div>
                        <div className="text-s">Anton - 700</div>
                      </div>
                    </div>
                    <div className="guide-item typo">
                      <h3>H3- A B C</h3>
                      <div className="guide-typo-description">
                        <div className="text-s bold">Heading 3</div>
                        <div className="text-s">Anton - 700</div>
                      </div>
                    </div>
                    <div className="guide-item typo">
                      <h4>H4- A B C</h4>
                      <div className="guide-typo-description">
                        <div className="text-s bold">Heading 4</div>
                        <div className="text-s">Anton - 700</div>
                      </div>
                    </div>
                    <div className="guide-item typo">
                      <h5>H5- A B C</h5>
                      <div className="guide-typo-description">
                        <div className="text-s bold">Heading 5</div>
                        <div className="text-s">Anton - 700</div>
                      </div>
                    </div>
                    <div className="guide-item typo">
                      <h6>H6- A B C</h6>
                      <div className="guide-typo-description">
                        <div className="text-s bold">Heading 6</div>
                        <div className="text-s">Anton - 700</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="guide-single-content-group rich-text">
                  <div className="text-m">Text Block Typography</div>
                  <div className="guide-item-list typo">
                    <div className="text-xxs">This is some text inside of a div block.</div>
                    <div className="text-xs">This is some text inside of a div block.</div>
                    <div className="text-s">This is some text inside of a div block.</div>
                    <div className="text-ms">This is some text inside of a div block.</div>
                    <div className="text-m">This is some text inside of a div block.</div>
                    <div className="text-l">Text</div>
                    <div className="text-xl">Text</div>
                    <div className="text-xxl">Text</div>
                  </div>
                </div>
                <div className="guide-single-content-group rich-text">
                  <div className="text-m">Rich text typography</div>
                  <div className="guide-item-list typo">
                    <div className="w-richtext">
                      <h1>H1</h1>
                      <h2>H2</h2>
                      <h3>H3</h3>
                      <h4>H4</h4>
                      <h5>H5</h5>
                      <h6>H6</h6>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                        laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
                        voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                      </p>
                      <blockquote>Block quote</blockquote>
                      <p>Ordered list</p>
                      <ol role="list">
                        <li>Item 1</li>
                        <li>Item 2</li>
                        <li>Item 3</li>
                      </ol>
                      <p>Unordered list</p>
                      <ul role="list">
                        <li>Item A</li>
                        <li>Item B</li>
                        <li>Item C</li>
                      </ul>
                      <p>
                        <a href="https://example.com/">Text link</a>
                      </p>
                      <p>
                        <strong>Bold text</strong>
                      </p>
                      <p>
                        <em>Emphasis</em>
                      </p>
                      <p>
                        <sup>Superscript</sup>
                      </p>
                      <p>
                        <sub>Subscript</sub>
                      </p>
                      <figure className="w-richtext-align-normal w-richtext-figure-type-image">
                        <div>
                          <img
                            loading="lazy"
                            src="/images/6a9782f72ee541fb9b714bc4_img2.da723.webp"
                            alt="Smartphone displaying the Evano Everyday app interface with nature-themed images and a calming design on a white surface against a neutral background."
                          />
                        </div>
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
              <div id="button-guide" className="guide-single-content button">
                <div className="text-m">Button</div>
                <div className="guide-item-list button">
                  <div className="guide-item">
                    <div className="guide-description">
                      <div className="tittle-btn-guide">
                        <div>Primary Button</div>
                      </div>
                      <a
                        data-component-id="6f2a3b5e-d413-a565-2538-830f605cba27"
                        href="#"
                        className="button-primary w-inline-block"
                      >
                        <div className="button">
                          <div className="wrapper-button">
                            <div className="wrapper-text-button">
                              <div className="block-text-button static">
                                <div className="text-xs">Our Profile</div>
                              </div>
                              <div className="block-text-button absolute">
                                <div className="text-xs">Our Profile</div>
                              </div>
                            </div>
                            <div className="icon-cta button">
                              <div className="block-icon-cta static">
                                <img
                                  src="/images/6a9e39ca82dc3fb45cf675d8_right-arrow.da723.png"
                                  loading="lazy"
                                  alt="Black right-pointing arrow icon with a double outline and a white center."
                                />
                              </div>
                              <div className="block-icon-cta absolute">
                                <img
                                  src="/images/6a9e39ca82dc3fb45cf675d8_right-arrow.da723.png"
                                  loading="lazy"
                                  alt="Black right-pointing arrow icon with a double outline and a white center."
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div className="guide-description">
                      <div className="tittle-btn-guide">
                        <div>Secondary Button</div>
                      </div>
                      <a
                        data-component-id="4c70c800-321d-dbab-f08b-5c3fb593f908"
                        href="#"
                        className="button-secondary w-inline-block"
                      >
                        <div className="button dark">
                          <div className="wrapper-button secondary">
                            <div className="wrapper-text-button">
                              <div className="text-xs">Our Profile</div>
                            </div>
                            <div className="icon-cta secondary">
                              <img
                                src="/images/6a9e39ca82dc3fb45cf675d8_right-arrow.da723.png"
                                loading="lazy"
                                alt="Black right-pointing arrow icon with a double outline and a white center."
                              />
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
