const parseBool = (value, fallback) => {
  if (value === undefined || value === null || value === '') return fallback;
  return value === 'true' || value === '1';
};

const env = {
  appName: import.meta.env.VITE_APP_NAME || 'MedsSeva',
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  useMock: parseBool(import.meta.env.VITE_USE_MOCK, true),
};

export default env;
