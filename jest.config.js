
module.exports = {
  preset: 'ts-jest',

  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setupTests.ts'],

  roots: ['<rootDir>/tests'],

  testMatch: [
    '**/*.test.ts',
    '**/*.test.tsx',
  ],

  setupFilesAfterEnv: [
    '<rootDir>/tests/setupTests.ts',
  ],

  moduleFileExtensions: [
    'ts',
    'tsx',
    'js',
    'jsx',
  ],

  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: {
          jsx: 'react-jsx',
          module: 'commonjs',
          esModuleInterop: true,
          strict: true,
          noEmit: false,
        },
      },
    ],
  },

  clearMocks: true,
};
