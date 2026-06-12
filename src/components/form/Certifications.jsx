import React from 'react';
import { useCV } from '../../context/CVContext';

export default function Certifications() {
  const { cv, addCertification, updateCertification, removeCertification } = useCV();

  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">7</div>
        <span className="section-title">Certifications (optionnel)</span>
      </div>

      {cv.certifications.map((cert) => (
        <div key={cert.id} className="entry-card">
          <button className="card-remove-btn" onClick={() => removeCertification(cert.id)}>✕</button>
          <div className="form-row">
            <div className="form-group">
              <label>Nom de la certification</label>
              <input value={cert.name} onChange={(e) => updateCertification(cert.id, 'name', e.target.value)} placeholder="AWS Cloud Practitioner..." />
            </div>
            <div className="form-group">
              <label>Organisme</label>
              <input value={cert.organization} onChange={(e) => updateCertification(cert.id, 'organization', e.target.value)} placeholder="Amazon, Google..." />
            </div>
          </div>
          <div className="form-group">
            <label>Date d'obtention</label>
            <input type="month" value={cert.date} onChange={(e) => updateCertification(cert.id, 'date', e.target.value)} />
          </div>
        </div>
      ))}

      <button className="add-btn" onClick={addCertification}>➕ Ajouter une certification</button>
    </div>
  );
}