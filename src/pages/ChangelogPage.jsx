import usePageMeta from '../hooks/usePageMeta';

export default function ChangelogPage() {
  usePageMeta({
    title: 'Changelog - Kaze - React website template',
    description:
      'Changelog for the Kaze React template, providing a detailed overview of updates, improvements, bug fixes, design refinements, and performance.',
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
              <p className="text-s">The version or release of the template</p>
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
              <p className="text-xs">Initial release of Kaze React template.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
