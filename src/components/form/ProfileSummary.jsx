import React from 'react';
import { useCV } from '../../context/CVContext';

export default function ProfileSummary() {
  const { cv, updateProfile } = useCV();
  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">2</div>
        <span className="section-title">Profil professionnel</span>
      </div>
      <textarea
        value={cv.profile}
        onChange={(e) => updateProfile(e.target.value)}
        placeholder="Décrivez votre profil en quelques lignes. Exemple : Étudiant en informatique passionné par le développement web avec une expérience dans la création d'applications modernes."
        style={{ minHeight: 110 }}
      />
    </div>
  );
}