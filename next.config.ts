import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: { globalNotFound: true },
  async redirects() {
    // Dawne publiczne adresy zdjęć prowadzą do wersji z logo. Nie dotyczy wideo.
    return [
      { source: "/galeria-retusz/:photo.jpg", destination: "/galeria-logo/:photo.jpg", permanent: true },
      { source: "/galeria/:photo.jpg", destination: "/galeria-logo/:photo.jpg", permanent: true },
    ];
  },
};

export default nextConfig;
