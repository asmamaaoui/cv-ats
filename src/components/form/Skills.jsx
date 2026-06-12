import React, { useState } from 'react';
import { useCV } from '../../context/CVContext';

export default function Skills() {
  const { cv, addSkill, removeSkill } = useCV();
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim()) { addSkill(input); setInput(''); }
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <div className="section-number">5</div>
        <span className="section-title">Compétences</span>
      </div>
      <div className="skills-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Ex: JavaScript, Excel, Communication..."
        />
        <button className="skills-add-btn" onClick={handleAdd}>+</button>
      </div>
      <div className="tags-container">
        {cv.skills.map((skill) => (
          <span key={skill} className="tag">
            {skill}
            <button className="tag-remove" onClick={() => removeSkill(skill)}>✕</button>
          </span>
        ))}
      </div>
    </div>
  );
}