import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Credential } from '../types/credential';
import { getCredentials } from '../services/credentialApi';

type CredentialContextValue = {
  credentials: Credential[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

const CredentialContext = createContext<CredentialContextValue | undefined>(undefined);

export function CredentialProvider({ children }: { children: React.ReactNode }) {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getCredentials();
      setCredentials(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  return (
    <CredentialContext.Provider value={{ credentials, loading, error, refresh }}>
      {children}
    </CredentialContext.Provider>
  );
}

export function useCredentials() {
  const context = useContext(CredentialContext);
  if (!context) throw new Error('useCredentials must be used inside CredentialProvider');
  return context;
}
