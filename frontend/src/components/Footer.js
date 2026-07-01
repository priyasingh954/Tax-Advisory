import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer({ content, services }) {
  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand">
          <div className="footer__logo">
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
          </div>
          <p>{content?.aboutText?.slice(0, 200)}...</p>
          <div className="footer__social">
            {content?.socialLinks?.linkedin && <a href={content.socialLinks.linkedin} target="_blank" rel="noreferrer">in</a>}
            {content?.socialLinks?.twitter && <a href={content.socialLinks.twitter} target="_blank" rel="noreferrer">𝕏</a>}
            {content?.socialLinks?.facebook && <a href={content.socialLinks.facebook} target="_blank" rel="noreferrer">f</a>}
            {content?.socialLinks?.instagram && <a href={content.socialLinks.instagram} target="_blank" rel="noreferrer">ig</a>}
          </div>
        </div>

        <div className="footer__services">
          <h4>Our Services</h4>
          <ul>
            {services?.slice(0, 5).map(s => (
              <li key={s.id}><Link to={`/services#${s.id}`}>{s.category}</Link></li>
            ))}
          </ul>
          <ul>
            {services?.slice(5).map(s => (
              <li key={s.id}><Link to={`/services#${s.id}`}>{s.category}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__contact">
          <h4>Get In Touch</h4>
          <p>📍 {content?.address}</p>
          <p>📞 <a href={`tel:${content?.phone}`}>{content?.phone}</a></p>
          <p>✉ <a href={`mailto:${content?.email}`}>{content?.email}</a></p>
          <div className="footer__quick-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/career">Career</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()}{' '}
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
            . All Rights Reserved.
          </p>
          <p><a href="/admin" style={{color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem'}}>Admin</a></p>
        </div>
      </div>
    </footer>
  );
}
