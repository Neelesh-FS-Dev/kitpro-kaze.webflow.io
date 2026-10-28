import usePageMeta from '../hooks/usePageMeta';

export default function LicensesPage() {
  usePageMeta({
    title: 'License - Kaze - React website template',
    description:
      'License information for the Kaze React template, covering usage rights, asset licenses, and essential template guidelines.',
    noindex: true,
  });
  return (
    <>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="wrapper-utility-all license">
            <div className="descriptions-utility">
              <p className="text-s">
                All graphical assets in this template are licensed for personal and commercial use.
                <br />
                If you’d like to use a specific asset, please check the license below.
              </p>
            </div>
            <div className="utility-heading-tittle">
              <h1 className="text-l">license</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="main-section utility">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="wrapper-utility-all license-bottom">
            <div className="utility-heading-tittle license-bottom">
              <div className="text-ms">image license</div>
            </div>
            <div className="desc-block-utility">
              <div className="descriptions-utility license-bottom">
                <p className="text-xs">
                  All images featured in this template are licensed for both personal and commercial use at no cost. If
                  you wish to use a particular image, you can review the licenses and download them for free from :
                </p>
                <a href="https://www.lummi.ai/" className="link-license w-inline-block">
                  <div className="text-xs">https://www.lummi.ai/</div>
                </a>
              </div>
            </div>
          </div>
          <div className="wrapper-utility-all license-bottom">
            <div className="utility-heading-tittle license-bottom">
              <div className="text-ms">3d license</div>
            </div>
            <div className="desc-block-utility">
              <div className="descriptions-utility license-bottom">
                <p className="text-xs">
                  The 3D scene featured in this template was created with Spline and is provided for use within this
                  React template. You may use and customize the scene as part of your website, subject to Spline’s
                  licensing terms.
                </p>
                <a
                  href="https://my.spline.design/untitled-r1xk0Ffjru2oSEgWbj7Sajy0"
                  className="link-license w-inline-block"
                >
                  <div className="text-xs">View the Spline Scene</div>
                </a>
              </div>
            </div>
          </div>
          <div className="wrapper-utility-all license-bottom">
            <div className="utility-heading-tittle license-bottom">
              <div className="text-ms">FONT license</div>
            </div>
            <div className="block-descriptions-license">
              <div className="descriptions-utility license-bottom">
                <div className="text-ms">Italiana</div>
                <p className="text-xs">
                  Italiana is a free font available for both personal and commercial use. You can learn more about its
                  license and download the font for free from:
                </p>
                <a href="https://fonts.google.com/specimen/Italiana/license" className="link-license w-inline-block">
                  <div className="text-xs">https://fonts.google.com/specimen/Italiana/license</div>
                </a>
              </div>
              <div className="descriptions-utility license-bottom">
                <div className="text-ms">Raleway</div>
                <p className="text-xs">
                  Raleway is a free font available for both personal and commercial use. You can learn more about its
                  license and download the font for free from:
                </p>
                <a href="https://fonts.google.com/specimen/Raleway/license" className="link-license w-inline-block">
                  <div className="text-xs">https://fonts.google.com/specimen/Raleway/license</div>
                </a>
              </div>
              <div className="descriptions-utility license-bottom">
                <div className="text-ms">Material Icon</div>
                <p className="text-xs">
                  Material Icon is a free font available for both personal and commercial use. You can learn more about
                  its license and download the font for free from:
                </p>
                <a
                  href="https://developers.google.com/fonts/docs/material_icons#licensing"
                  className="link-license w-inline-block"
                >
                  <div className="text-xs">https://developers.google.com/fonts/docs/material_icons#licensing</div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
