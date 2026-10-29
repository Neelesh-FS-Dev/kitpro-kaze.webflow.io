import { STUDIO_URL } from '../../config/site';

export default function CtaSection() {
  return (
    <section className="main-section cta">
      <div className="w-layout-blockcontainer main-container full-width cta w-container">
        <div className="wrapper-cta">
          <div className="wrapper-content-cta">
            <div className="sub-title-cta v1">
              <div className="block-line-hero">
                <div className="line-hero v1 dark" />
                <div className="line-hero v1 dark" />
                <div className="line-hero v2 dark" />
              </div>
              <div className="text-xxs">FOUNDER-LED INTERIOR DESIGN</div>
            </div>
            <div className="sub-title-cta v2">
              <div className="text-xxs">DESIGN AS AN ACT OF CARE</div>
              <div className="block-line-hero v2">
                <div className="line-hero v2 dark" />
                <div className="line-hero v1 dark" />
              </div>
            </div>
            <div className="title-cta">
              <div className="text-xl change-font cta">Let’s Begin</div>
            </div>
            <div className="wrapper-button-cta">
              <a
                data-component-id="6f2a3b5e-d413-a565-2538-830f605cba27"
                href={STUDIO_URL}
                className="button-primary w-inline-block"
              >
                <div className="button">
                  <div className="wrapper-button">
                    <div className="wrapper-text-button">
                      <div className="block-text-button static">
                        <div className="text-xs">Book Consultation</div>
                      </div>
                      <div className="block-text-button absolute">
                        <div className="text-xs">Book Consultation</div>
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
              <a
                data-component-id="4c70c800-321d-dbab-f08b-5c3fb593f908"
                href="https://wa.me/919810045678"
                className="button-secondary w-inline-block"
              >
                <div className="button dark">
                  <div className="wrapper-button secondary">
                    <div className="wrapper-text-button">
                      <div className="text-xs">Chat on WhatsApp</div>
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
    </section>
  );
}
