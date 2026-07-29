import React from 'react';
import { AuthProvider } from './services/AuthContext';
import Router from './routes/Router';

export default function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
