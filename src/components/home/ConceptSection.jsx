import Slider from '../common/Slider';

export default function ConceptSection() {
  return (
    <section className="main-section">
      <div className="w-layout-blockcontainer main-container full-width w-container">
        <div id="concept" className="block-concept">
          <div className="wrapper-concept">
            <div className="wrapper-left-concept">
              <div className="left-image-concept">
                <div className="image-left-concept">
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80"
                    loading="lazy"
                    alt="Open-plan living and dining space in oak and lime plaster, lit by daylight."
                  />
                </div>
              </div>
              <div className="wrapper-desc-concept">
                <div className="wrapper-list-concept">
                  <div className="text-xs">Guided by three principles :</div>
                  <ul role="list">
                    <li>
                      <div className="text-xs">Thoughtful, not decorative</div>
                    </li>
                    <li>
                      <div className="text-xs">Material honesty</div>
                    </li>
                    <li>
                      <div className="text-xs">Made to be lived in</div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="wrapper-right-concept">
              <div className="gap-right-concept">
                <div className="sub-title-about">
                  <div className="text-xxs">PHILOSOPHY</div>
                  <div className="text-xxs">04</div>
                </div>
              </div>
              <div className="content-concept">
                <div className="wrapper-title-concept">
                  <div className="title-concept">
                    <div className="text-m">
                      Interiors are not decorated but composed around the people who live in them
                    </div>
                  </div>
                </div>
                <div className="right-image-concept">
                  <div className="image-right-concept">
                    <img
                      src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80"
                      loading="lazy"
                      alt="Reading nook with linen seating and soft natural light."
                    />
                  </div>
                </div>
                <div className="block-desc-concept">
                  <div className="desc-concept">
                    <div className="text-xxs">
                      We design from the inside out, beginning with how a space is used, then layering material, light,
                      and proportion.
                    </div>
                  </div>
                  <div className="block-cta-concept">
                    <div className="cta-concept">
                      <div className="text-xs">View Projects</div>
                      <div className="icon-cta">
                        <img
                          src="/images/6a9e39ca82dc3fb45cf675d8_right-arrow.da723.png"
                          loading="lazy"
                          alt="Black right-pointing arrow icon with a double outline and a white center."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wrapper-concept v2">
            <div className="block-gap-concept">
              <div className="block-line-hero">
                <div className="line-hero v1 dark" />
                <div className="line-hero v1 dark" />
                <div className="line-hero v2 dark" />
              </div>
            </div>
            <div className="slide-image-concept">
              <Slider>
                <img
                  src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&q=80"
                  loading="lazy"
                  alt="Minimal kitchen in oak and natural stone."
                />
                <img
                  src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1200&q=80"
                  loading="lazy"
                  alt="Bright, agile workplace built for easy reconfiguration."
                />
                <img
                  src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80"
                  loading="lazy"
                  alt="Compact apartment made to feel generous through warm colour."
                />
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
