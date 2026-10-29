import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta';
import Navbar from '../components/layout/Navbar';
import SiteFooter from '../components/layout/SiteFooter';
import { SERVICES, SOCIAL, STUDIO } from '../data/studio';
import { photo } from '../lib/photo';

const BUDGETS = ['Under ₹10 Lakh', '₹10 – 25 Lakh', '₹25 – 50 Lakh', '₹50 Lakh – 1 Cr', 'Above ₹1 Cr'];

const EMPTY_FORM = { name: '', email: '', phone: '', location: '', service: '', budget: '', message: '' };

/**
 * The enquiry form opens a pre-filled email to the studio, since the site has no form backend.
 */
export default function ContactPage() {
  usePageMeta({
    title: 'Contact — Book a Consultation — Kaarkhanaa',
    description:
      'Get in touch with Kaarkhanaa to book an interior design consultation with Aditi Jain. Studio in Gurgaon, serving Delhi NCR, Rajasthan and Maharashtra.',
  });

  const [form, setForm] = useState(EMPTY_FORM);
  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Project location: ${form.location}`,
      `Service: ${form.service}`,
      `Approx. budget: ${form.budget}`,
      '',
      form.message,
    ];
    const subject = encodeURIComponent(`Consultation enquiry from ${form.name}`);
    window.location.href = `mailto:${STUDIO.email}?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="kp-page">
      <Navbar />
      <section className="kp-intro">
        <div className="kp-wrap">
          <p className="kp-eyebrow">Get in touch</p>
          <h1 className="kp-title">
            Let’s design something
            <br />
            <em style={{ opacity: 0.6 }}>worth coming home to</em>
          </h1>
          <p className="kp-lead">
            Whether you’re planning a new home, reimagining an office, or simply exploring ideas, we’d love to hear from
            you. Fill in the form below or reach us directly.
          </p>
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-wrap kp-split">
          <div>
            <h2 className="kp-heading">Request a consultation</h2>
            <p className="kp-body">
              Tell us a little about your project and we’ll be in touch within one business day.
            </p>
            <form className="kp-form" onSubmit={submit} style={{ marginTop: 32 }}>
              <div className="kp-row">
                <label>
                  Full name
                  <input required value={form.name} onChange={update('name')} autoComplete="name" />
                </label>
                <label>
                  Email address
                  <input required type="email" value={form.email} onChange={update('email')} autoComplete="email" />
                </label>
              </div>
              <div className="kp-row">
                <label>
                  Phone
                  <input type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" />
                </label>
                <label>
                  Project location
                  <input value={form.location} onChange={update('location')} />
                </label>
              </div>
              <div className="kp-row">
                <label>
                  Service of interest
                  <select value={form.service} onChange={update('service')}>
                    <option value="">Select a service</option>
                    {SERVICES.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Approx. budget
                  <select value={form.budget} onChange={update('budget')}>
                    <option value="">Select a range</option>
                    {BUDGETS.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Tell us about your project
                <textarea required value={form.message} onChange={update('message')} />
              </label>
              <div>
                <button type="submit" className="kp-btn">
                  Send enquiry
                </button>
              </div>
              <p className="kp-meta">
                We respect your privacy. Sending opens an email to {STUDIO.email}; your details are only used to respond
                to your enquiry.
              </p>
            </form>
          </div>

          <div style={{ display: 'grid', gap: 24 }}>
            <div className="kp-panel">
              <p className="kp-eyebrow">Studio details</p>
              <p>
                {STUDIO.address.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </p>
              <p>
                <a href={STUDIO.phoneHref}>{STUDIO.phone}</a>
              </p>
              <p>
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              </p>
              <p>{STUDIO.hours}</p>
              <p>
                <a href={STUDIO.whatsapp} target="_blank" rel="noopener noreferrer">
                  Chat with us on WhatsApp
                </a>
              </p>
            </div>

            <div className="kp-panel">
              <p className="kp-eyebrow">Follow the studio</p>
              <p>
                {SOCIAL.map((item, index) => (
                  <span key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.label}
                    </a>
                    {index < SOCIAL.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </p>
            </div>

            <a
              className="kp-map"
              href={STUDIO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url("${photo('photo-1524813686514-a57563d77965', 1600)}")`,
              }}
            >
              <span>Kaarkhanaa Studio, Golf Course Road, Gurgaon — open in Google Maps</span>
            </a>

            <p className="kp-body">Serving {STUDIO.regions}. Projects are coordinated from our Gurgaon studio.</p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
