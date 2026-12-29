import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Geist for `ImageResponse` routes (satori cannot use next/font). OFL, vendored. */
export async function geistFonts() {
  const data = await readFile(
    join(process.cwd(), "app/fonts/Geist-SemiBold.ttf")
  );
  return [
    {
      name: "Geist",
      data,
      weight: 600 as const,
      style: "normal" as const,
    },
  ];
}
