import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: { globalNotFound: true },
  async redirects() {
    // Dawne publiczne adresy zdjęć prowadzą do wersji z logo. Nie dotyczy wideo.
    return [
      { source: "/galeria-retusz/:photo.jpg", destination: "/galeria-logo/:photo.jpg", permanent: true },
      { source: "/galeria/:photo.jpg", destination: "/galeria-logo/:photo.jpg", permanent: true },
      { source: "/apartment/przestrzen.webp", destination: "/apartment-logo/przestrzen.webp", permanent: true },
      { source: "/apartment/wyposazenie.webp", destination: "/apartment-logo/wyposazenie.webp", permanent: true },
    ];
  },
};

export default nextConfig;
