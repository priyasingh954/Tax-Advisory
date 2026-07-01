import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home({ content, services }) {
  const [activeTab, setActiveTab] = useState(0);

  const expertise = [
    {
      title: 'Business Setup in India',
      desc: 'We deliver comprehensive business setup solutions designed for both Indian and foreign entrepreneurs. We assist in structuring the optimal entity type, acquiring regulatory approvals, and ensuring post-incorporation compliances.',
      icon: '🏢'
    },
    {
      title: 'Tax Litigation & Controversies',
      desc: 'We help clients in Tax Litigation & related Controversies with strategic advisory to prevent litigation, dispute resolution, appellate support, and liaising before various tax authorities.',
      icon: '⚖️'
    },
    {
      title: 'Secretarial Compliances',
      desc: 'Specialized services in Secretarial Compliances, assuring your business complies with all regulatory and corporate governance requirements as outlined in the Companies Act and allied laws.',
      icon: '📋'
    }
  ];

  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__overlay" />
          <div className="hero__pattern" />
        </div>
        <div className="container hero__content">
          <p className="hero__eyebrow">A Chartered Accountant with 25 years of leadership experience</p>
          <h1 className="hero__title">
            {content?.heroTitle || 'Expert Legal &'}<br />
            <em>{content?.heroSubtitle || 'Tax Advisory'}</em>
          </h1>
          <p className="hero__desc">
            Simplifying Compliance, Empowering Growth — Strategic partners for businesses across India.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">Get Consultation</Link>
            <Link to="/services" className="btn btn-outline">Our Services</Link>
          </div>
          {/* <div className="hero__stats">
            {content?.stats?.map((stat, i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div> */}
        </div>
        {/* <div className="hero__scroll-indicator">
          <div className="scroll-line" />
        </div> */}
      </section>

      {/* Welcome */}
      <section className="section welcome">
        <div className="container welcome__inner">
          <div className="welcome__text">
            <p className="section-subtitle">Welcome</p>
            <h2 className="section-title">{content?.aboutTitle || 'Welcome to TaxBridge Advisors'}</h2>
            <div className="divider" />
            <p className="section-desc">{content?.aboutText}</p>
            <p className="section-desc" style={{ marginTop: 16 }}>{content?.aboutText2}</p>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: 32 }}>Know More</Link>
          </div>
          <div className="welcome__aside">
            <div className="welcome__card">
              <div className="welcome__card-icon"></div>
              <h3>Legal Expertise</h3>
              <p>Expert counsel across corporate law, taxation, and regulatory compliance.</p>
            </div>
            <div className="welcome__card">
              <div className="welcome__card-icon"></div>
              <h3>Financial Advisory</h3>
              <p>Strategic tax planning and financial structuring for sustainable growth.</p>
            </div>
            <div className="welcome__card">
              <div className="welcome__card-icon"></div>
              <h3>Compliance Shield</h3>
              <p>End-to-end compliance management so you focus on your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Tabs */}
      {/* <section className="section expertise" style={{ background: 'var(--gold)' }}>
        <div className="container">
          <p className="section-subtitle" style={{ color: 'var(--gold)' }}>Expertise</p>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Expertise That Sets Us Apart</h2>
          <div className="divider" />
          <div className="expertise__tabs">
            {expertise.map((item, i) => (
              <button
                key={i}
                className={`expertise__tab ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="expertise__panel">
            <div className="expertise__icon">{expertise[activeTab].icon}</div>
            <div className="expertise__body">
              <h3>{expertise[activeTab].title}</h3>
              <p>{expertise[activeTab].desc}</p>
              <Link to="/services" className="btn btn-outline" style={{ marginTop: 24 }}>View Services</Link>
            </div>
          </div>
        </div>
      </section> */}

      {/* Why Us */}
      <section className="section why-us">
        <div className="container">
          <p className="section-subtitle">Why Choose Us</p>
          <h2 className="section-title">Why {content?.companyName || 'TaxBridge Advisors'}?</h2>
          <div className="divider" />
          <div className="why-us__grid">
            {content?.whyUs?.map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-card__icon"></div>
                <h4>{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section services-preview" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <p className="section-subtitle">What We Do</p>
          <h2 className="section-title">Our Core Services</h2>
          <div className="divider" />
          <div className="services-preview__grid">
            {services?.slice(0, 6).map((svc) => (
              <Link to={`/services#${svc.id}`} key={svc.id} className="service-card">
                <div className="service-card__icon"></div>
                <h4>{svc.category}</h4>
                <p>{svc.items?.slice(0, 3).join(' · ')}</p>
                <span className="service-card__arrow">→</span>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <p className="section-subtitle">Client Stories</p>
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="divider" />
          <div className="testimonials__grid">
            {content?.testimonials?.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-card__quote">"</div>
                <p>{t.text}</p>
                <div className="testimonial-card__author">— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2>Ready to Get Started?</h2>
            <p>Let us handle the complexities while you focus on growth.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Schedule a Consultation</Link>
        </div>
      </section>
    </main>
  );
}
