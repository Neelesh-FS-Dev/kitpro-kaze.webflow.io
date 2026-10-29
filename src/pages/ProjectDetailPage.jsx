import { Link, useParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import Navbar from '../components/layout/Navbar';
import SiteFooter from '../components/layout/SiteFooter';
import StudioCta from '../components/common/StudioCta';
import NotFoundPage from './NotFoundPage';
import { PROJECTS } from '../data/projects';
import { photo } from '../lib/photo';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);

  usePageMeta({
    title: project ? `${project.title} — ${project.category} — Kaarkhanaa` : 'Project — Kaarkhanaa',
    description: project?.summary ?? 'A project by Kaarkhanaa, interior design studio in Gurgaon.',
  });

  if (!project) return <NotFoundPage />;

  const related = PROJECTS.filter((item) => item.slug !== project.slug)
    .sort((a, b) => (b.category === project.category) - (a.category === project.category))
    .slice(0, 3);

  return (
    <div className="kp-page">
      <Navbar />
      <section className="kp-intro">
        <div className="kp-wrap">
          <Link to="/projects" className="kp-eyebrow" style={{ color: 'inherit' }}>
            ← All projects
          </Link>
          <p className="kp-eyebrow" style={{ marginTop: 32 }}>
            {project.category}
          </p>
          <h1 className="kp-title">{project.title}</h1>
          <p className="kp-lead">
            {project.location} · {project.area} · {project.year}
          </p>
        </div>
      </section>

      <div className="kp-wrap">
        <img className="kp-hero-img" src={photo(project.coverImage, 1800)} alt={project.title} />
      </div>

      <section className="kp-section">
        <div className="kp-wrap kp-split">
          <div>
            <p className="kp-eyebrow">Overview</p>
            <p className="kp-lead" style={{ marginTop: 0 }}>
              {project.summary}
            </p>
            <p className="kp-body" style={{ marginTop: 24 }}>
              {project.description}
            </p>
          </div>
          <dl className="kp-panel" style={{ margin: 0 }}>
            {[
              ['Category', project.category],
              ['Location', project.location],
              ['Area', project.area],
              ['Year', project.year],
              ['Client', project.client],
            ].map(([label, value]) => (
              <p key={label}>
                <span className="kp-eyebrow" style={{ display: 'block', margin: 0 }}>
                  {label}
                </span>
                {value}
              </p>
            ))}
          </dl>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap kp-split">
          <div>
            <p className="kp-eyebrow">Client goals</p>
            <ul className="kp-list">
              {project.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kp-eyebrow">The material palette</p>
            <ul className="kp-list">
              {project.materials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap kp-split">
          <div>
            <p className="kp-eyebrow">The challenge</p>
            <p className="kp-body">{project.challenge}</p>
          </div>
          <div>
            <p className="kp-eyebrow">Our solution</p>
            <p className="kp-body">{project.solution}</p>
          </div>
        </div>
      </section>

      {project.beforeAfter?.length > 0 && (
        <section className="kp-section">
          <div className="kp-wrap">
            <p className="kp-eyebrow">Transformation</p>
            <h2 className="kp-heading">Before &amp; after</h2>
            {project.beforeAfter.map((pair) => (
              <div className="kp-gallery" key={pair.label}>
                <figure>
                  <img src={photo(pair.before, 1200)} alt={`${pair.label} before`} loading="lazy" />
                  <figcaption>Before</figcaption>
                </figure>
                <figure>
                  <img src={photo(pair.after, 1200)} alt={`${pair.label} after`} loading="lazy" />
                  <figcaption>After · {pair.label}</figcaption>
                </figure>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="kp-section">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Gallery</p>
          <h2 className="kp-heading">Inside the project</h2>
          <div className="kp-gallery">
            {project.galleryImages.map((image) => (
              <figure key={image.src + image.caption}>
                <img src={photo(image.src, 1200)} alt={image.alt} loading="lazy" />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {project.testimonial && (
        <section className="kp-section">
          <div className="kp-wrap">
            <p className="kp-quote">“{project.testimonial.quote}”</p>
            <p className="kp-meta" style={{ marginTop: 20 }}>
              {project.testimonial.author} · {project.testimonial.relation}
            </p>
          </div>
        </section>
      )}

      <section className="kp-section">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Keep exploring</p>
          <h2 className="kp-heading">Related projects</h2>
          <div className="kp-grid cols-3">
            {related.map((item) => (
              <Link to={`/projects/${item.slug}`} className="kp-card" key={item.slug}>
                <img src={photo(item.coverImage, 900)} alt={item.title} loading="lazy" />
                <h3>{item.title}</h3>
                <p className="kp-meta">
                  {item.category} · {item.location} · {item.year}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StudioCta />
      <SiteFooter />
    </div>
  );
}
