export interface Credential {
  id: string;
  title: string;
  issuer: string;
  type: string;
  number: string;
  holder: string;
  issuedOn: string;
  status: 'Verified' | 'Active';
  icon: string;
}
