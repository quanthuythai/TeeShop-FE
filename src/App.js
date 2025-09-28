import React from 'react';
import './styles/variables.css';
import { ToastProvider } from './contexts/ToastContext';
import Demo from './pages/Demo';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <div className="App">
        <Demo />
      </div>
    </ToastProvider>
  );
}

export default App;
