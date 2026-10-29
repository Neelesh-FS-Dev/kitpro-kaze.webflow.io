import usePageMeta from '../hooks/usePageMeta';

export default function ChangelogPage() {
  usePageMeta({
    title: 'Changelog — Kaarkhanaa',
    description:
      'Changelog for the Kaarkhanaa website: the releases, what changed in each, and the fixes made along the way.',
    noindex: true,
  });
  return (
    <>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="wrapper-utility-all license">
            <div className="utility-heading-tittle">
              <h1 className="text-l">changelog</h1>
            </div>
            <div className="descriptions-utility">
              <p className="text-s">The releases of the Kaarkhanaa website</p>
            </div>
          </div>
        </div>
      </section>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="wrapper-utility-all changelog-bottom">
            <div className="utility-heading-tittle changelog-bottom">
              <div className="text-ml">version 1.0.0</div>
            </div>
            <div className="descriptions-utility changelog-bottom">
              <p className="text-xs">
                First React release of the Kaarkhanaa website. Home page with the hero, about, philosophy, services,
                projects, awards and contact call to action. Content pages for about, projects (with a detail page for
                each of the 12 projects), services and contact, with an enquiry form that opens a pre-filled email to
                the studio. Utility pages for the style guide, licences, instructions and changelog.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
