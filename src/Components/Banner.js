//import './Banner.css';

export default function Banner() {
  return (
    <section className="banner">
      <div className="banner-content">
        <h2 className="banner-title">Furniture for Homes and Offices</h2>
        <p className="banner-description">
          Simple, well made sofas, tables, beds, and desks.
        </p>
        <a href="#collection" className="banner-cta">
          Browse our collection
          <svg
            className="banner-cta-icon"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 10h14M12 4l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}