


import React from 'react';
import { useCredentials } from '../context/CredentialContext';
import CredentialCard from './CredentialCard';

export default function Dashboard() {
  const { credentials, loading, error, refresh } = useCredentials();

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">

      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-700">
            YOUR DIGITAL IDENTITY
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            My credentials
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            View and manage your digital credentials securely.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          {loading ? 'Refreshing...' : 'Refresh credentials'}
        </button>
      </section>

      {/* Loading Spinner */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center rounded-xl border border-blue-200 bg-blue-50 p-10 text-center"
        >
          <div
            className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700"
            aria-hidden="true"
          />

          <p className="mt-5 text-base font-semibold text-blue-800">
            Loading your credentials...
          </p>

          <p className="mt-2 text-sm text-blue-600">
            Please wait. We are securely fetching your digital credentials.
          </p>
        </div>
      )}

      {/* Error Message */}
      {!loading && error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6"
        >
          <h3 className="font-semibold text-red-800">
            Unable to load your credentials
          </h3>

          <p className="mt-2 text-sm text-red-700">{error}</p>

          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && credentials.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h3 className="font-semibold text-slate-900">
            No credentials found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Your credentials will appear here when available.
          </p>
        </div>
      )}

      {/* Credential Cards */}
      {!loading && !error && credentials.length > 0 && (
        <section aria-label="Your credentials">
          <p className="mb-4 text-sm font-medium text-green-500">
            Your wallet ({credentials.length} credentials)
          </p>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {credentials.map((credential) => (
              <CredentialCard
                key={credential.id}
                credential={credential}
              />
            ))}
          </div>
        </section>
      )}

    </main>
  );
}