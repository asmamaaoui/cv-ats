import React from 'react';
import { useCV } from '../../context/CVContext';

export default function Education() {
  const { cv, addEducation, updateEducation, removeEducation } = useCV();

  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">3</div>
        <span className="section-title">Formation</span>
      </div>

      {cv.education.map((edu) => (
        <div key={edu.id} className="entry-card">
          {cv.education.length > 1 && (
            <button className="card-remove-btn" onClick={() => removeEducation(edu.id)}>✕</button>
          )}
          <div className="form-row">
            <div className="form-group">
              <label>Établissement</label>
              <input value={edu.institution} onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)} placeholder="Université de Paris" />
            </div>
            <div className="form-group">
              <label>Diplôme</label>
              <input value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} placeholder="Master, Licence..." />
            </div>
          </div>
          <div className="form-group">
            <label>Domaine d'étude</label>
            <input value={edu.field} onChange={(e) => updateEducation(edu.id, 'field', e.target.value)} placeholder="Informatique, Finance..." />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Date de début</label>
              <input type="month" value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Date de fin</label>
              <input type="month" value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label>Description (optionnel)</label>
            <textarea value={edu.description} onChange={(e) => updateEducation(edu.id, 'description', e.target.value)} placeholder="Projets notables, mentions..." />
          </div>
        </div>
      ))}

      <button className="add-btn" onClick={addEducation}>➕ Ajouter une autre formation</button>
    </div>
  );
}