import React from 'react';
import './TaxLaws.css';

export default function TaxLaws() {
  const taxActs = [
    {
      title: "Income-tax Act 2025",
      description: "Latest amendments and provisions to the Income Tax Act",
      url: "https://www.incometaxindia.gov.in/income-tax-act-20251"
    },
    {
      title: "Income-tax Act 1961",
      description: "Comprehensive legislation governing income tax in India",
      url: "https://www.incometaxindia.gov.in/income-tax-act"
    },
    {
      title: "Black Money (Undisclosed Foreign Income and Assets) and Imposition of Tax Act, 2015",
      description: "Act to deal with black money stashed abroad and impose tax on undisclosed foreign income and assets",
      url: "https://www.incometaxindia.gov.in/black-money-undisclosed-foreign-income-and-assets-and-imposition-of-tax-act-2015"
    },
    {
      title: "Prohibition of Benami Property Transactions Act, 1988",
      description: "Act to prohibit benami transactions and the right to recover property held benami",
      url: "https://www.incometaxindia.gov.in/prohibition-of-benami-property-transactions-act-1988"
    },
    {
      title: "All Acts",
      description: "Complete collection of all direct tax acts and legislation",
      url: "https://www.incometaxindia.gov.in/all-acts"
    }
  ];

  const taxRules = [
    {
      title: "Income-tax Rules, 2026",
      description: "Latest income tax rules and regulations for 2026",
      url: "https://www.incometaxindia.gov.in/income-tax-rule-2026"
    },
    {
      title: "Income Tax Rules, 1962",
      description: "Comprehensive rules for implementation of Income Tax Act",
      url: "https://www.incometaxindia.gov.in/income-tax-rules"
    },
    {
      title: "Black Money (Undisclosed Foreign Income and Assets) and Imposition of Tax Rules, 2015",
      description: "Rules for implementation of Black Money Act",
      url: "https://www.incometaxindia.gov.in/black-money-undisclosed-foreign-income-and-assets-and-imposition-of-tax-rules-2015"
    },
    {
      title: "All Rules",
      description: "Complete collection of all direct tax rules and regulations",
      url: "https://www.incometaxindia.gov.in/all-rules"
    }
  ];

  return (
    <main className="tax-laws-page page-wrapper">
      <section className="page-hero">
        <div className="container">
          <p className="section-subtitle">Legal Resources</p>
          <h1 className="page-hero__title">Direct Laws & Rules</h1>
          <p className="page-hero__breadcrumb">Home / Direct Laws & Rules</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tax-laws__intro">
            <p className="section-subtitle">Acts</p>
            <h2 className="section-title">Direct Tax Acts</h2>
            <div className="divider" />
            <p className="section-desc">
              Access comprehensive information about key direct tax acts in India.
              Stay updated with the latest amendments and provisions.
            </p>
          </div>

          <div className="tax-acts__grid">
            {taxActs.map((act, index) => (
              <div key={index} className="tax-act-card">
                <h3 className="tax-act-card__title">
                  <a
                    href={act.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tax-act-card__link"
                  >
                    {act.title} <span className="external-icon">↗</span>
                  </a>
                </h3>
                <p className="tax-act-card__desc">{act.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="tax-laws__intro">
            <p className="section-subtitle">Rules</p>
            <h2 className="section-title">Direct Tax Rules</h2>
            <div className="divider" />
            <p className="section-desc">
              Access comprehensive information about direct tax rules and regulations in India.
              Stay updated with the latest rules and amendments.
            </p>
          </div>

          <div className="tax-acts__grid">
            {taxRules.map((rule, index) => (
              <div key={index} className="tax-act-card">
                <h3 className="tax-act-card__title">
                  <a
                    href={rule.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tax-act-card__link"
                  >
                    {rule.title} <span className="external-icon">↗</span>
                  </a>
                </h3>
                <p className="tax-act-card__desc">{rule.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tax-laws__info">
            <h3>Need Help Understanding Direct Tax Laws?</h3>
            <p>Our expert team can help you navigate complex direct tax regulations and ensure compliance.</p>
            <a href="/contact" className="btn btn-outline">Contact Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}

// Made with Bob
