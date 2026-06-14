import React, { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiArrowLeft } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth.css';

export default function AuthPage({ mode, setMode, onClose }) {
  const { login, register, loginWithGoogle, resetPassword } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [name, setName]         = useState('');
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [loading, setLoading]   = useState(false);

  const isLogin  = mode === 'login';
  const isForgot = mode === 'forgot';

  const validate = () => {
    if (!email.trim()) return 'Email requis.';
    if (!/\S+@\S+\.\S+/.test(email)) return 'Email invalide.';
    if (!isForgot && !password.trim()) return 'Mot de passe requis.';
    if (!isForgot && password.length < 6) return 'Minimum 6 caractères.';
    if (!isLogin && !isForgot && !name.trim()) return 'Nom requis.';
    return null;
  };
  const handleSubmit = async () => {
  setError('');
  setSuccess('');
  const err = validate();
  if (err) return setError(err);

  setLoading(true);
  try {
    if (isLogin) {
      await login(email, password);
      onClose();
    } else {
      await register(name, email, password);
      onClose();
    }
  } catch (e) {
    setError(translateError(e.code));
  } finally {
    setLoading(false);
  }
};

const handleForgot = async () => {
  setError('');
  setSuccess('');
  if (!email.trim() || !/\S+@\S+\.\S+/.test(email))
    return setError('Entrez un email valide.');
  setLoading(true);
  try {
    await resetPassword(email);
    setSuccess('Lien envoyé à ' + email);
  } catch (e) {
    setError(translateError(e.code));
  } finally {
    setLoading(false);
  }
};


const handleGoogle = async () => {
  setLoading(true);
  try {
    await loginWithGoogle();
    onClose();
  } catch (e) {
    setError(translateError(e.code));
  } finally {
    setLoading(false);
  }
};

// ترجمة errors Firebase
const translateError = (code) => {
  const errors = {
    'auth/user-not-found':      'Aucun compte avec cet email.',
    'auth/wrong-password':      'Mot de passe incorrect.',
    'auth/email-already-in-use':'Cet email est déjà utilisé.',
    'auth/weak-password':       'Mot de passe trop faible.',
    'auth/invalid-email':       'Email invalide.',
    'auth/popup-closed-by-user':'Connexion annulée.',
    'auth/too-many-requests':   'Trop de tentatives. Réessayez plus tard.',
  };
  return errors[code] || 'Une erreur est survenue.';
};

  const handleKey = (e) => { if (e.key === 'Enter') handleSubmit(); };

  /* ===== MOT DE PASSE OUBLIÉ ===== */
  if (isForgot) {
    return (
      <div className="auth-page">
        <button className="auth-page-back" onClick={() => { setError(''); setSuccess(''); setMode('login'); }}>
          <FiArrowLeft size={18} /> Retour
        </button>

        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">CV<span>ATS</span></div>
            <h2 className="auth-title">Mot de passe oublié</h2>
          </div>

          <div className="auth-forgot-form">
            <p className="auth-forgot-desc">
              Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
            </p>

            <div className="auth-field">
              <FiMail className="auth-field-icon" size={17} />
              <input
                className="auth-input"
                type="email"
                placeholder="Adresse email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleForgot()}
              />
            </div>

            {error   && <div className="auth-error">{error}</div>}
            {success && <div className="auth-success">{success}</div>}

            <button className="auth-reset-btn" onClick={handleForgot} disabled={loading}>
              {loading ? 'Envoi...' : 'Réinitialiser mon mot de passe'}
            </button>

            <button className="auth-back-login" onClick={() => { setError(''); setSuccess(''); setMode('login'); }}>
              ← Retour à la connexion
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ===== LOGIN / REGISTER ===== */
  return (
    <div className="auth-page">
      <button className="auth-page-back" onClick={onClose}>
        <FiArrowLeft size={18} /> Retour
      </button>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">CV<span>ATS</span></div>
          <h2 className="auth-title">
            {isLogin ? 'Bon retour ' : 'Créer un compte'}
          </h2>
          <p className="auth-subtitle">
            {isLogin
              ? 'Connectez-vous pour accéder à vos CVs sauvegardés.'
              : 'Créez un compte gratuit pour sauvegarder vos CVs.'}
          </p>
        </div>

        <div className="auth-form">
          {!isLogin && (
            <div className="auth-field">
              <FiUser className="auth-field-icon" size={17} />
              <input
                className="auth-input"
                type="text"
                placeholder="Nom complet"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={handleKey}
              />
            </div>
          )}

          <div className="auth-field">
            <FiMail className="auth-field-icon" size={17} />
            <input
              className="auth-input"
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>

          <div className="auth-field">
            <FiLock className="auth-field-icon" size={17} />
            <input
              className="auth-input"
              type={showPassword ? 'text' : 'password'}
              placeholder="Mot de passe"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={handleKey}
            />
            <button className="auth-eye-btn" onClick={() => setShowPassword(!showPassword)} type="button">
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>

          {isLogin && (
            <div className="auth-forgot-row">
              <button
                className="auth-forgot-text"
                onClick={() => { setError(''); setSuccess(''); setMode('forgot'); }}
              >
                Mot de passe oublié ?
              </button>
            </div>
          )}

          {error   && <div className="auth-error">{error}</div>}
          {success && <div className="auth-success">{success}</div>}

          <button className="auth-submit-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Chargement...' : isLogin ? 'Se connecter' : 'Créer mon compte'}
          </button>

          <div className="auth-divider"><span>ou</span></div>

          <button className="auth-google-btn" onClick={handleGoogle} disabled={loading}>
            <FcGoogle size={20} />
            Continuer avec Google
          </button>
        </div>

        <div className="auth-footer">
          {isLogin ? (
            <p>Pas encore de compte ?{' '}
              <button className="auth-link" onClick={() => { setError(''); setMode('register'); }}>
                Créer un compte
              </button>
            </p>
          ) : (
            <p>Déjà un compte ?{' '}
              <button className="auth-link" onClick={() => { setError(''); setMode('login'); }}>
                Se connecter
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}