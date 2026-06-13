import React from 'react';
import Footer from './Footer';
import Features from './Features';
import '../../styles/landing.css';

export default function Hero({ onStart }) {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="nav-logo">CV<span>ATS</span></div>
        <span className="nav-badge">100% Gratuit</span>
      </nav>

      <section className="hero">
        <div className="hero-eyebrow">✦ Optimisé pour les recruteurs</div>
        <h1 className="hero-title">
          Créez un CV <span>ATS-Friendly</span><br />
          gratuitement en moins de 3 minutes.
        </h1>
        <p className="hero-subtitle">
          Un modèle simple, professionnel et optimisé pour les systèmes de recrutement ATS.
        </p>
        <button className="btn-primary" onClick={onStart}>
          Créer mon CV gratuitement →
        </button>
        <p className="hero-note">Aucune inscription requise - Téléchargement PDF gratuit</p>
      </section>
      <Features/>
      <Footer />
    </div>
  );
}