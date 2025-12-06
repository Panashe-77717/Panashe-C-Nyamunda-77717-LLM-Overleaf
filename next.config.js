/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    '*.replit.dev',
    '*.riker.replit.dev',
    '127.0.0.1',
    'localhost',
  ],
}

module.exports = nextConfig
