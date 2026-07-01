import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import './Services.css';

export default function Services({ services }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }, [location]);

  return (
    <main className="services-page page-wrapper">
      <section className="page-hero">
        <div className="container">
          <p className="section-subtitle">What We Offer</p>
          <h1 className="page-hero__title">Our Services</h1>
          <p className="page-hero__breadcrumb">Home / Services</p>
        </div>
      </section>

      {/* Quick Nav */}
      <div className="services-nav">
        <div className="container services-nav__inner">
          {services?.map(svc => (
            <a key={svc.id} href={`#${svc.id}`} className="services-nav__link">
              {svc.category}
            </a>
          ))}
        </div>
      </div>

      {/* Services List */}
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services?.map((svc) => (
              <div key={svc.id} id={svc.id} className="service-card">
                <h2 className="service-card__title">
                  <Link to="/contact" className="service-card__link">
                    {svc.category} <span className="external-icon">→</span>
                  </Link>
                </h2>
                <div className="service-card__items">
                  {svc.items?.map((item, j) => (
                    <span key={j} className="service-card__item">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
