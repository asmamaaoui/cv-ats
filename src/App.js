import React, { useState } from 'react';
import { CVProvider } from './context/CVContext';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './components/landing/Hero';
import CreatePage from './components/form/FormContainer';
import AuthPage from './components/auth/AuthPage';
import AccountPage from './components/account/AccountPage';
import MyCVPage from './components/account/MyCVPage';
import './styles/auth.css';

export default function App() {
  const [page, setPage]       = useState('landing');
  const [authMode, setAuthMode] = useState('login');

  return (
    <AuthProvider>
      <CVProvider>
        {page === 'landing'  && <LandingPage onStart={() => setPage('create')} onLogin={() => setPage('auth')} onAccount={() => setPage('account')} onMyCV={() => setPage('mycv')} />}
        {page === 'create'   && <CreatePage  onBack={() => setPage('landing')} />}
        {page === 'auth'     && <AuthPage    mode={authMode} setMode={setAuthMode} onClose={() => setPage('landing')} />}
        {page === 'account'  && <AccountPage onBack={() => setPage('landing')} />}
        {page === 'mycv'    && <MyCVPage    onBack={() => setPage('landing')} onEdit={() => setPage('create')} />}
      </CVProvider>
    </AuthProvider>
  );
}