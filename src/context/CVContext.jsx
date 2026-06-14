import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { nanoid } from 'nanoid';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

const CVContext = createContext();

const defaultCV = {
  personalInfo: {
    fullName: '', title: '', email: '', phone: '',
    location: '', linkedin: '', portfolio: '',
  },
  profile: '',
  education: [{ id: nanoid(), institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }],
  experience: [{ id: nanoid(), position: '', company: '', startDate: '', endDate: '', description: '' }],
  skills: [],
  languages: [{ id: nanoid(), name: '', level: 'Intermédiaire' }],
  certifications: [],
};

export function CVProvider({ children }) {
  const [cv, setCV] = useState(defaultCV);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { user } = useAuth();

  // تحميل الـ CV من Firestore عند الدخول
  useEffect(() => {
    if (!user) return;
    const loadCV = async () => {
      try {
        const docRef = doc(db, 'users', user.uid, 'cvs', 'main');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setCV(docSnap.data());
        }
      } catch (e) {
        console.error('Erreur chargement CV:', e);
      }
    };
    loadCV();
  }, [user]);

  // حفظ تلقائي في Firestore
  const saveToFirestore = useCallback(async (newCV) => {
    if (!user) return;
    setSaving(true);
    try {
      await setDoc(doc(db, 'users', user.uid, 'cvs', 'main'), {
        ...newCV,
        updatedAt: new Date().toISOString(),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error('Erreur sauvegarde:', e);
    } finally {
      setSaving(false);
    }
  }, [user]);

  // نحدّثوا الـ CV ونحفظوا تلقائياً
  const updateCV = useCallback((updater) => {
    setCV(prev => {
      const newCV = typeof updater === 'function' ? updater(prev) : updater;
      // حفظ بعد ثانية من توقف الكتابة (debounce)
      clearTimeout(window._cvSaveTimeout);
      window._cvSaveTimeout = setTimeout(() => saveToFirestore(newCV), 1000);
      return newCV;
    });
  }, [saveToFirestore]);

  const updatePersonalInfo = (field, value) =>
    updateCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));

  const updateProfile = (value) =>
    updateCV(prev => ({ ...prev, profile: value }));

  const addEducation = () =>
    updateCV(prev => ({
      ...prev,
      education: [...prev.education, { id: nanoid(), institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }],
    }));
  const updateEducation = (id, field, value) =>
    updateCV(prev => ({
      ...prev,
      education: prev.education.map(e => e.id === id ? { ...e, [field]: value } : e),
    }));
  const removeEducation = (id) =>
    updateCV(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));

  const addExperience = () =>
    updateCV(prev => ({
      ...prev,
      experience: [...prev.experience, { id: nanoid(), position: '', company: '', startDate: '', endDate: '', description: '' }],
    }));
  const updateExperience = (id, field, value) =>
    updateCV(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, [field]: value } : e),
    }));
  const removeExperience = (id) =>
    updateCV(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));

  const addSkill = (skill) => {
    if (!skill.trim() || cv.skills.includes(skill.trim())) return;
    updateCV(prev => ({ ...prev, skills: [...prev.skills, skill.trim()] }));
  };
  const removeSkill = (skill) =>
    updateCV(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));

  const addLanguage = () =>
    updateCV(prev => ({
      ...prev,
      languages: [...prev.languages, { id: nanoid(), name: '', level: 'Intermédiaire' }],
    }));
  const updateLanguage = (id, field, value) =>
    updateCV(prev => ({
      ...prev,
      languages: prev.languages.map(l => l.id === id ? { ...l, [field]: value } : l),
    }));
  const removeLanguage = (id) =>
    updateCV(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) }));

  const addCertification = () =>
    updateCV(prev => ({
      ...prev,
      certifications: [...prev.certifications, { id: nanoid(), name: '', organization: '', date: '' }],
    }));
  const updateCertification = (id, field, value) =>
    updateCV(prev => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: value } : c),
    }));
  const removeCertification = (id) =>
    updateCV(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }));

  return (
    <CVContext.Provider value={{
      cv, saving, saved,
      updatePersonalInfo, updateProfile,
      addEducation, updateEducation, removeEducation,
      addExperience, updateExperience, removeExperience,
      addSkill, removeSkill,
      addLanguage, updateLanguage, removeLanguage,
      addCertification, updateCertification, removeCertification,
    }}>
      {children}
    </CVContext.Provider>
  );
}

export const useCV = () => useContext(CVContext);