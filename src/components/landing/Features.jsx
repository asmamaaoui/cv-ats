import React from 'react';
import ATSComparison from '../landing/ATSComparison'

const items = [
  { icon: '✓', name: 'Compatible ATS', desc: 'Format texte pur, lisible par tous les systèmes.' },
  { icon: '◈', name: 'Modèle professionnel', desc: 'Design épuré apprécié par les recruteurs.' },
  { icon: '↓', name: 'Téléchargement PDF', desc: 'Exportez votre CV en un clic.' },
  { icon: '◎', name: 'Gratuit & sans compte', desc: 'Aucune inscription, aucun paiement.' },
];

export default function Features() {
  return (
    <section className="features">
      <h2 className="features-title">Pourquoi choisir CVATS ?</h2>
      <div className="features-grid">
        {items.map(item => (
          <div key={item.name} className="feature-card">
            <div className="feature-icon">{item.icon}</div>
            <div className="feature-name">{item.name}</div>
            <div className="feature-desc">{item.desc}</div>
          </div>
        ))}
      </div>
      <ATSComparison/>
    </section>
  );
}