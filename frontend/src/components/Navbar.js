import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ content, services }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [taxLawsOpen, setTaxLawsOpen] = useState(false);
  const [actsOpen, setActsOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [indirectLawsOpen, setIndirectLawsOpen] = useState(false);
  const [indirectActsOpen, setIndirectActsOpen] = useState(false);
  const [indirectRulesOpen, setIndirectRulesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setTaxLawsOpen(false);
    setActsOpen(false);
    setRulesOpen(false);
    setIndirectLawsOpen(false);
    setIndirectActsOpen(false);
    setIndirectRulesOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__top">
        <div className="container navbar__top-inner">
          <span>📞 {content?.phone || '+91 98765 43210'}</span>
          <span>✉ {content?.email || 'info@tattvamadvisors.com'}</span>
        </div>
      </div>
      <nav className="navbar__main">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-text">
              {(() => {
                const name = content?.companyName || 'TaxBridge Advisors';
                const words = name.split(' ');
                const lastWord = words.pop();
                return (
                  <>
                    {words.join(' ')}{' '}
                    <span style={{ color: 'var(--gold)' }}>{lastWord}</span>
                  </>
                );
              })()}
            </span>
          </Link>

          <button
            className={`navbar__burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>

          <ul className={`navbar__links ${menuOpen ? 'open' : ''}`}>
            <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About Us</Link></li>
            <li
              className="has-dropdown"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link to="/services" className={isActive('/services') ? 'active' : ''}>
                Services <span className="arrow">▾</span>
              </Link>
              {servicesOpen && (
                <div className="dropdown dropdown--services">
                  <div className="dropdown__simple">
                    {services?.map((svc) => (
                      <Link key={svc.id} to={`/services#${svc.id}`} className="dropdown__link">
                        {svc.category}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
            <li
              className="has-dropdown"
              onMouseEnter={() => setTaxLawsOpen(true)}
              onMouseLeave={() => {
                setTaxLawsOpen(false);
                setActsOpen(false);
                setRulesOpen(false);
              }}
            >
              <span>
                Direct Laws <span className="arrow">▾</span>
              </span>
              {taxLawsOpen && (
                <div className="dropdown dropdown--cascading">
                  <div className="dropdown__simple">
                    <div
                      className="dropdown__link dropdown__link--parent"
                      onMouseEnter={() => {
                        setActsOpen(true);
                        setRulesOpen(false);
                      }}
                    >
                      Acts <span className="arrow-right">›</span>
                      {actsOpen && (
                        <div className="dropdown__submenu">
                          <a
                            href="https://www.incometaxindia.gov.in/income-tax-act-20251"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Income-tax Act 2025 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/income-tax-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Income-tax Act 1961 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/black-money-undisclosed-foreign-income-and-assets-and-imposition-of-tax-act-2015"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Black Money (Undisclosed Foreign Income and Assets) and Imposition of Tax Act, 2015 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/prohibition-of-benami-property-transactions-act-1988"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Prohibition of Benami Property Transactions Act, 1988 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/all-acts"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            All Acts <span className="external-link-icon">↗</span>
                          </a>
                        </div>
                      )}
                    </div>
                    <div
                      className="dropdown__link dropdown__link--parent"
                      onMouseEnter={() => {
                        setRulesOpen(true);
                        setActsOpen(false);
                      }}
                    >
                      Rules <span className="arrow-right">›</span>
                      {rulesOpen && (
                        <div className="dropdown__submenu">
                          <a
                            href="https://www.incometaxindia.gov.in/income-tax-rule-2026"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Income-tax Rules, 2026 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/income-tax-rules"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Income Tax Rules, 1962 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/black-money-undisclosed-foreign-income-and-assets-and-imposition-of-tax-rules-2015"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Black Money (Undisclosed Foreign Income and Assets) and Imposition of Tax Rules, 2015 <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://www.incometaxindia.gov.in/all-rules"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            All Rules <span className="external-link-icon">↗</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li
              className="has-dropdown"
              onMouseEnter={() => setIndirectLawsOpen(true)}
              onMouseLeave={() => {
                setIndirectLawsOpen(false);
                setIndirectActsOpen(false);
                setIndirectRulesOpen(false);
              }}
            >
              <span>
                Indirect Laws <span className="arrow">▾</span>
              </span>
              {indirectLawsOpen && (
                <div className="dropdown dropdown--cascading">
                  <div className="dropdown__simple">
                    <div
                      className="dropdown__link dropdown__link--parent"
                      onMouseEnter={() => {
                        setIndirectActsOpen(true);
                        setIndirectRulesOpen(false);
                      }}
                    >
                      Acts <span className="arrow-right">›</span>
                      {indirectActsOpen && (
                        <div className="dropdown__submenu">
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            GST Act <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Customs Act <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Central Excise Act <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Service Tax Act <span className="external-link-icon">↗</span>
                          </a>
                        </div>
                      )}
                    </div>
                    <div
                      className="dropdown__link dropdown__link--parent"
                      onMouseEnter={() => {
                        setIndirectRulesOpen(true);
                        setIndirectActsOpen(false);
                      }}
                    >
                      Rules <span className="arrow-right">›</span>
                      {indirectRulesOpen && (
                        <div className="dropdown__submenu">
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            GST Rules <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Customs Rules <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Central Excise Rules <span className="external-link-icon">↗</span>
                          </a>
                          <a
                            href="https://taxinformation.cbic.gov.in/content-page/explore-act"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__link"
                          >
                            Service Tax Rules <span className="external-link-icon">↗</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li>
              <a
                href="https://www.labour.gov.in/offerings/schemes-and-services/details/labour-codes-gzNzQzMtQWa"
                target="_blank"
                rel="noopener noreferrer"
              >
                Labour Code
              </a>
            </li>
            <li><Link to="/career" className={isActive('/career') ? 'active' : ''}>Career</Link></li>
            <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact Us</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
