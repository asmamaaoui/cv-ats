import React, { useState } from 'react';
import { CVProvider } from './context/CVContext';
import LandingPage from './components/landing/Hero';
import CreatePage from './components/form/FormContainer';

export default function App() {
  const [page, setPage] = useState('landing');

  return (
    <CVProvider>
      {page === 'landing' ? (
        <LandingPage onStart={() => setPage('create')} />
      ) : (
        <CreatePage onBack={() => setPage('landing')} />
      )}
    </CVProvider>
  );
}