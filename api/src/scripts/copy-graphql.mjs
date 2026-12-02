import { cp, mkdir } from "node:fs/promises";

await mkdir(new URL("../../dist/model", import.meta.url), { recursive: true });
await cp(
  new URL("../model", import.meta.url),
  new URL("../../dist/model", import.meta.url),
  { recursive: true },
);
