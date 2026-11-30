import type { Credential } from '../types/credential';

export async function getCredentials(): Promise<Credential[]> {
  const response = await fetch('/api/credentials');
  if (!response.ok) throw new Error('We could not load your credentials. Please try again.');
  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error('The credential service returned an unexpected response.');
  return data as Credential[];
}
