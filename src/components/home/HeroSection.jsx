import { photo } from '../../lib/photo';

// The full-width banner is the first image on the page, so it loads eagerly at high priority.
// shortcut: the same widths are repeated in index.html's preload by hand, change both together, or move to a shared list once more banners get preloaded.
const HERO_PHOTO = 'photo-1618221195710-dd6b41faaea6';
const HERO_WIDTHS = [800, 1200, 1600, 2000];
const heroSrcSet = HERO_WIDTHS.map((w) => `${photo(HERO_PHOTO, w)} ${w}w`).join(', ');

export default function HeroSection() {
  return (
    <section className="main-section hero">
      <div className="w-layout-blockcontainer main-container full-width w-container">
        <div className="wrapper-hero">
          <div className="title-hero">
            <div className="wrapper-title-hero">
              <div className="block-title-hero">
                <h1>kaarkhanaa</h1>
              </div>
              <div className="icon-hero">
                <div data-anim-id="7aafdb85-d8d8-4b97-6b1f-23e49358e6d1" className="icon">
                  arrow_drop_down
                </div>
                <div className="line-icon-hero v1" />
                <div className="line-icon-hero v2" />
              </div>
              <div className="card-hero">
                <div className="card-image-hero">
                  <div className="block-icon-card">
                    <div className="info-image">
                      <div className="text-xs">2025</div>
                    </div>
                    <div className="icon">360</div>
                  </div>
                  <div className="image-card-hero">
                    <div className="card-image-scale">
                      <img
                        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=960&q=80"
                        loading="lazy"
                        alt="Aravalli Villa in Jaipur, a contemporary villa framed by stone, jaali, and shade."
                      />
                    </div>
                  </div>
                </div>
                <div className="card-body-hero">
                  <div className="desc-card-hero">
                    <div className="text-xxs">
                      Luxury
                      <span className="bold-text">Villas</span>
                    </div>
                    <div className="desc-card">
                      <div className="text-xxs">
                        A contemporary villa that frames the Aravalli hills through stone, jaali, and shade.
                      </div>
                    </div>
                  </div>
                  <div className="info-card-hero">
                    <div className="text-xxs">ARAVALLI VILLA</div>
                    <div className="text-xxs">Jaipur,</div>
                    <div className="text-xxs">Rajasthan</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="wrapper-number-hero">
              <div className="block-number-hero">
                <div className="text-xxs">01</div>
                <div className="block-line-hero">
                  <div className="line-hero v1" />
                  <div className="line-hero v1" />
                  <div className="line-hero v2" />
                </div>
                <div className="text-vertical">
                  <div className="text-xxs">Gurgaon</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-hero">
            <div className="overlay-hero" />
            <div className="overlay-hero full" />
            <div className="image-hero">
              <div className="wrapper-image-hero">
                <div className="block-image-hero v1">
                  <img
                    src={photo(HERO_PHOTO, 1600)}
                    srcSet={heroSrcSet}
                    sizes="100vw"
                    fetchPriority="high"
                    alt="Light-filled living room with oak joinery, lime plaster walls, and soft natural light."
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="wrapper-desc-hero">
            <div className="block-desc-hero">
              <div className="text-s">HOMES &amp; OFFICES</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
