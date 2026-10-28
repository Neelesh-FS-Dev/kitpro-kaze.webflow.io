import SplineScene from '../common/SplineScene';

export default function CountingSection() {
  return (
    <section className="main-section counting">
      <div className="w-layout-blockcontainer main-container full-width w-container">
        <div className="wrapper-counting">
          <div className="block-bg-counting v1">
            <div className="bg-3d">
              <SplineScene
                instanceId="f3b4bc17-7ddd-0c3a-0ae1-2aa9ce4800f1"
                url="https://prod.spline.design/DWc7lKsy0Ad7Tz5v/scene.splinecode"
              />
            </div>
          </div>
          <div className="wrapper-sub">
            <div className="sub-title-about">
              <div className="text-xxs">STUDIO IMPACT</div>
              <div className="text-xxs">06</div>
            </div>
          </div>
          <div className="wrapper-content-counting">
            <div className="block-line-counting">
              <div className="wrapper-line-counting">
                <div className="line-counting v1" />
              </div>
              <div className="wrapper-line-counting">
                <div className="line-counting v2" />
              </div>
              <div className="wrapper-line-counting">
                <div className="line-counting v3" />
              </div>
            </div>
            <div className="block-content-counting">
              <div className="wrapper-title-counting">
                <div className="block-title-counting">
                  <div className="text-m">SPACES CREATED</div>
                  <div className="text-m">SQ.M. BUILT AREA</div>
                  <div className="text-m">PROJECTS DESIGNED</div>
                </div>
              </div>
              <div className="wrapper-number-counting">
                <div className="block-title-number v1">
                  <div className="text-xl change-font">36+</div>
                </div>
                <div className="block-title-number v2">
                  <div className="text-xl change-font">18,5</div>
                </div>
                <div className="block-title-number v3">
                  <div className="text-xl change-font">24+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
