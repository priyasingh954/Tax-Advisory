import React, { useState } from 'react';
import { submitEnquiry } from '../api';
import './Contact.css';

export default function Contact({ content }) {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await submitEnquiry(form);
      if (res.success) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
    setLoading(false);
  };

  return (
    <main className="contact-page page-wrapper">
      <section className="page-hero">
        <div className="container">
          <p className="section-subtitle">Get In Touch</p>
          <h1 className="page-hero__title">Contact Us</h1>
          <p className="page-hero__breadcrumb">Home / Contact Us</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact__layout">
          {/* Info */}
          <div className="contact__info">
            <p className="section-subtitle">Reach Us</p>
            <h2 className="section-title">Let's Talk</h2>
            <div className="divider" />
            <p className="section-desc" style={{ marginBottom: 40 }}>
              Have a question or need expert advisory? Fill in the form and we'll get back to you promptly.
            </p>

            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-icon">📍</div>
                <div>
                  <h4>Office Address</h4>
                  <p>{content?.address}</p>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-icon">📞</div>
                <div>
                  <h4>Phone / WhatsApp</h4>
                  <a href={`tel:${content?.phone}`}>{content?.phone}</a>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-icon">✉</div>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${content?.email}`}>{content?.email}</a>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-icon">⏰</div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon–Sat: 9:30 AM – 6:30 PM</p>
                </div>
              </div>
            </div>

            <div className="contact__social">
              {content?.socialLinks?.linkedin && <a href={content.socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
              {content?.socialLinks?.twitter && <a href={content.socialLinks.twitter} target="_blank" rel="noreferrer">Twitter / X</a>}
              {content?.socialLinks?.instagram && <a href={content.socialLinks.instagram} target="_blank" rel="noreferrer">Instagram</a>}
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrap">
            <div className="contact__form-header">
              <h3>Send an Enquiry</h3>
              <p>All fields are required. We respond within 24 hours.</p>
            </div>

            {status === 'success' ? (
              <div className="form-success">
                <div className="form-success__icon">✓</div>
                <h3>Enquiry Received!</h3>
                <p>Thank you for reaching out. We'll contact you within 24 hours.</p>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input name="mobile" value={form.mobile} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <select name="subject" value={form.subject} onChange={handleChange} required>
                    <option value="">Select a subject</option>
                    <option>Income Tax Filing</option>
                    <option>GST Compliance</option>
                    <option>Company Registration</option>
                    <option>Tax Litigation</option>
                    <option>Audit & Assurance</option>
                    <option>Transfer Pricing</option>
                    <option>NRI Taxation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Describe your requirement in brief..." />
                </div>
                {status === 'error' && (
                  <p className="form-error">Could not submit. Please try again or call us directly.</p>
                )}
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                  {loading ? 'Sending...' : 'Send Enquiry →'}
                </button>
                <p className="form-note">By submitting, you agree to be contacted by our team via email or WhatsApp.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
