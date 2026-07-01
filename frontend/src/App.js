import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import TaxLaws from './pages/TaxLaws';
import Career from './pages/Career';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { fetchContent, fetchServices } from './api';
import './pages/pages.css';

// WhatsApp floating button
function WhatsAppButton({ phone }) {
  return (
    <a
      href={`https://wa.me/${phone?.replace(/\D/g, '')}`}
      target="_blank"
      rel="noreferrer"
      style={{
        position: 'fixed',
        bottom: 28,
        right: 28,
        width: 54,
        height: 54,
        background: '#25D366',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.6rem',
        boxShadow: '0 4px 16px rgba(37,211,102,0.4)',
        zIndex: 999,
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      title="Chat on WhatsApp"
    >
      💬
    </a>
  );
}

function Layout({ content, services, children }) {
  return (
    <>
      <Navbar content={content} services={services} />
      {children}
      <Footer content={content} services={services} />
      <WhatsAppButton phone={content?.phone} />
    </>
  );
}

export default function App() {
  const [content, setContent] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchContent(), fetchServices()])
      .then(([c, s]) => { setContent(c); setServices(s); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--gold)',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '1.5rem',
        color: 'var(--gold)',
        letterSpacing: 4
      }}>
        Loading...
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/" element={
          <Layout content={content} services={services}>
            <Home content={content} services={services} />
          </Layout>
        } />
        <Route path="/about" element={
          <Layout content={content} services={services}>
            <About content={content} />
          </Layout>
        } />
        <Route path="/services" element={
          <Layout content={content} services={services}>
            <Services services={services} />
          </Layout>
        } />
        <Route path="/tax-laws" element={
          <Layout content={content} services={services}>
            <TaxLaws />
          </Layout>
        } />
        <Route path="/career" element={
          <Layout content={content} services={services}>
            <Career content={content} />
          </Layout>
        } />
        <Route path="/contact" element={
          <Layout content={content} services={services}>
            <Contact content={content} />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}
