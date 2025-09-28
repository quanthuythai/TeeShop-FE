import React from 'react';
import './styles/variables.css';
import { ToastProvider } from './contexts/ToastContext';
import Login from './pages/Auth/Login';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <div className="App">
        <Login />
      </div>
    </ToastProvider>
  );
}

export default App;
