import React, { useState } from 'react';
import { submitEnquiry } from '../api';
import './Career.css';

export default function Career({ content }) {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', subject: 'Career Enquiry', message: '', position: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await submitEnquiry({
        ...form,
        subject: `Career Application: ${form.position || 'General'}`,
        message: `Position: ${form.position}\n\n${form.message}`
      });
      if (res.success) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
    setLoading(false);
  };

  return (
    <main className="career-page page-wrapper">
      <section className="page-hero">
        <div className="container">
          <p className="section-subtitle">Join Our Team</p>
          <h1 className="page-hero__title">Career</h1>
          <p className="page-hero__breadcrumb">Home / Career</p>
        </div>
      </section>

      <section className="section">
        <div className="container career__intro">
          <div>
            <p className="section-subtitle">Opportunities</p>
            <h2 className="section-title">Build Your Career With Us</h2>
            <div className="divider" />
            <p className="section-desc">{content?.careerText}</p>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section" style={{ background: 'var(--off-white)', paddingTop: 0 }}>
        <div className="container">
          <h3 className="openings-title">Current Openings</h3>
          <div className="openings__grid">
            {content?.careerOpenings?.map((job, i) => (
              <div key={i} className="job-card">
                <div className="job-card__header">
                  <h4>{job.title}</h4>
                  <div className="job-card__tags">
                    <span className="tag">{job.type}</span>
                    <span className="tag tag--loc">📍 {job.location}</span>
                  </div>
                </div>
                <p>{job.description}</p>
                <button
                  className="btn btn-outline job-card__apply"
                  onClick={() => setForm(f => ({ ...f, position: job.title }))}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section className="section">
        <div className="container career__apply">
          <div className="career__apply-info">
            <p className="section-subtitle">Apply Now</p>
            <h2 className="section-title">Send Your Application</h2>
            <div className="divider" />
            <p className="section-desc">Fill in your details and we'll get back to you within 2-3 business days.</p>
            <div className="career__perks">
              {['Competitive Compensation', 'Learning & Development', 'Professional Growth', 'Collaborative Culture'].map((p, i) => (
                <div key={i} className="perk">✓ {p}</div>
              ))}
            </div>
          </div>
          <div className="career__form-wrap">
            {status === 'success' ? (
              <div className="form-success">
                <div className="form-success__icon">✓</div>
                <h3>Application Submitted!</h3>
                <p>Thank you for your interest. We'll review your application and get back to you shortly.</p>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Mobile No. *</label>
                    <input name="mobile" value={form.mobile} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="form-group">
                    <label>Applying For</label>
                    <input name="position" value={form.position} onChange={handleChange} placeholder="Position name" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Cover Letter / Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell us about yourself, your experience, and why you want to join us..." />
                </div>
                {status === 'error' && <p className="form-error">Something went wrong. Please try again.</p>}
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
