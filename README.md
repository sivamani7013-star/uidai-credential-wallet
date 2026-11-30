# Identity Wallet – UIDAI Sandbox Assignment

A small, professional credential-wallet PWA built with React, TypeScript, Tailwind CSS and Webpack. It does not use Vite.

## Requirements covered

- **Part 1 – Dashboard and state:** React Context API fetches a mock `GET /api/credentials` endpoint. Dashboard explicitly handles loading, error, empty and populated states.
- **Part 2 – Secure reveal:** Reusable `SecureDataMask` masks values by default, reveals on button activation, and automatically masks again after 10 seconds. The raw value is not copied into component state; only the reveal boolean is stored. It includes accessible button names, `aria-pressed`, a polite live region and visible keyboard focus.
- **Part 3 – Offline and tests:** The vanilla service worker caches successful credential API responses in Cache Storage and uses the last cached response when offline. Jest + React Testing Library tests reveal, timeout re-mask and manual hide behavior.

## Prerequisites

- Node.js 18 or later
- npm

## Run locally

```bash
npm install
npm start
```

Webpack starts the app at `http://localhost:3000`. Select **Continue as demo user** to open the dashboard. The development server provides the mock `GET /api/credentials` response. The production build also includes a static mock response at `dist/api/credentials`, so the same endpoint works when served from the built folder.

## Run tests

```bash
npm test
```

## Production build

```bash
npm run build
```

The production files are generated in `dist/`. Serve this folder over HTTPS (or localhost) to test PWA service-worker behavior. Service workers do not run on ordinary insecure HTTP origins.

## Test offline behavior

1. Run `npm run build` and serve `dist/` using a static server.
2. Open the app online, sign in and wait for the credentials to load once. This primes the service-worker cache.
3. In browser DevTools, open **Application → Service Workers** and confirm the worker is activated.
4. Switch the browser to offline mode and refresh. The service worker returns the last cached `/api/credentials` response.

## Project structure

```text
uidai-credential-wallet/
├── public/
│   ├── index.html
│   ├── manifest.webmanifest
│   └── service-worker.js
├── src/
│   ├── components/
│   │   ├── CredentialCard.tsx
│   │   ├── Dashboard.tsx
│   │   └── SecureDataMask.tsx
│   ├── context/
│   │   └── CredentialContext.tsx
│   ├── services/
│   │   └── credentialApi.ts
│   ├── types/
│   │   └── credential.ts
│   ├── utils/
│   │   └── mask.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── styles.css
├── tests/
│   ├── SecureDataMask.test.tsx
│   ├── setupTests.ts
│   └── styleMock.js
├── babel.config.js
├── jest.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── webpack.config.js
```

## Notes for the assignment submission

- All identity details are fictional mock data. Do not add real Aadhaar numbers or personal data.
- The sign-in screen is a simulated demo entry, not real authentication.
- The service worker caches the API response in browser Cache Storage. This is a frontend demonstration, not a production credential vault. A production identity wallet would require authenticated APIs, stronger device/session controls and a security review.
- Create a public GitHub repository and push this project. Submit the requested PDF with the repository URL included.
