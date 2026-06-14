import React, { useState, useEffect } from 'react';
import { FiUser, FiMail, FiPhone, FiGlobe, FiLock, FiTrash2, FiArrowLeft, FiSave, FiCamera } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { updateProfile, updatePassword, deleteUser, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { db } from '../../firebase';
import '../../styles/account.css';

export default function AccountPage({ onBack }) {
  const { user, logout } = useAuth();

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone]             = useState('');
  const [country, setCountry]         = useState('');
  const [birthDate, setBirthDate]     = useState('');

  const [newPassword, setNewPassword]     = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  const [loading, setLoading]   = useState(false);
  const [loadingPw, setLoadingPw] = useState(false);
  const [success, setSuccess]   = useState('');
  const [error, setError]       = useState('');
  const [successPw, setSuccessPw] = useState('');
  const [errorPw, setErrorPw]   = useState('');

  const [showDelete, setShowDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');

  // تحميل المعلومات من Firestore
  useEffect(() => {
    if (!user) return;
    setDisplayName(user.displayName || '');

    const fetchProfile = async () => {
      try {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPhone(data.phone || '');
          setCountry(data.country || '');
          setBirthDate(data.birthDate || '');
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchProfile();
  }, [user]);

  // حفظ المعلومات
  const handleSave = async () => {
    setError(''); setSuccess('');
    if (!displayName.trim()) return setError('Le nom est requis.');
    setLoading(true);
    try {
      // تحديث Firebase Auth
      await updateProfile(user, { displayName: displayName.trim() });

      // تحديث Firestore
      await setDoc(doc(db, 'users', user.uid), {
        displayName: displayName.trim(),
        phone,
        country,
        birthDate,
        email: user.email,
        updatedAt: new Date().toISOString(),
      }, { merge: true });

      setSuccess('Profil mis à jour avec succès !');
    } catch (e) {
      setError('Erreur lors de la mise à jour.');
    } finally {
      setLoading(false);
    }
  };

  // تغيير كلمة المرور
  const handlePasswordChange = async () => {
    setErrorPw(''); setSuccessPw('');
    if (!currentPassword) return setErrorPw('Entrez votre mot de passe actuel.');
    if (!newPassword) return setErrorPw('Entrez un nouveau mot de passe.');
    if (newPassword.length < 6) return setErrorPw('Minimum 6 caractères.');
    if (newPassword !== confirmPassword) return setErrorPw('Les mots de passe ne correspondent pas.');

    setLoadingPw(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      setSuccessPw('Mot de passe modifié avec succès !');
      setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
    } catch (e) {
      if (e.code === 'auth/wrong-password') setErrorPw('Mot de passe actuel incorrect.');
      else setErrorPw('Erreur lors du changement.');
    } finally {
      setLoadingPw(false);
    }
  };

  // حذف الحساب
  const handleDelete = async () => {
    try {
      const credential = EmailAuthProvider.credential(user.email, deletePassword);
      await reauthenticateWithCredential(user, credential);
      await deleteUser(user);
      logout();
    } catch (e) {
      setError('Mot de passe incorrect ou erreur.');
    }
  };

  const getInitials = () => {
    const name = user?.displayName || user?.email || '';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name[0]?.toUpperCase() || '?';
  };

  return (
    <div className="account-page">

      {/* Header */}
      <div className="account-header">
        <button className="account-back" onClick={onBack}>
          <FiArrowLeft size={18} /> Retour
        </button>
        <div className="account-header-logo">CV<span>ATS</span></div>
      </div>

      <div className="account-container">

        {/* Avatar */}
        <div className="account-avatar-section">
          <div className="account-avatar">{getInitials()}</div>
          <div className="account-avatar-info">
            <div className="account-avatar-name">{user?.displayName || 'Utilisateur'}</div>
            <div className="account-avatar-email">{user?.email}</div>
          </div>
        </div>

        {/* Informations personnelles */}
        <div className="account-card">
          <h2 className="account-card-title">
            <FiUser size={18} /> Informations personnelles
          </h2>

          <div className="account-form">
            <div className="account-form-row">
              <div className="account-form-group">
                <label>Nom complet</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  placeholder="Jean Dupont"
                />
              </div>
              <div className="account-form-group">
                <label>Téléphone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+33 6 00 00 00 00"
                />
              </div>
            </div>

            <div className="account-form-row">
              <div className="account-form-group">
                <label>Pays</label>
                <input
                  type="text"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  placeholder="France, Tunisie..."
                />
              </div>
              <div className="account-form-group">
                <label>Date de naissance</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={e => setBirthDate(e.target.value)}
                />
              </div>
            </div>

            <div className="account-form-group">
              <label>Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="account-input-disabled"
              />
            </div>

            {error   && <div className="account-error">{error}</div>}
            {success && <div className="account-success">{success}</div>}

            <button className="account-save-btn" onClick={handleSave} disabled={loading}>
              <FiSave size={16} />
              {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </div>
        </div>

        {/* Changer mot de passe */}
        <div className="account-card">
          <h2 className="account-card-title">
            <FiLock size={18} /> Changer le mot de passe
          </h2>

          <div className="account-form">
            <div className="account-form-group">
              <label>Mot de passe actuel</label>
              <input
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <div className="account-form-row">
              <div className="account-form-group">
                <label>Nouveau mot de passe</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="account-form-group">
                <label>Confirmer le mot de passe</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {errorPw   && <div className="account-error">{errorPw}</div>}
            {successPw && <div className="account-success">{successPw}</div>}

            <button className="account-save-btn" onClick={handlePasswordChange} disabled={loadingPw}>
              <FiLock size={16} />
              {loadingPw ? 'Modification...' : 'Modifier le mot de passe'}
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="account-card account-card-danger">
          <h2 className="account-card-title account-title-danger">
            <FiTrash2 size={18} /> Zone dangereuse
          </h2>

          {!showDelete ? (
            <button className="account-delete-btn" onClick={() => setShowDelete(true)}>
              <FiTrash2 size={16} /> Supprimer mon compte
            </button>
          ) : (
            <div className="account-delete-confirm">
              <p className="account-delete-warning">
                ⚠️ Cette action est irréversible. Tous vos CVs seront supprimés.
              </p>
              <div className="account-form-group">
                <label>Confirmez avec votre mot de passe</label>
                <input
                  type="password"
                  value={deletePassword}
                  onChange={e => setDeletePassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="account-delete-actions">
                <button className="account-cancel-btn" onClick={() => setShowDelete(false)}>
                  Annuler
                </button>
                <button className="account-confirm-delete-btn" onClick={handleDelete}>
                  Confirmer la suppression
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}