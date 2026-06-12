import React, { createContext, useContext, useState } from 'react';
import { nanoid } from 'nanoid';

const CVContext = createContext();

const defaultCV = {
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
  },
  profile: '',
  education: [
    { id: nanoid(), institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' },
  ],
  experience: [
    { id: nanoid(), position: '', company: '', startDate: '', endDate: '', description: '' },
  ],
  skills: [],
  languages: [{ id: nanoid(), name: '', level: 'Intermédiaire' }],
  certifications: [],
};

export function CVProvider({ children }) {
  const [cv, setCV] = useState(defaultCV);

  const updatePersonalInfo = (field, value) =>
    setCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));

  const updateProfile = (value) => setCV(prev => ({ ...prev, profile: value }));

  // Education
  const addEducation = () =>
    setCV(prev => ({
      ...prev,
      education: [...prev.education, { id: nanoid(), institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }],
    }));
  const updateEducation = (id, field, value) =>
    setCV(prev => ({
      ...prev,
      education: prev.education.map(e => e.id === id ? { ...e, [field]: value } : e),
    }));
  const removeEducation = (id) =>
    setCV(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));

  // Experience
  const addExperience = () =>
    setCV(prev => ({
      ...prev,
      experience: [...prev.experience, { id: nanoid(), position: '', company: '', startDate: '', endDate: '', description: '' }],
    }));
  const updateExperience = (id, field, value) =>
    setCV(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, [field]: value } : e),
    }));
  const removeExperience = (id) =>
    setCV(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));

  // Skills
  const addSkill = (skill) => {
    if (!skill.trim() || cv.skills.includes(skill.trim())) return;
    setCV(prev => ({ ...prev, skills: [...prev.skills, skill.trim()] }));
  };
  const removeSkill = (skill) =>
    setCV(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));

  // Languages
  const addLanguage = () =>
    setCV(prev => ({
      ...prev,
      languages: [...prev.languages, { id: nanoid(), name: '', level: 'Intermédiaire' }],
    }));
  const updateLanguage = (id, field, value) =>
    setCV(prev => ({
      ...prev,
      languages: prev.languages.map(l => l.id === id ? { ...l, [field]: value } : l),
    }));
  const removeLanguage = (id) =>
    setCV(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) }));

  // Certifications
  const addCertification = () =>
    setCV(prev => ({
      ...prev,
      certifications: [...prev.certifications, { id: nanoid(), name: '', organization: '', date: '' }],
    }));
  const updateCertification = (id, field, value) =>
    setCV(prev => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: value } : c),
    }));
  const removeCertification = (id) =>
    setCV(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }));

  return (
    <CVContext.Provider value={{
      cv,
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