import React from 'react';
import '../../styles/ui.css';

export default function SectionTitle({ number, title, optional = false }) {
  return (
    <div className="ui-section-header">
      {number && (
        <div className="ui-section-number">{number}</div>
      )}
      <span className="ui-section-label">{title}</span>
      {optional && (
        <span className="ui-section-optional">optionnel</span>
      )}
    </div>
  );
}