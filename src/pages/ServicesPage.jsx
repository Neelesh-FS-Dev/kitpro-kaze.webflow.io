import usePageMeta from '../hooks/usePageMeta';
import Navbar from '../components/layout/Navbar';
import SiteFooter from '../components/layout/SiteFooter';
import StudioCta from '../components/common/StudioCta';
import { HOW_WE_WORK, SERVICE_IMAGES, SERVICES } from '../data/studio';
import { photo } from '../lib/photo';

export default function ServicesPage() {
  usePageMeta({
    title: 'Services — What We Offer — Kaarkhanaa',
    description:
      'Residential and commercial interiors, space planning, turnkey execution, renovation, and custom furniture from Kaarkhanaa, a founder-led studio.',
  });

  return (
    <div className="kp-page">
      <Navbar />
      <section className="kp-intro">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Our services</p>
          <h1 className="kp-title">Everything your space needs, under one studio</h1>
          <p className="kp-lead">
            From the first conversation to the final styled handover, we offer a complete, founder-led design service —
            so your project stays cohesive, accountable, and beautifully executed.
          </p>
          <nav className="kp-nav-chips" aria-label="Services">
            {SERVICES.map((service) => (
              <a key={service.slug} href={`#${service.slug}`} className="kp-btn">
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {SERVICES.map((service, index) => (
        <section className="kp-section" id={service.slug} key={service.slug}>
          <div className="kp-wrap kp-split">
            <div>
              <img
                className="kp-image"
                style={{ aspectRatio: '4 / 3' }}
                src={photo(SERVICE_IMAGES[service.slug], 1200)}
                alt={service.title}
                loading="lazy"
              />
            </div>
            <div>
              <p className="kp-numbers">
                {String(index + 1).padStart(2, '0')} / {SERVICES.length}
              </p>
              <h2 className="kp-heading" style={{ marginTop: 8 }}>
                {service.title}
              </h2>
              <p className="kp-summary" style={{ fontSize: '1.1rem', color: 'inherit', opacity: 1 }}>
                {service.tagline}
              </p>
              <p className="kp-body" style={{ marginTop: 20 }}>
                {service.intro}
              </p>

              <p className="kp-eyebrow" style={{ marginTop: 32 }}>
                Our process
              </p>
              <ol className="kp-list" style={{ listStyle: 'none' }}>
                {service.process.map(([title, text], step) => (
                  <li key={title}>
                    <strong style={{ fontWeight: 500 }}>
                      {step + 1}. {title}
                    </strong>
                    <br />
                    <span style={{ opacity: 0.75 }}>{text}</span>
                  </li>
                ))}
              </ol>

              <p className="kp-eyebrow" style={{ marginTop: 32 }}>
                Deliverables
              </p>
              <ul className="kp-list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="kp-eyebrow" style={{ marginTop: 32 }}>
                Typical timeline
              </p>
              <p className="kp-body">{service.timeline}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="kp-section">
        <div className="kp-wrap">
          <p className="kp-eyebrow">How we work</p>
          <h2 className="kp-heading">A clear, collaborative path from idea to handover</h2>
          <div className="kp-grid cols-3">
            {HOW_WE_WORK.map((item) => (
              <div className="kp-item" key={item.step}>
                <p className="kp-numbers">{item.step}</p>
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
