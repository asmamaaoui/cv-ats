import React, { useState, useRef, useEffect } from 'react';
import { FiUser, FiFileText, FiLogOut } from 'react-icons/fi';
import Footer from './Footer';
import Features from './Features';
import ATSComparison from './ATSComparison';
import { useAuth } from '../../context/AuthContext';
import '../../styles/landing.css';

export default function Hero({ onStart, onLogin, onAccount, onMyCV }) {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // نغلق الـ dropdown لما ينقر برا
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // نستخرجوا أول حرف من الاسم والنقب
  const getInitials = () => {
    if (!user) return '';
    const name = user.displayName || user.email || '';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name[0]?.toUpperCase() || '?';
  };

  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="nav-logo">CV<span>ATS</span></div>
        <div className="nav-right">
          <span className="nav-badge">100% Gratuit</span>

          {user ? (
            <div className="nav-avatar-wrapper" ref={dropdownRef}>
              <button
                className="nav-avatar"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {getInitials()}
              </button>

              {dropdownOpen && (
                <div className="nav-dropdown">
                  <div className="nav-dropdown-header">
                    <div className="nav-dropdown-name">
                      {user.displayName || user.email}
                    </div>
                    <div className="nav-dropdown-email">{user.email}</div>
                  </div>
                  <div className="nav-dropdown-divider" />
                    <button className="nav-dropdown-item" onClick={() => { onAccount(); setDropdownOpen(false); }}>
  <FiUser size={15} /> Mon compte
</button>
<button className="nav-dropdown-item" onClick={() => { onMyCV(); setDropdownOpen(false); }}>
  <FiFileText size={15} /> Mes CVs
</button>
<div className="nav-dropdown-divider" />
<button
  className="nav-dropdown-item nav-dropdown-logout"
  onClick={() => { logout(); setDropdownOpen(false); }}
>
  <FiLogOut size={15} /> Déconnexion
</button>
                </div>
              )}
            </div>
          ) : (
            <button className="nav-login-btn" onClick={onLogin}>
              Connexion
            </button>
          )}
        </div>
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
        <p className="hero-note">Aucune inscription requise · Téléchargement PDF gratuit</p>
      </section>

      <Features />
      <ATSComparison />
      <Footer />
    </div>
  );
}