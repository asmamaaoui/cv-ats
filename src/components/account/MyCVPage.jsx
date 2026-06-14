import React, { useEffect, useState } from 'react';
import { FiArrowLeft, FiEdit2, FiDownload, FiFileText, FiClock } from 'react-icons/fi';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import '../../styles/mycv.css';

export default function MyCVPage({ onBack, onEdit }) {
  const { user } = useAuth();
  const [cvData, setCVData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const loadCV = async () => {
      try {
        const docRef  = doc(db, 'users', user.uid, 'cvs', 'main');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setCVData(docSnap.data());
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadCV();
  }, [user]);

  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: '2-digit', month: 'long', year: 'numeric',
    });
  };

  const formatMonth = (d) => {
    if (!d) return '';
    const [y, m] = d.split('-');
    const months = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
    return `${months[parseInt(m,10)-1]} ${y}`;
  };

  return (
    <div className="mycv-page">

      {/* Header */}
      <div className="mycv-header">
        <button className="mycv-back" onClick={onBack}>
          <FiArrowLeft size={18} /> Retour
        </button>
        <div className="mycv-header-logo">CV<span>ATS</span></div>
      </div>

      <div className="mycv-container">

        {loading ? (
          <div className="mycv-loading">Chargement de votre CV...</div>
        ) : !cvData ? (
          <div className="mycv-empty">
            <FiFileText size={48} />
            <h2>Aucun CV sauvegardé</h2>
            <p>Créez votre premier CV et il apparaîtra ici.</p>
            <button className="mycv-create-btn" onClick={onEdit}>
              <FiEdit2 size={16} /> Créer mon CV
            </button>
          </div>
        ) : (
          <>
            {/* Top card */}
            <div className="mycv-top-card">
              <div className="mycv-top-info">
                <div className="mycv-avatar">
                  {cvData.personalInfo?.fullName?.[0]?.toUpperCase() || '?'}
                </div>
                <div>
                  <div className="mycv-name">{cvData.personalInfo?.fullName || '—'}</div>
                  <div className="mycv-title">{cvData.personalInfo?.title || '—'}</div>
                  <div className="mycv-updated">
                    <FiClock size={12} />
                    Dernière modification : {formatDate(cvData.updatedAt)}
                  </div>
                </div>
              </div>
              <div className="mycv-actions">
                <button className="mycv-edit-btn" onClick={onEdit}>
                  <FiEdit2 size={16} /> Modifier
                </button>
                <button className="mycv-download-btn" onClick={onEdit}>
                  <FiDownload size={16} /> Télécharger PDF
                </button>
              </div>
            </div>

            {/* Informations personnelles */}
            <div className="mycv-card">
              <h3 className="mycv-card-title">Informations personnelles</h3>
              <div className="mycv-grid">
                <div className="mycv-field">
                  <span className="mycv-label">Email</span>
                  <span className="mycv-value">{cvData.personalInfo?.email || '—'}</span>
                </div>
                <div className="mycv-field">
                  <span className="mycv-label">Téléphone</span>
                  <span className="mycv-value">{cvData.personalInfo?.phone || '—'}</span>
                </div>
                <div className="mycv-field">
                  <span className="mycv-label">Localisation</span>
                  <span className="mycv-value">{cvData.personalInfo?.location || '—'}</span>
                </div>
                <div className="mycv-field">
                  <span className="mycv-label">LinkedIn</span>
                  <span className="mycv-value">{cvData.personalInfo?.linkedin || '—'}</span>
                </div>
              </div>
            </div>

            {/* Profil */}
            {cvData.profile && (
              <div className="mycv-card">
                <h3 className="mycv-card-title">Profil</h3>
                <p className="mycv-text">{cvData.profile}</p>
              </div>
            )}

            {/* Expérience */}
            {cvData.experience?.some(e => e.position) && (
              <div className="mycv-card">
                <h3 className="mycv-card-title">Expérience professionnelle</h3>
                {cvData.experience.filter(e => e.position).map(exp => (
                  <div key={exp.id} className="mycv-entry">
                    <div className="mycv-entry-header">
                      <div>
                        <div className="mycv-entry-main">{exp.position}</div>
                        <div className="mycv-entry-sub">{exp.company}</div>
                      </div>
                      <div className="mycv-entry-date">
                        {formatMonth(exp.startDate)}{exp.startDate && exp.endDate ? ' – ' : ''}{formatMonth(exp.endDate)}
                      </div>
                    </div>
                    {exp.description && <p className="mycv-entry-desc">{exp.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* Formation */}
            {cvData.education?.some(e => e.institution) && (
              <div className="mycv-card">
                <h3 className="mycv-card-title">Formation</h3>
                {cvData.education.filter(e => e.institution).map(edu => (
                  <div key={edu.id} className="mycv-entry">
                    <div className="mycv-entry-header">
                      <div>
                        <div className="mycv-entry-main">{edu.degree}{edu.field ? ` — ${edu.field}` : ''}</div>
                        <div className="mycv-entry-sub">{edu.institution}</div>
                      </div>
                      <div className="mycv-entry-date">
                        {formatMonth(edu.startDate)}{edu.startDate && edu.endDate ? ' – ' : ''}{formatMonth(edu.endDate)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Compétences */}
            {cvData.skills?.length > 0 && (
              <div className="mycv-card">
                <h3 className="mycv-card-title">Compétences</h3>
                <div className="mycv-tags">
                  {cvData.skills.map(s => (
                    <span key={s} className="mycv-tag">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Langues */}
            {cvData.languages?.some(l => l.name) && (
              <div className="mycv-card">
                <h3 className="mycv-card-title">Langues</h3>
                <div className="mycv-grid">
                  {cvData.languages.filter(l => l.name).map(lang => (
                    <div key={lang.id} className="mycv-field">
                      <span className="mycv-label">{lang.name}</span>
                      <span className="mycv-value">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {cvData.certifications?.some(c => c.name) && (
              <div className="mycv-card">
                <h3 className="mycv-card-title">Certifications</h3>
                {cvData.certifications.filter(c => c.name).map(cert => (
                  <div key={cert.id} className="mycv-entry">
                    <div className="mycv-entry-header">
                      <div>
                        <div className="mycv-entry-main">{cert.name}</div>
                        <div className="mycv-entry-sub">{cert.organization}</div>
                      </div>
                      <div className="mycv-entry-date">{formatMonth(cert.date)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}