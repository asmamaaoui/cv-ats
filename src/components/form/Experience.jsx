import React from 'react';
import { useCV } from '../../context/CVContext';

export default function Experience() {
  const { cv, addExperience, updateExperience, removeExperience } = useCV();

  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">4</div>
        <span className="section-title">Expérience professionnelle</span>
      </div>

      {cv.experience.map((exp) => (
        <div key={exp.id} className="entry-card">
          {cv.experience.length > 1 && (
            <button className="card-remove-btn" onClick={() => removeExperience(exp.id)}>✕</button>
          )}
          <div className="form-row">
            <div className="form-group">
              <label>Poste occupé</label>
              <input value={exp.position} onChange={(e) => updateExperience(exp.id, 'position', e.target.value)} placeholder="Développeur Frontend" />
            </div>
            <div className="form-group">
              <label>Entreprise</label>
              <input value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} placeholder="Google, Startup X..." />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Date de début</label>
              <input type="month" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Date de fin</label>
              <input type="month" value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label>Description des missions</label>
            <textarea value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} placeholder="- Développé une application React..." style={{ minHeight: 100 }} />
          </div>
        </div>
      ))}

      <button className="add-btn" onClick={addExperience}>➕ Ajouter une autre expérience</button>
    </div>
  );
}