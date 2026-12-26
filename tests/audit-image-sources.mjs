import { readFile } from "node:fs/promises";
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

// Only masters belong here. Browser-selected derivatives have their own audit.
const targets = [
  ...Array.from({ length: 24 }, (_, i) =>
    ["p", "detail"].map((prefix) => ({
      file: `${prefix}${i + 1}.webp`,
      minWidth: 1600,
      minHeight: 2000,
    })),
  ).flat(),
  { file: "mobile.webp", minWidth: 1440, minHeight: 2160 },
  ...["hero", "knit-hero", "studio"].map((name) => ({
    file: name + ".webp",
    minWidth: 2880,
    minHeight: null,
  })),
];

// The two compact scenes cover up to 699 × 850 CSS pixels at 2×.
const compact = ["studio-compact.webp", "knit-hero-compact.webp"].map((file) => ({
  file,
  minWidth: 1398,
  minHeight: 1700,
}));

export function checkDimensions({ file = "", minWidth, minHeight }, width, height) {
  if (width < minWidth || (minHeight && height < minHeight))
    return "undersized";
  // Match the full-width menswear composition checked in routes.spec.ts.
  if (file === "knit-hero-compact.webp")
    return width > 2 * height ? "meets dimensions" : "wrong ratio";
  if (file === "studio-compact.webp") return "meets dimensions";
  // Allow a single pixel of rounding when cropping a portrait.
  if (minHeight && Math.abs(height - (width * minHeight) / minWidth) > 1)
    return "wrong ratio";
  return "meets dimensions";
}

export async function inspectSources(candidateDirectory) {
  const directory = candidateDirectory ?? "public/images";
  const names = new Set(readdirSync(directory));
  const all = [...targets, ...compact];
  // A replacement batch may contain only one photo. The storefront must contain all of them.
  const selected = candidateDirectory
    ? all.filter(({ file }) => names.has(file))
    : all;
  if (!selected.length) throw new Error("No matching master filenames in " + directory);
  return Promise.all(
    selected.map(async (target) => {
      if (!names.has(target.file))
        return { ...target, width: null, height: null, status: "missing" };
      try {
        // Let Windows release the source before Sharp caches the decoded metadata.
        const bytes = await readFile(join(directory, target.file));
        const metadata = await sharp(bytes).metadata();
        const { width, height } = metadata.autoOrient;
        const status =
          metadata.format === "webp"
            ? checkDimensions(target, width, height)
            : "wrong format";
        return { ...target, width, height, status };
      } catch {
        return { ...target, width: null, height: null, status: "unreadable" };
      }
    }),
  );
}

export function sourceCsv(rows) {
  return [
    "file,width,height,minWidth,minHeight,status",
    ...rows.map(({ file, width, height, minWidth, minHeight, status }) =>
      [file, width, height, minWidth, minHeight, status].join(","),
    ),
    "",
  ].join("\n");
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const write = args[0] === "--write";
  if (args.length > 1 || (!write && args[0]?.startsWith("-")))
    throw new Error(
      "Usage: node tests/audit-image-sources.mjs [--write | directory]",
    );
  const rows = await inspectSources(write ? undefined : args[0]);
  if (write) {
    writeFileSync(
      "docs/qa/image-sources.csv",
      sourceCsv(rows.slice(0, targets.length)),
    );
    writeFileSync(
      "docs/qa/compact-sources.csv",
      sourceCsv(rows.slice(targets.length)),
    );
  }
  const issues = rows.filter((row) => row.status !== "meets dimensions");
  for (const { file, width, height, status } of !write && args[0] ? rows : issues)
    console.log(file, width ? `${width}×${height}` : "-", status);
  console.log(`${issues.length} of ${rows.length} source files need attention`);
  if (issues.length) process.exitCode = 1;
}
