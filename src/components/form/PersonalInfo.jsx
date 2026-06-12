import React from 'react';
import { useCV } from '../../context/CVContext';

export default function PersonalInfo() {
  const { cv, updatePersonalInfo } = useCV();
  const p = cv.personalInfo;
  const f = (field) => (e) => updatePersonalInfo(field, e.target.value);

  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">1</div>
        <span className="section-title">Informations personnelles</span>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Nom complet</label>
          <input value={p.fullName} onChange={f('fullName')} placeholder="Jean Dupont" />
        </div>
        <div className="form-group">
          <label>Titre professionnel</label>
          <input value={p.title} onChange={f('title')} placeholder="Développeur Web" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={p.email} onChange={f('email')} placeholder="jean@email.com" />
        </div>
        <div className="form-group">
          <label>Téléphone</label>
          <input value={p.phone} onChange={f('phone')} placeholder="+33 6 00 00 00 00" />
        </div>
      </div>

      <div className="form-group">
        <label>Ville / Pays</label>
        <input value={p.location} onChange={f('location')} placeholder="Paris, France" />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>LinkedIn (optionnel)</label>
          <input value={p.linkedin} onChange={f('linkedin')} placeholder="linkedin.com/in/..." />
        </div>
        <div className="form-group">
          <label>Portfolio (optionnel)</label>
          <input value={p.portfolio} onChange={f('portfolio')} placeholder="monsite.com" />
        </div>
      </div>
    </div>
  );
}