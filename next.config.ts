import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    domains: ['rickandmortyapi.com'], // ✅ allow Rick & Morty API images
  },
};

export default nextConfig;
