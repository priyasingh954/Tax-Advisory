import React from 'react';
import './About.css';

export default function About({ content }) {
  return (
    <main className="about page-wrapper">
      {/* Page Header */}
      <section className="page-hero">
        <div className="container">
          <p className="section-subtitle">Our Story</p>
          <h1 className="page-hero__title">About Us</h1>
          <p className="page-hero__breadcrumb">Home / About Us</p>
        </div>
      </section>

      {/* About Main */}
      <section className="section">
        <div className="container about__main">
          <div>
            <p className="section-subtitle">Who We Are</p>
            <h2 className="section-title">{content?.aboutTitle}</h2>
            <div className="divider" />
            <p className="section-desc">{content?.aboutText}</p>
            <p className="section-desc" style={{ marginTop: 16 }}>{content?.aboutText2}</p>

            <div className="about__pillars">
              <div className="pillar">
                <div className="pillar__icon"></div>
                <h4>Our Mission</h4>
                <p>To provide exceptional legal and tax advisory services that empower clients to navigate complexity with confidence.</p>
              </div>
              <div className="pillar">
                <div className="pillar__icon"></div>
                <h4>Our Vision</h4>
                <p>To be the most trusted strategic advisory partner for businesses and individuals across India and globally.</p>
              </div>
              <div className="pillar">
                <div className="pillar__icon"></div>
                <h4>Our Values</h4>
                <p>Integrity, expertise, client-centricity, and long-term relationships built on transparency and trust.</p>
              </div>
            </div>
          </div>

          {/* <div className="about__sidebar">
            <div className="about__stats">
              {content?.stats?.map((stat, i) => (
                <div key={i} className="about__stat">
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div> */}
        </div>
      </section>

      {/* Founder */}
      <section className="section founder" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <p className="section-subtitle">Leadership</p>
          <h2 className="section-title">Meet Our Founder</h2>
          <div className="divider" />
          <div className="founder__card">
            <div className="founder__avatar">
              <span>{content?.founderName?.split(' ').map(w => w[0]).join('').slice(0,2)}</span>
            </div>
            <div className="founder__info">
              <h3>{content?.founderName}</h3>
              <p className="founder__qual">{content?.founderQualification}</p>
              <p className="founder__bio">{content?.founderBio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section">
        <div className="container">
          <p className="section-subtitle">Our Edge</p>
          <h2 className="section-title">Why Choose Us</h2>
          <div className="divider" />
          <div className="about__why-grid">
            {content?.whyUs?.map((item, i) => (
              <div key={i} className="about__why-card">
                <div className="about__why-icon"></div>
                <h4>{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section process" style={{ background: 'var(--gold)' }}>
        <div className="container">
          <p className="section-subtitle" style={{ color: 'var(--gold)' }}>How We Work</p>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Our 4-Step Process</h2>
          <div className="divider" />
          <div className="process__steps">
            {[
              { num: '01', title: 'Initial Consultation', desc: 'We understand your specific needs, goals, and challenges through detailed discussions.' },
              { num: '02', title: 'Analysis & Planning', desc: 'Our experts analyze your situation and prepare a tailored advisory roadmap.' },
              { num: '03', title: 'Execution & Filing', desc: 'We handle all documentation, filings, and regulatory interactions seamlessly.' },
              { num: '04', title: 'Ongoing Support', desc: 'Continuous monitoring, compliance updates, and strategic guidance for the long term.' }
            ].map((step, i) => (
              <div key={i} className="process__step">
                <div className="process__step-num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
