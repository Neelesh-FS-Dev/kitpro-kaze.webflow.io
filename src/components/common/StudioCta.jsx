import { Link } from 'react-router-dom';

/**
 * Closing call to action shared by the content pages.
 */
export default function StudioCta() {
  return (
    <section className="kp-section kp-cta">
      <div className="kp-wrap">
        <p className="kp-eyebrow">Let’s begin</p>
        <h2 className="kp-heading">Ready to design a space you’ll love coming home to?</h2>
        <p className="kp-body">
          Tell us about your home or workspace. We’ll arrange a consultation with Aditi to explore how Kaarkhanaa can
          bring your vision to life.
        </p>
        <Link to="/contact" className="kp-btn">
          Book a consultation
        </Link>
      </div>
    </section>
  );
}
