import React from 'react';
import goodCV from '../../assets/ats.png';
import badCV from '../../assets/nonats.png';
import '../../styles/landing.css';

export default function ATSComparison() {
  return (
    <section className="ats-comparison">
      <p className="ats-comparison-subtitle">
        Un bon CV ATS, c'est simple : une seule colonne, pas de graphiques, du texte pur.
        Voici la différence entre un CV accepté et un CV rejeté automatiquement.
      </p>

      <div className="ats-images">
        <div className="ats-image-card ats-image-good">
          <div className="ats-image-badge ats-badge-good">✓ ATS PASSED</div>
          <img src={goodCV} alt="Bon CV ATS" />
        </div>

        <div className="ats-image-card ats-image-bad">
          <div className="ats-image-badge ats-badge-bad">✕ ATS FAILED</div>
          <img src={badCV} alt="Mauvais CV ATS" />
        </div>
      </div>
    </section>
  );
}