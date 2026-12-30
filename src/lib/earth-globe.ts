export const GLOBE_SIZE = 288;
export const GLOBE_ROTATION_MS = 5 * 60 * 1000;

const MAP_WIDTH = 1024;
const MAP_HEIGHT = MAP_WIDTH / 2;
const FULL_TURN = 2 * Math.PI;
const ATMOSPHERE_COLOR = [62, 132, 228];

type SurfaceSample = {
  index: number;
  mapRow: number;
  mapX: number;
  dayLight: number;
  nightLight: number;
  atmosphere: number;
};

async function loadMap(name: "day" | "night") {
  const image = new Image();
  image.src = `/earth/${name}.webp`;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = MAP_WIDTH;
  canvas.height = MAP_HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D unavailable");
  context.drawImage(image, 0, 0, MAP_WIDTH, MAP_HEIGHT);
  return context.getImageData(0, 0, MAP_WIDTH, MAP_HEIGHT).data;
}

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export async function createGlobeRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D unavailable");
  const [day, night] = await Promise.all([loadMap("day"), loadMap("night")]);
  const frame = context.createImageData(GLOBE_SIZE, GLOBE_SIZE);
  const pixels = frame.data;
  const radius = (GLOBE_SIZE - 2) / 2;
  const tilt = 14 * Math.PI / 180;
  const sinTilt = Math.sin(tilt);
  const cosTilt = Math.cos(tilt);
  const surface: SurfaceSample[] = [];

  // Rzut ortograficzny. Współrzędne sfery i oświetlenie ekranu są stałe, obraca się mapa Ziemi.
  for (let row = 0; row < GLOBE_SIZE; row++) {
    const y = (GLOBE_SIZE / 2 - row - 0.5) / radius;
    for (let col = 0; col < GLOBE_SIZE; col++) {
      const x = (col + 0.5 - GLOBE_SIZE / 2) / radius;
      const distance = Math.hypot(x, y);
      const coverage = Math.min(1, (1 - distance) * radius + 0.5);
      if (coverage <= 0) continue;

      const z = Math.sqrt(Math.max(0, 1 - distance * distance));
      const latitude = Math.asin(Math.max(-1, Math.min(1, y * cosTilt + z * sinTilt)));
      const longitude = Math.atan2(x, z * cosTilt - y * sinTilt);
      const mapY = Math.min(MAP_HEIGHT - 1, Math.floor((0.5 - latitude / Math.PI) * MAP_HEIGHT));
      const sun = -0.93 * x + 0.3 * y + 0.2 * z;
      const daylight = smoothstep((sun + 0.055) / 0.13);
      const index = (row * GLOBE_SIZE + col) * 4;

      pixels[index + 3] = 255 * coverage;
      surface.push({
        index,
        mapRow: mapY * MAP_WIDTH,
        mapX: (longitude / FULL_TURN + 0.54) * MAP_WIDTH,
        dayLight: daylight * (0.58 + 0.47 * Math.sqrt(Math.max(0, sun))),
        nightLight: (1 - daylight) * (0.76 + 0.24 * z),
        atmosphere: (1 - z) ** 3 * (0.12 + 0.47 * daylight),
      });
    }
  }

  return (elapsedMs: number) => {
    const shift = (elapsedMs % GLOBE_ROTATION_MS) / GLOBE_ROTATION_MS * MAP_WIDTH;
    for (const { index, mapRow, mapX, dayLight, nightLight, atmosphere } of surface) {
      const longitude = (mapX - shift + MAP_WIDTH) % MAP_WIDTH;
      const left = Math.floor(longitude);
      const fraction = longitude - left;
      const a = (mapRow + left) * 4;
      const b = (mapRow + (left + 1) % MAP_WIDTH) * 4;

      for (let channel = 0; channel < 3; channel++) {
        const dayColor = day[a + channel] + (day[b + channel] - day[a + channel]) * fraction;
        const nightColor = night[a + channel] + (night[b + channel] - night[a + channel]) * fraction;
        const haze = ATMOSPHERE_COLOR[channel] * atmosphere;
        pixels[index + channel] = dayColor * dayLight + nightColor * nightLight + haze;
      }
    }
    context.putImageData(frame, 0, 0);
  };
}
