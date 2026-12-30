// Node 20.12+ can load .env files without an extra dependency.
try {
  process.loadEnvFile?.('.env');
} catch {
  // No .env file: fall back to real environment variables and defaults.
}

const rawUrl = process.env.BASE_URL || 'https://parabank.parasoft.com/parabank/';

export const env = {
  // A trailing slash is required so relative paths keep the /parabank/ prefix.
  baseURL: rawUrl.endsWith('/') ? rawUrl : `${rawUrl}/`,
  isCI: !!process.env.CI,
};
