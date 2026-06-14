import React, { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiX, FiUser } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth.css';

export default function AuthModal({ mode, setMode, onClose }) {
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
    if (!isForgot && password.length < 6) return 'Mot de passe minimum 6 caractères.';
    if (!isLogin && !isForgot && !name.trim()) return 'Nom requis.';
    return null;
  };

  const handleSubmit = () => {
    setError('');
    setSuccess('');
    const err = validate();
    if (err) return setError(err);

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (isForgot) {
        resetPassword(email);
        setSuccess('Lien de réinitialisation envoyé à ' + email);
        return;
      }
      if (isLogin) {
        login(email, password);
      } else {
        register(name, email, password);
      }
      onClose();
    }, 800);
  };

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      loginWithGoogle();
      setLoading(false);
      onClose();
    }, 600);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={e => e.stopPropagation()}>

        <button className="auth-close" onClick={onClose}>
          <FiX size={20} />
        </button>

        <div className="auth-header">
          <div className="auth-logo">CV<span>ATS</span></div>
          <h2 className="auth-title">
            {isLogin ? 'Bon retour 👋' : isForgot ? 'Mot de passe oublié' : 'Créer un compte'}
          </h2>
          <p className="auth-subtitle">
            {isLogin
              ? 'Connectez-vous pour accéder à vos CVs sauvegardés.'
              : isForgot
              ? 'Entrez votre email pour réinitialiser votre mot de passe.'
              : 'Créez un compte gratuit pour sauvegarder vos CVs.'}
          </p>
        </div>

        <div className="auth-form">

          {!isLogin && !isForgot && (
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

          {!isForgot && (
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
          )}

          {isLogin && (
            <div className="auth-forgot-row">
              <button className="auth-link" onClick={() => { setError(''); setMode('forgot'); }}>
                Mot de passe oublié ?
              </button>
            </div>
          )}

          {/* Error & Success */}
          {error   && <div className="auth-error">{error}</div>}
          {success && <div className="auth-success">{success}</div>}

          <button
            className="auth-submit-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Chargement...' : isLogin ? 'Se connecter' : isForgot ? 'Envoyer le lien' : 'Créer mon compte'}
          </button>

          {!isForgot && (
            <>
              <div className="auth-divider"><span>ou</span></div>
              <button className="auth-google-btn" onClick={handleGoogle} disabled={loading}>
                <FcGoogle size={20} />
                Continuer avec Google
              </button>
            </>
          )}

        </div>

        <div className="auth-footer">
          {isForgot ? (
            <button className="auth-link" onClick={() => { setError(''); setSuccess(''); setMode('login'); }}>
              ← Retour à la connexion
            </button>
          ) : isLogin ? (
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