import React from 'react';
import '../../styles/landing.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} MA Code. Tous droits réservés.
      </p>
    </footer>
  );
}