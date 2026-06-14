import React, { useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { useCV } from '../../context/CVContext';
import PersonalInfo from './PersonalInfo';
import ProfileSummary from './ProfileSummary';
import Education from './Education';
import Experience from './Experience';
import Skills from './Skills';
import Languages from './Languages';
import Certifications from './Certifications';
import CVPreview from '../preview/CVPreview';
import '../../styles/form.css';


export default function FormContainer({ onBack }) {
  const { cv, saving, saved } = useCV();

  const previewRef = useRef();

  const handleDownload = () => {
  const name = cv.personalInfo.fullName.trim().replace(/\s+/g, '-') || 'Mon-CV';
  const element = previewRef.current;

  const originalBoxShadow = element.style.boxShadow;
  const originalBorderRadius = element.style.borderRadius;
  element.style.boxShadow = 'none';
  element.style.borderRadius = '0';

  const options = {
    margin: [15, 0, 15, 0],
    filename: `CV-${name}.pdf`,
    image: { type: 'jpeg', quality: 1 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      scrollX: -window.scrollX,
      scrollY: -window.scrollY,
      windowWidth: document.documentElement.scrollWidth,
      allowTaint: true,
      letterRendering: true,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy'],
    },
  };

  html2pdf()
    .set(options)
    .from(element)
    .save()
    .then(() => {
      element.style.boxShadow = originalBoxShadow;
      element.style.borderRadius = originalBorderRadius;
    });
};

  return (
    <div className="create-page">
      <header className="create-header">
        <button className="back-btn" onClick={onBack}>← Retour</button>
        <div className="header-center">
          <span className="header-title">Générateur de CV ATS</span>
          {saving && <span className="save-indicator saving">⏳ Enregistrement...</span>}
          {saved  && <span className="save-indicator saved">✅ Sauvegardé</span>}
        </div>
        <button className="download-btn" onClick={handleDownload}>
          ↓ Télécharger PDF
        </button>
      </header>

      <div className="create-body">
        <div className="form-panel">
          <PersonalInfo />
          <ProfileSummary />
          <Education />
          <Experience />
          <Skills />
          <Languages />
          <Certifications />
        </div>

        <div className="preview-panel">
          <CVPreview ref={previewRef} />
        </div>
      </div>
    </div>
  );
}