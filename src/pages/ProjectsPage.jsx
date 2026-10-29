import { useState } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import Navbar from '../components/layout/Navbar';
import SiteFooter from '../components/layout/SiteFooter';
import StudioCta from '../components/common/StudioCta';
import { PROJECTS } from '../data/projects';
import { photo } from '../lib/photo';

const CATEGORIES = ['All', ...new Set(PROJECTS.map((project) => project.category))];

export default function ProjectsPage() {
  usePageMeta({
    title: 'Projects — Our Portfolio — Kaarkhanaa',
    description:
      'Explore Kaarkhanaa’s portfolio of interior design projects: luxury villas, residences, apartments, offices, and commercial spaces across Delhi NCR, Rajasthan and Maharashtra.',
  });

  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === category);

  return (
    <div className="kp-page">
      <Navbar />
      <section className="kp-intro">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Portfolio</p>
          <h1 className="kp-title">Spaces we’ve shaped</h1>
          <p className="kp-lead">
            A curated selection of homes, villas, and workplaces across India. Filter by category to explore the breadth
            of our work.
          </p>
          <div className="kp-filters" style={{ marginTop: 32 }}>
            {CATEGORIES.map((name) => (
              <button
                type="button"
                key={name}
                className={`kp-btn${category === name ? ' is-active' : ''}`}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap kp-grid cols-3">
          {visible.map((project) => (
            <Link to={`/projects/${project.slug}`} className="kp-card" key={project.slug}>
              <img src={photo(project.coverImage, 900)} alt={project.title} loading="lazy" />
              <h3>{project.title}</h3>
              <p className="kp-meta">
                {project.category} · {project.location} · {project.year}
              </p>
              <p className="kp-summary">{project.summary}</p>
            </Link>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="kp-wrap kp-body">No projects in this category yet — please check back soon.</p>
        )}
      </section>

      <StudioCta />
      <SiteFooter />
    </div>
  );
}
