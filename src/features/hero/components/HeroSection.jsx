import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      {/* Soft ambient mesh background */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow hero__glow--left" />
        <div className="hero__glow hero__glow--right" />
      </div>

      <div className="hero__container">
        <div className="hero__eyebrow hero__reveal hero__reveal--1">
          <span className="hero__eyebrow-line" aria-hidden="true" />
          <span>MEET VEERHA — YOUR CONNECTED AI WORKFORCE</span>
        </div>

        <h1 id="hero-heading" className="hero__title hero__reveal hero__reveal--2">
          Less Complexity. More Growth.
          <span className="hero__title-accent">One Intelligent Platform.</span>
        </h1>

        <p className="hero__subtitle hero__reveal hero__reveal--3">
          Replace disconnected workflows with one connected platform for AI calling,
          lead management and marketing automation. VEERHA brings your AI employees
          together to respond faster, follow up consistently and turn more opportunities
          into revenue.
        </p>

        <div className="hero__cta-group hero__reveal hero__reveal--4">
          <a href="#book-demo" className="hero__btn hero__btn--primary">
            Book a Demo
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="hero__btn-arrow"
              aria-hidden="true"
            >
              <path
                d="M4 10L10 4M10 4H5M10 4V9"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <a href="#explore" className="hero__btn hero__btn--secondary">
            Explore VEERHA
          </a>
        </div>
      </div>
    </section>
  );
}
