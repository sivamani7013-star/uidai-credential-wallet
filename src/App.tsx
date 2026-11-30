

import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import Dashboard from './components/Dashboard';
import LoginPage, { ForgotPasswordPage } from './components/LoginPage';
import { CredentialProvider } from './context/CredentialContext';
import { mockUsers } from './data/mockUsers';

function AppContent() {
  const navigate = useNavigate();

  const [signedIn, setSignedIn] = useState(
    () => sessionStorage.getItem('demoSignedIn') === 'true'
  );

  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const user = mockUsers.find(
      (item) => item.email.toLowerCase() === email.toLowerCase()
    );

    setIsLoading(false);

    if (!user) {
      return { email: 'Email address is not registered.' };
    }

    if (user.password !== password) {
      return { password: 'Incorrect password. Please try again.' };
    }

    sessionStorage.setItem('demoSignedIn', 'true');
    setSignedIn(true);

    return {};
  };

  const handleSignOut = () => {
    sessionStorage.removeItem('demoSignedIn');
    setSignedIn(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-[#123b68] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 font-bold">
              ID
            </div>

            <div>
              <p className="font-semibold tracking-wide">
                IDENTITY WALLET
              </p>
              <p className="text-[10px] uppercase tracking-widest text-blue-100">
                UIDAI Sandbox
              </p>
            </div>
          </div>

          {signedIn && (
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
            >
              Sign out
            </button>
          )}
        </div>
      </header>

      {/* Pages */}
      <Routes>
        <Route
          path="/"
          element={
            signedIn ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage onLogin={handleLogin} isLoading={isLoading} />
            )
          }
        />

        <Route
          path="/forgot-password"
          element={
            signedIn ? <Navigate to="/dashboard" replace /> : <ForgotPasswordPage />
          }
        />

        <Route
          path="/dashboard"
          element={
            signedIn ? (
              <CredentialProvider>
                <Dashboard />
              </CredentialProvider>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

   
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}