import React, { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { Gallery } from './components/Gallery';
import { KoofrCredentials } from './types';

const App: React.FC = () => {
  const [creds, setCreds] = useState<KoofrCredentials | null>(null);

  // Persist login roughly for session (optional, simplified here to memory)
  // In a real app, you might save token/creds to sessionStorage or encrypted local storage
  // For now, if you refresh, you login again (more secure for basic auth app passwords).
  
  const handleLogin = (credentials: KoofrCredentials) => {
    setCreds(credentials);
  };

  const handleLogout = () => {
    setCreds(null);
  };

  return (
    <div className="bg-black min-h-screen text-white antialiased selection:bg-blue-500/30">
      {!creds ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <Gallery creds={creds} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;