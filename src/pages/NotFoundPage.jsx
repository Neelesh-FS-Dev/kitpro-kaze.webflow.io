import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page not found - Kaze - React website template',
    description: 'The page you are looking for could not be found.',
    noindex: true,
  });

  return (
    <section className="main-section">
      <div className="w-layout-blockcontainer main-container full-width w-container">
        <div className="utility-title">
          <h1 className="text-l">Page not found</h1>
          <p>The page you are looking for does not exist.</p>
          <p>
            <Link to="/">Back to the home page</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
