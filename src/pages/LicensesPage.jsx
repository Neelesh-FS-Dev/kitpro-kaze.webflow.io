import usePageMeta from '../hooks/usePageMeta';

export default function LicensesPage() {
  usePageMeta({
    title: 'Licenses — Kaarkhanaa',
    description:
      'Licence information for the Kaarkhanaa website: the photographs, the 3D scene, and the fonts and icons used on the site.',
    noindex: true,
  });
  return (
    <>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="wrapper-utility-all license">
            <div className="descriptions-utility">
              <p className="text-s">
                Every asset on the Kaarkhanaa website is listed here with the terms it is used under.
                <br />
                Check the licence for anything you want to reuse.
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
              <div className="text-ms">photograph license</div>
            </div>
            <div className="desc-block-utility">
              <div className="descriptions-utility license-bottom">
                <p className="text-xs">
                  The photographs on the site are loaded from Unsplash and are free to use under the Unsplash License,
                  for personal and commercial use, without charge. Credit is appreciated but not required. Read the
                  terms here:
                </p>
                <a href="https://unsplash.com/license" className="link-license w-inline-block">
                  <div className="text-xs">https://unsplash.com/license</div>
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
                  The 3D scene in the counting section was created with Spline and is used under Spline’s licensing
                  terms. You can view the scene and its terms here:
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
              <div className="text-ms">font license</div>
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
