import React, { forwardRef } from 'react';
import { useCV } from '../../context/CVContext';
import '../../styles/preview.css';

function formatDate(d) {
  if (!d) return '';
  const [y, m] = d.split('-');
  const months = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
  return `${months[parseInt(m,10)-1]} ${y}`;
}

const CVPreview = forwardRef(function CVPreview(_, ref) {
  const { cv } = useCV();
  const p = cv.personalInfo;
  const hasAnyInfo = p.fullName || p.title;

  if (!hasAnyInfo) {
    return (
      <div className="cv-preview-wrapper" ref={ref}>
        <div className="cv-empty">Commencez à remplir le formulaire pour voir votre CV ici.</div>
      </div>
    );
  }

  return (
    <div className="cv-preview-wrapper" ref={ref}>
      {/* Header */}
      {p.fullName && <div className="cv-name">{p.fullName}</div>}
      {p.title && <div className="cv-title">{p.title}</div>}

      <div className="cv-contact">
        {p.email && <span>{p.email}</span>}
        {p.phone && <span>{p.phone}</span>}
        {p.location && <span>{p.location}</span>}
        {p.linkedin && <span>{p.linkedin}</span>}
        {p.portfolio && <span>{p.portfolio}</span>}
      </div>

      <hr className="cv-divider" />

      {/* Profil */}
      {cv.profile && (
        <div className="cv-section">
          <div className="cv-section-title">Profil</div>
          <div className="cv-entry-desc">{cv.profile}</div>
        </div>
      )}

      {/* Expérience */}
      {cv.experience.some(e => e.position || e.company) && (
        <div className="cv-section">
          <div className="cv-section-title">Expérience professionnelle</div>
          {cv.experience.filter(e => e.position || e.company).map(exp => (
            <div key={exp.id} className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-main">{exp.position}</span>
                <span className="cv-entry-date">
                  {formatDate(exp.startDate)}{exp.startDate && exp.endDate ? ' – ' : ''}{formatDate(exp.endDate)}
                </span>
              </div>
              {exp.company && <div className="cv-entry-sub">{exp.company}</div>}
              {exp.description && <div className="cv-entry-desc">{exp.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Formation */}
      {cv.education.some(e => e.institution || e.degree) && (
        <div className="cv-section">
          <div className="cv-section-title">Formation</div>
          {cv.education.filter(e => e.institution || e.degree).map(edu => (
            <div key={edu.id} className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-main">{edu.degree}{edu.degree && edu.field ? ' — ' : ''}{edu.field}</span>
                <span className="cv-entry-date">
                  {formatDate(edu.startDate)}{edu.startDate && edu.endDate ? ' – ' : ''}{formatDate(edu.endDate)}
                </span>
              </div>
              {edu.institution && <div className="cv-entry-sub">{edu.institution}</div>}
              {edu.description && <div className="cv-entry-desc">{edu.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Compétences */}
      {cv.skills.length > 0 && (
        <div className="cv-section">
          <div className="cv-section-title">Compétences</div>
          <div className="cv-skills-list">
            {cv.skills.map(s => <span key={s} className="cv-skill-badge">{s}</span>)}
          </div>
        </div>
      )}

      {/* Langues */}
      {cv.languages.some(l => l.name) && (
        <div className="cv-section">
          <div className="cv-section-title">Langues</div>
          {cv.languages.filter(l => l.name).map(lang => (
            <div key={lang.id} className="cv-lang-row">
              <span>{lang.name}</span>
              <span className="cv-lang-level">{lang.level}</span>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {cv.certifications.some(c => c.name) && (
        <div className="cv-section">
          <div className="cv-section-title">Certifications</div>
          {cv.certifications.filter(c => c.name).map(cert => (
            <div key={cert.id} className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-main">{cert.name}</span>
                <span className="cv-entry-date">{formatDate(cert.date)}</span>
              </div>
              {cert.organization && <div className="cv-entry-sub">{cert.organization}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

export default CVPreview;