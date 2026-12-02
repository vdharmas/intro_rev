import { readFile } from "node:fs/promises";
import path from "node:path";
import type { PrismaClient } from "@prisma/client";
import { prisma } from "./prisma.js";
import { storeSeedImage } from "./media-storage.js";

interface SeedAssetDefinition {
  key: string;
  filePath: string;
  width: number;
  height: number;
  altText: string;
  creator?: string;
  sourceUrl?: string;
  license?: string;
}

const assetsRoot = path.resolve(process.cwd(), "../app/assets");

export const seedAssetDefinitions: SeedAssetDefinition[] = [
  {
    key: "hero-chrome",
    filePath: "images/hero/hero-chrome.webp",
    width: 1400,
    height: 1750,
    altText: "Abstract polished chrome sculpture against a dark background.",
    creator: "Luke Hales",
    sourceUrl: "https://unsplash.com/photos/vmvlYqgURY4",
    license: "https://unsplash.com/license",
  },
  {
    key: "forma-cover",
    filePath: "images/projects/forma-cover.webp",
    width: 1600,
    height: 1100,
    altText:
      "Geometric glass facade with repeating patterns of light and shadow.",
    creator: "Sebastian Schuster",
    sourceUrl: "https://unsplash.com/photos/RBGoIP6PkqU",
    license: "https://unsplash.com/license",
  },
  {
    key: "forma-detail",
    filePath: "images/projects/forma-detail.webp",
    width: 1600,
    height: 1100,
    altText: "Angular concrete architecture casting deep geometric shadows.",
    creator: "Manuel Szkolnik",
    sourceUrl: "https://unsplash.com/photos/3tGxJ1Aqty8",
    license: "https://unsplash.com/license",
  },
  {
    key: "still-cover",
    filePath: "images/projects/still-cover.webp",
    width: 1600,
    height: 1100,
    altText: "Minimal ivory living room with sculptural furniture.",
    creator: "rawkkim",
    sourceUrl: "https://unsplash.com/photos/4r9OKorlcTk",
    license: "https://unsplash.com/license",
  },
  {
    key: "elsewhere-cover",
    filePath: "images/projects/elsewhere-cover.webp",
    width: 1600,
    height: 1100,
    altText: "Sand dunes beneath a clear cobalt-blue sky.",
    creator: "Mario Dominguez",
    sourceUrl: "https://unsplash.com/photos/RvTRcfVm4Rw",
    license: "https://unsplash.com/license",
  },
  {
    key: "cycling",
    filePath: "images/hobbies/cycling.webp",
    width: 1200,
    height: 1400,
    altText: "Cyclist following a curving open road.",
    creator: "VO2 Master",
    sourceUrl: "https://unsplash.com/photos/XyTPWTZ6IcI",
    license: "https://unsplash.com/license",
  },
  {
    key: "photography",
    filePath: "images/hobbies/photography.webp",
    width: 1200,
    height: 1400,
    altText: "Black camera resting on a minimal tabletop.",
    creator: "krzhck",
    sourceUrl: "https://unsplash.com/photos/h9kHKM2cj4E",
    license: "https://unsplash.com/license",
  },
  {
    key: "music",
    filePath: "images/hobbies/music.webp",
    width: 1200,
    height: 1400,
    altText: "Close-up of a vinyl record and turntable.",
    creator: "Joyce G",
    sourceUrl: "https://unsplash.com/photos/buEB6_2qArw",
    license: "https://unsplash.com/license",
  },
  {
    key: "kinetic-type",
    filePath: "images/experiments/kinetic-type.svg",
    width: 1600,
    height: 1100,
    altText: "Kinetic type experiment artwork with layered typographic forms.",
    creator: "Original artwork",
    license: "Original work",
  },
  {
    key: "orbital-interface",
    filePath: "images/experiments/orbital-interface.svg",
    width: 1600,
    height: 1100,
    altText: "Orbital interface artwork with concentric blue paths and nodes.",
    creator: "Original artwork",
    license: "Original work",
  },
  {
    key: "synthetic-fields",
    filePath: "images/experiments/synthetic-fields.svg",
    width: 1600,
    height: 1100,
    altText: "Synthetic fields artwork with ivory topographic contours on cobalt.",
    creator: "Original artwork",
    license: "Original work",
  },
  {
    key: "cursor-studies",
    filePath: "images/experiments/cursor-studies.svg",
    width: 1600,
    height: 1100,
    altText: "Cursor studies artwork with interactive markers and blue target.",
    creator: "Original artwork",
    license: "Original work",
  },
  {
    key: "generative-identity",
    filePath: "images/experiments/generative-identity.svg",
    width: 1600,
    height: 1100,
    altText: "Generative identity artwork with modular black and ivory shapes.",
    creator: "Original artwork",
    license: "Original work",
  },
  {
    key: "spatial-stories",
    filePath: "images/experiments/spatial-stories.svg",
    width: 1600,
    height: 1100,
    altText: "Spatial stories artwork with overlapping editorial panels.",
    creator: "Original artwork",
    license: "Original work",
  },
];

export async function upsertSeedMedia(
  database: PrismaClient,
  definition: SeedAssetDefinition,
  storageKey: string,
  stored: Awaited<ReturnType<typeof storeSeedImage>>,
): Promise<string> {
  const media = await database.mediaAsset.upsert({
    where: { storageKey },
    update: {
      publicUrl: stored.publicUrl,
      mimeType: stored.mimeType,
      sizeBytes: stored.sizeBytes,
      width: stored.width,
      height: stored.height,
      altText: definition.altText,
      creator: definition.creator,
      sourceUrl: definition.sourceUrl,
      license: definition.license,
      status: "READY",
    },
    create: {
      storageKey,
      publicUrl: stored.publicUrl,
      originalFileName: path.basename(definition.filePath),
      mimeType: stored.mimeType,
      sizeBytes: stored.sizeBytes,
      width: stored.width,
      height: stored.height,
      altText: definition.altText,
      creator: definition.creator,
      sourceUrl: definition.sourceUrl,
      license: definition.license,
      status: "READY",
    },
  });

  return media.id;
}

export async function seedMediaAssets(): Promise<Map<string, string>> {
  const mediaIds = new Map<string, string>();

  for (const definition of seedAssetDefinitions) {
    const sourceBuffer = await readFile(path.join(assetsRoot, definition.filePath));
    const storageKey = `seed/${definition.key}.webp`;
    const stored = await storeSeedImage(
      sourceBuffer,
      definition.width,
      definition.height,
      storageKey,
    );
    const mediaId = await upsertSeedMedia(
      prisma,
      definition,
      storageKey,
      stored,
    );
    mediaIds.set(definition.key, mediaId);
  }

  return mediaIds;
}
