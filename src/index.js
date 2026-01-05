import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// ✅ Import AuthProvider from context
import { AuthProvider } from './context/AuthContext';

// ✅ Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // Wrap App inside AuthProvider
  <AuthProvider>
    <App />
  </AuthProvider>
);
