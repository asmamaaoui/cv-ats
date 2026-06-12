import React from 'react';
import { useCV } from '../../context/CVContext';

const LEVELS = ['Débutant', 'Intermédiaire', 'Avancé', 'Courant'];

export default function Languages() {
  const { cv, addLanguage, updateLanguage, removeLanguage } = useCV();

  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">6</div>
        <span className="section-title">Langues</span>
      </div>

      {cv.languages.map((lang) => (
        <div key={lang.id} className="entry-card">
          {cv.languages.length > 1 && (
            <button className="card-remove-btn" onClick={() => removeLanguage(lang.id)}>✕</button>
          )}
          <div className="form-row">
            <div className="form-group">
              <label>Langue</label>
              <input value={lang.name} onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)} placeholder="Français, Anglais..." />
            </div>
            <div className="form-group">
              <label>Niveau</label>
              <select value={lang.level} onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}>
                {LEVELS.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </div>
      ))}

      <button className="add-btn" onClick={addLanguage}>➕ Ajouter une langue</button>
    </div>
  );
}