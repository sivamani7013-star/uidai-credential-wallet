import React from 'react';
import type { Credential } from '../types/credential';
import SecureDataMask from './SecureDataMask';

export default function CredentialCard({ credential }: { credential: Credential }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">


        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-800" aria-hidden="true">{credential.icon}</div>
          <div>
            <h3 className="font-semibold text-slate-900">{credential.title}</h3>
            <p className="mt-0.5 text-xs text-slate-500">{credential.type} credential</p>
          </div>
        </div>

        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{credential.status}</span>
      </div>



      <div className="my-5 border-t border-slate-100" />
      <SecureDataMask value={credential.number} label="Credential number" />
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div><dt className="text-xs text-slate-500">Holder</dt><dd className="mt-1 font-medium text-slate-800">{credential.holder}</dd></div>
        <div><dt className="text-xs text-slate-500">Issued on</dt><dd className="mt-1 font-medium text-slate-800">{credential.issuedOn}</dd></div>
      </dl>



      
      <p className="mt-4 text-xs leading-5 text-slate-500">Issued by {credential.issuer}</p>
    </article>
  );
}
