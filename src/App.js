import React from 'react';
import './styles/variables.css';
import { ToastProvider } from './contexts/ToastContext';
import AppRouter from './router/AppRouter';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <div className="App">
        <AppRouter />
      </div>
    </ToastProvider>
  );
}

export default App;
