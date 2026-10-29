import usePageMeta from '../hooks/usePageMeta';
import Navbar from '../components/layout/Navbar';
import SiteFooter from '../components/layout/SiteFooter';
import StudioCta from '../components/common/StudioCta';
import { ABOUT } from '../data/studio';
import { photo } from '../lib/photo';

export default function AboutPage() {
  usePageMeta({
    title: 'About — Our Story & Philosophy — Kaarkhanaa',
    description:
      'Meet Aditi Jain and the philosophy behind Kaarkhanaa, a founder-led interior design studio crafting thoughtful homes and offices across India.',
  });

  return (
    <div className="kp-page">
      <Navbar />
      <section className="kp-intro">
        <div className="kp-wrap">
          <p className="kp-eyebrow">About the studio</p>
          <h1 className="kp-title">Design as an act of care</h1>
          <p className="kp-lead">{ABOUT.intro}</p>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap kp-split">
          <div>
            <img
              className="kp-image"
              src={photo('photo-1573496359142-b8d87734a5a2', 900)}
              alt="Aditi Jain, Founder & Principal Designer"
              loading="lazy"
            />
          </div>
          <div>
            <p className="kp-eyebrow">Founder & principal designer</p>
            <h2 className="kp-heading">Aditi Jain</h2>
            <ul className="kp-list">
              {ABOUT.credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="kp-wrap kp-split" style={{ marginTop: 56 }}>
          <div>
            <h2 className="kp-heading">The founder’s story</h2>
          </div>
          <div>
            {ABOUT.story.map((paragraph) => (
              <p className="kp-body" key={paragraph.slice(0, 40)}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap kp-grid cols-2">
          <div>
            <p className="kp-eyebrow">Our mission</p>
            <p className="kp-quote">{ABOUT.mission}</p>
          </div>
          <div>
            <p className="kp-eyebrow">Our vision</p>
            <p className="kp-quote">{ABOUT.vision}</p>
          </div>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Design philosophy</p>
          <h2 className="kp-heading">Three principles guide every project</h2>
          <div className="kp-grid cols-3">
            {ABOUT.principles.map((principle, index) => (
              <div className="kp-item" key={principle.title}>
                <p className="kp-numbers">0{index + 1}</p>
                <h3>{principle.title}</h3>
                <p className="kp-body">{principle.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Our journey</p>
          <h2 className="kp-heading">A decade of considered growth</h2>
          {ABOUT.journey.map((milestone) => (
            <div className="kp-row-item" key={milestone.year}>
              <p className="kp-year">{milestone.year}</p>
              <h3 className="kp-item">{milestone.title}</h3>
              <p className="kp-body">{milestone.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Why clients choose us</p>
          <h2 className="kp-heading">The Kaarkhanaa difference</h2>
          <div className="kp-grid cols-3">
            {ABOUT.difference.map((item) => (
              <div className="kp-item" key={item.title}>
                <h3>{item.title}</h3>
                <p className="kp-body">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StudioCta />
      <SiteFooter />
    </div>
  );
}
