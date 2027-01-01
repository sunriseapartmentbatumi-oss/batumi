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
      // D154: dawne adresy konkretnych grafik prowadzą do wersji z logo.
      { source: "/apartment-tour/architectural-plan.webp", destination: "/sunrise-media/apartment-tour/architectural-plan.webp", permanent: true },
      { source: "/apartment-tour/inside.webp", destination: "/sunrise-media/apartment-tour/inside.webp", permanent: true },
      { source: "/apartment/faq.webp", destination: "/sunrise-media/apartment/faq.webp", permanent: true },
      { source: "/apartment/przyjazd-wyjazd.webp", destination: "/sunrise-media/apartment/przyjazd-wyjazd.webp", permanent: true },
      { source: "/apartment/w-cenie.webp", destination: "/sunrise-media/apartment/w-cenie.webp", permanent: true },
      { source: "/apartment/zasady-rodzina.webp", destination: "/sunrise-media/apartment/zasady-rodzina.webp", permanent: true },
      { source: "/attractions/bazar-hopa.webp", destination: "/sunrise-media/attractions/bazar-hopa.webp", permanent: true },
      { source: "/attractions/delfinarium.webp", destination: "/sunrise-media/attractions/delfinarium.webp", permanent: true },
      { source: "/attractions/ogrod-botaniczny.webp", destination: "/sunrise-media/attractions/ogrod-botaniczny.webp", permanent: true },
      { source: "/attractions/rejs.webp", destination: "/sunrise-media/attractions/rejs.webp", permanent: true },
      { source: "/attractions/starowka.webp", destination: "/sunrise-media/attractions/starowka.webp", permanent: true },
      { source: "/attractions/wycieczki.webp", destination: "/sunrise-media/attractions/wycieczki.webp", permanent: true },
      { source: "/batumi-ai/01-wyspa.webp", destination: "/sunrise-media/batumi-ai/01-wyspa.webp", permanent: true },
      { source: "/batumi-ai/02-starowka.webp", destination: "/sunrise-media/batumi-ai/02-starowka.webp", permanent: true },
      { source: "/batumi-ai/03-noc.webp", destination: "/sunrise-media/batumi-ai/03-noc.webp", permanent: true },
      { source: "/batumi-ai/04-i-love-batumi-mobile.webp", destination: "/sunrise-media/batumi-ai/04-i-love-batumi-mobile.webp", permanent: true },
      { source: "/batumi-ai/04-i-love-batumi.webp", destination: "/sunrise-media/batumi-ai/04-i-love-batumi.webp", permanent: true },
      { source: "/batumi-ai/05-kuchnia.webp", destination: "/sunrise-media/batumi-ai/05-kuchnia.webp", permanent: true },
      { source: "/batumi-ai/06-panorama.webp", destination: "/sunrise-media/batumi-ai/06-panorama.webp", permanent: true },
      { source: "/calendar/autumn.webp", destination: "/sunrise-media/calendar/autumn.webp", permanent: true },
      { source: "/calendar/spring.webp", destination: "/sunrise-media/calendar/spring.webp", permanent: true },
      { source: "/calendar/summer.webp", destination: "/sunrise-media/calendar/summer.webp", permanent: true },
      { source: "/calendar/winter.webp", destination: "/sunrise-media/calendar/winter.webp", permanent: true },
      { source: "/exchange/batumi-kantor.webp", destination: "/sunrise-media/exchange/batumi-kantor.webp", permanent: true },
      { source: "/meals/afternoon.webp", destination: "/sunrise-media/meals/afternoon.webp", permanent: true },
      { source: "/meals/breakfast.webp", destination: "/sunrise-media/meals/breakfast.webp", permanent: true },
      { source: "/meals/lunch.webp", destination: "/sunrise-media/meals/lunch.webp", permanent: true },
      { source: "/meals/night.webp", destination: "/sunrise-media/meals/night.webp", permanent: true },
      { source: "/meals/supper.webp", destination: "/sunrise-media/meals/supper.webp", permanent: true },
      { source: "/travel/esim-magti.webp", destination: "/sunrise-media/travel/esim-magti.webp", permanent: true },
      { source: "/travel/istanbul.webp", destination: "/sunrise-media/travel/istanbul.webp", permanent: true },
      { source: "/travel/kutaisi.webp", destination: "/sunrise-media/travel/kutaisi.webp", permanent: true },
      { source: "/weather/clear.webp", destination: "/sunrise-media/weather/clear.webp", permanent: true },
      { source: "/weather/cloudy.webp", destination: "/sunrise-media/weather/cloudy.webp", permanent: true },
      { source: "/weather/fog.webp", destination: "/sunrise-media/weather/fog.webp", permanent: true },
      { source: "/weather/night.webp", destination: "/sunrise-media/weather/night.webp", permanent: true },
      { source: "/weather/partly.webp", destination: "/sunrise-media/weather/partly.webp", permanent: true },
      { source: "/weather/rain.webp", destination: "/sunrise-media/weather/rain.webp", permanent: true },
      { source: "/weather/snow.webp", destination: "/sunrise-media/weather/snow.webp", permanent: true },
      { source: "/weather/thunder.webp", destination: "/sunrise-media/weather/thunder.webp", permanent: true },
      { source: "/og-default.png", destination: "/sunrise-media/og-default.png", permanent: true },
    ];
  },
};

export default nextConfig;
