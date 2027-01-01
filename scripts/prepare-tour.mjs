// Plik MP4 jest podzielony wyłącznie na czas przechowywania w repozytorium.
// Przeglądarka pobiera jeden statyczny film, z obsługą przewijania HTTP Range.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const parts = Array.from({ length: 14 }, (_, index) =>
  readFileSync("media/inside/part-" + String(index).padStart(2, "0"))
);
const movie = Buffer.concat(parts);
const expected = "9caa4b69526de3305a363ac9e9712c85609e55b86a028097b476f3217a51c6b0";
if (createHash("sha256").update(movie).digest("hex") !== expected) {
  throw new Error("Niepełny lub uszkodzony film z apartamentu");
}
mkdirSync("public/apartment-tour", { recursive: true });
writeFileSync("public/apartment-tour/inside.mp4", movie);
