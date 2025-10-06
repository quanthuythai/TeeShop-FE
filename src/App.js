import React from 'react';
import './styles/variables.css';
import { ToastProvider } from './contexts/ToastContext';
import { AuthProvider } from './contexts/auth';
import AppRouter from './router/AppRouter';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <div className="App">
          <AppRouter />
        </div>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
