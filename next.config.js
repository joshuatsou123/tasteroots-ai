/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Keep the Anthropic SDK as a native Node.js module — do not webpack-bundle it
    serverComponentsExternalPackages: ['@anthropic-ai/sdk'],
  },
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
};

module.exports = nextConfig;
