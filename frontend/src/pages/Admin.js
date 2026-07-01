import React, { useState, useEffect } from 'react';
import { adminLogin, fetchContent, fetchServices, updateContent, updateServices } from '../api';
import './Admin.css';

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [content, setContent] = useState(null);
  const [services, setServices] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (token) {
      fetchContent().then(setContent);
      fetchServices().then(setServices);
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await adminLogin(loginForm.username, loginForm.password);
    if (res.success) {
      localStorage.setItem('adminToken', res.token);
      setToken(res.token);
    } else {
      setLoginError('Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
  };

  const saveContent = async () => {
    setSaving(true);
    await updateContent(content, token);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const saveServices = async () => {
    setSaving(true);
    await updateServices(services, token);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateField = (path, value) => {
    const parts = path.split('.');
    setContent(prev => {
      const updated = { ...prev };
      let obj = updated;
      for (let i = 0; i < parts.length - 1; i++) {
        obj[parts[i]] = { ...obj[parts[i]] };
        obj = obj[parts[i]];
      }
      obj[parts[parts.length - 1]] = value;
      return updated;
    });
  };

  const updateStat = (i, key, val) => {
    setContent(prev => {
      const stats = [...prev.stats];
      stats[i] = { ...stats[i], [key]: val };
      return { ...prev, stats };
    });
  };

  const updateWhyUs = (i, key, val) => {
    setContent(prev => {
      const whyUs = [...prev.whyUs];
      whyUs[i] = { ...whyUs[i], [key]: val };
      return { ...prev, whyUs };
    });
  };

  const updateTestimonial = (i, key, val) => {
    setContent(prev => {
      const testimonials = [...prev.testimonials];
      testimonials[i] = { ...testimonials[i], [key]: val };
      return { ...prev, testimonials };
    });
  };

  const addTestimonial = () => {
    setContent(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, { name: 'New Client', text: 'Testimonial text here.' }]
    }));
  };

  const removeTestimonial = (i) => {
    setContent(prev => ({ ...prev, testimonials: prev.testimonials.filter((_, idx) => idx !== i) }));
  };

  const updateCareerOpening = (i, key, val) => {
    setContent(prev => {
      const careerOpenings = [...prev.careerOpenings];
      careerOpenings[i] = { ...careerOpenings[i], [key]: val };
      return { ...prev, careerOpenings };
    });
  };

  const addCareerOpening = () => {
    setContent(prev => ({
      ...prev,
      careerOpenings: [...prev.careerOpenings, { title: 'New Position', type: 'Full Time', location: 'Delhi', description: 'Description here.' }]
    }));
  };

  const removeCareerOpening = (i) => {
    setContent(prev => ({ ...prev, careerOpenings: prev.careerOpenings.filter((_, idx) => idx !== i) }));
  };

  const updateService = (si, field, val) => {
    setServices(prev => prev.map((s, i) => i === si ? { ...s, [field]: val } : s));
  };

  const updateServiceItem = (si, ii, val) => {
    setServices(prev => prev.map((s, i) => {
      if (i !== si) return s;
      const items = [...s.items];
      items[ii] = val;
      return { ...s, items };
    }));
  };

  const addServiceItem = (si) => {
    setServices(prev => prev.map((s, i) => i === si ? { ...s, items: [...s.items, 'New Service'] } : s));
  };

  const removeServiceItem = (si, ii) => {
    setServices(prev => prev.map((s, i) => i === si ? { ...s, items: s.items.filter((_, idx) => idx !== ii) } : s));
  };

  const addService = () => {
    setServices(prev => [...prev, {
      id: `service-${Date.now()}`,
      category: 'New Service Category',
      icon: '📌',
      items: ['Service 1', 'Service 2']
    }]);
  };

  const removeService = (si) => {
    setServices(prev => prev.filter((_, i) => i !== si));
  };

  if (!token) {
    return (
      <div className="admin-login">
        <div className="admin-login__card">
          <div className="admin-login__logo">Admin Panel</div>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input value={loginForm.username} onChange={e => setLoginForm(f => ({ ...f, username: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={loginForm.password} onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))} required />
            </div>
            {loginError && <p className="form-error">{loginError}</p>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  if (!content) return <div className="admin-loading">Loading...</div>;

  const tabs = [
    { id: 'general', label: '🏠 General' },
    { id: 'about', label: '👤 About / Founder' },
    { id: 'testimonials', label: '💬 Testimonials' },
    { id: 'career', label: '💼 Career' },
    { id: 'services', label: '⚙️ Services' },
  ];

  return (
    <div className="admin-panel">
      <div className="admin-sidebar">
        <div className="admin-sidebar__logo">Admin Panel</div>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`admin-sidebar__tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
        <button className="admin-sidebar__logout" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-content">
        <div className="admin-header">
          <h2>{tabs.find(t => t.id === activeTab)?.label}</h2>
          <div className="admin-header__actions">
            {saved && <span className="admin-saved">✓ Saved</span>}
            <button
              className="btn btn-primary"
              onClick={activeTab === 'services' ? saveServices : saveContent}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="admin-body">
          {activeTab === 'general' && (
            <div className="admin-section">
              <h3>Company Info</h3>
              <div className="admin-form-grid">
                <Field label="Company Name" value={content.companyName} onChange={v => updateField('companyName', v)} />
                <Field label="Tagline" value={content.tagline} onChange={v => updateField('tagline', v)} />
                <Field label="Hero Title" value={content.heroTitle} onChange={v => updateField('heroTitle', v)} />
                <Field label="Hero Subtitle" value={content.heroSubtitle} onChange={v => updateField('heroSubtitle', v)} />
                <Field label="Phone" value={content.phone} onChange={v => updateField('phone', v)} />
                <Field label="Email" value={content.email} onChange={v => updateField('email', v)} />
                <Field label="Address" value={content.address} onChange={v => updateField('address', v)} textarea />
              </div>

              <h3 style={{ marginTop: 40 }}>Social Links</h3>
              <div className="admin-form-grid">
                <Field label="LinkedIn URL" value={content.socialLinks?.linkedin} onChange={v => updateField('socialLinks.linkedin', v)} />
                <Field label="Twitter URL" value={content.socialLinks?.twitter} onChange={v => updateField('socialLinks.twitter', v)} />
                <Field label="Facebook URL" value={content.socialLinks?.facebook} onChange={v => updateField('socialLinks.facebook', v)} />
                <Field label="Instagram URL" value={content.socialLinks?.instagram} onChange={v => updateField('socialLinks.instagram', v)} />
              </div>

              <h3 style={{ marginTop: 40 }}>Stats</h3>
              {content.stats?.map((stat, i) => (
                <div key={i} className="admin-row">
                  <Field label="Value" value={stat.value} onChange={v => updateStat(i, 'value', v)} inline />
                  <Field label="Label" value={stat.label} onChange={v => updateStat(i, 'label', v)} inline />
                </div>
              ))}

              <h3 style={{ marginTop: 40 }}>Why Us Points</h3>
              {content.whyUs?.map((item, i) => (
                <div key={i} className="admin-row">
                  <Field label="Icon (emoji)" value={item.icon} onChange={v => updateWhyUs(i, 'icon', v)} inline small />
                  <Field label="Title" value={item.title} onChange={v => updateWhyUs(i, 'title', v)} inline />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="admin-section">
              <h3>About Section</h3>
              <div className="admin-form-grid">
                <Field label="About Title" value={content.aboutTitle} onChange={v => updateField('aboutTitle', v)} />
                <Field label="About Text (Paragraph 1)" value={content.aboutText} onChange={v => updateField('aboutText', v)} textarea />
                <Field label="About Text (Paragraph 2)" value={content.aboutText2} onChange={v => updateField('aboutText2', v)} textarea />
              </div>

              <h3 style={{ marginTop: 40 }}>Founder</h3>
              <div className="admin-form-grid">
                <Field label="Founder Name" value={content.founderName} onChange={v => updateField('founderName', v)} />
                <Field label="Qualification" value={content.founderQualification} onChange={v => updateField('founderQualification', v)} />
                <Field label="Bio" value={content.founderBio} onChange={v => updateField('founderBio', v)} textarea />
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="admin-section">
              <h3>Testimonials</h3>
              {content.testimonials?.map((t, i) => (
                <div key={i} className="admin-card">
                  <div className="admin-card__header">
                    <span>Testimonial #{i + 1}</span>
                    <button className="admin-remove" onClick={() => removeTestimonial(i)}>✕ Remove</button>
                  </div>
                  <Field label="Client Name" value={t.name} onChange={v => updateTestimonial(i, 'name', v)} />
                  <Field label="Testimonial Text" value={t.text} onChange={v => updateTestimonial(i, 'text', v)} textarea />
                </div>
              ))}
              <button className="admin-add-btn" onClick={addTestimonial}>+ Add Testimonial</button>
            </div>
          )}

          {activeTab === 'career' && (
            <div className="admin-section">
              <h3>Career Page Text</h3>
              <Field label="Career Introduction Text" value={content.careerText} onChange={v => updateField('careerText', v)} textarea />

              <h3 style={{ marginTop: 40 }}>Job Openings</h3>
              {content.careerOpenings?.map((job, i) => (
                <div key={i} className="admin-card">
                  <div className="admin-card__header">
                    <span>{job.title}</span>
                    <button className="admin-remove" onClick={() => removeCareerOpening(i)}>✕ Remove</button>
                  </div>
                  <div className="admin-form-grid">
                    <Field label="Job Title" value={job.title} onChange={v => updateCareerOpening(i, 'title', v)} />
                    <Field label="Type (Full Time / Part Time)" value={job.type} onChange={v => updateCareerOpening(i, 'type', v)} />
                    <Field label="Location" value={job.location} onChange={v => updateCareerOpening(i, 'location', v)} />
                    <Field label="Description" value={job.description} onChange={v => updateCareerOpening(i, 'description', v)} textarea />
                  </div>
                </div>
              ))}
              <button className="admin-add-btn" onClick={addCareerOpening}>+ Add Job Opening</button>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="admin-section">
              <h3>Services</h3>
              {services.map((svc, si) => (
                <div key={svc.id} className="admin-card">
                  <div className="admin-card__header">
                    <span>{svc.icon} {svc.category}</span>
                    <button className="admin-remove" onClick={() => removeService(si)}>✕ Remove Category</button>
                  </div>
                  <div className="admin-form-grid" style={{ marginBottom: 16 }}>
                    <Field label="Icon (emoji)" value={svc.icon} onChange={v => updateService(si, 'icon', v)} small />
                    <Field label="Category Name" value={svc.category} onChange={v => updateService(si, 'category', v)} />
                  </div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12, letterSpacing: 1 }}>Services Under This Category</h4>
                  {svc.items?.map((item, ii) => (
                    <div key={ii} className="admin-service-item">
                      <input
                        value={item}
                        onChange={e => updateServiceItem(si, ii, e.target.value)}
                        style={{ flex: 1 }}
                      />
                      <button className="admin-remove-small" onClick={() => removeServiceItem(si, ii)}>✕</button>
                    </div>
                  ))}
                  <button className="admin-add-btn-small" onClick={() => addServiceItem(si)}>+ Add Service</button>
                </div>
              ))}
              <button className="admin-add-btn" onClick={addService}>+ Add Service Category</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, textarea, inline, small }) {
  return (
    <div className={`form-group ${inline ? 'form-group--inline' : ''}`}>
      <label>{label}</label>
      {textarea ? (
        <textarea value={value || ''} onChange={e => onChange(e.target.value)} rows={4} />
      ) : (
        <input value={value || ''} onChange={e => onChange(e.target.value)} style={small ? { maxWidth: 100 } : {}} />
      )}
    </div>
  );
}
