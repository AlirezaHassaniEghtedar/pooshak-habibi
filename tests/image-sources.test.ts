import {
  copyFileSync,
  mkdtempSync,
  readFileSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { products } from "../src/lib/catalog";
import {
  checkDimensions,
  inspectSources,
  sourceCsv,
} from "./audit-image-sources.mjs";

it("reports every catalog master and campaign at its actual dimensions", async () => {
  const all = await inspectSources();
  const rows = all.filter(({ file }) => !file.endsWith("-compact.webp"));
  const compact = all.filter(({ file }) => file.endsWith("-compact.webp"));
  expect(compact.map(({ file }) => file)).toEqual([
    "studio-compact.webp",
    "knit-hero-compact.webp",
  ]);
  expect(sourceCsv(compact)).toBe(
    readFileSync("docs/qa/compact-sources.csv", "utf8").replaceAll("\r\n", "\n"),
  );
  const catalog = products.flatMap(({ image, detail }) => [image, detail]);
  const campaigns = ["mobile", "hero", "knit-hero", "studio"].map(
    (name) => `/images/${name}.webp`,
  );
  expect(rows.map(({ file }) => "/images/" + file).sort()).toEqual(
    [...catalog, ...campaigns].sort(),
  );
  expect(
    all.filter(
      ({ status }) => !["meets dimensions", "undersized"].includes(status),
    ),
  ).toEqual([]);
  const recorded = readFileSync("docs/qa/image-sources.csv", "utf8").replaceAll(
    "\r\n",
    "\n",
  );
  expect(sourceCsv(rows)).toBe(recorded);
});

it("requires both portrait dimensions and the intended aspect ratio", () => {
  const photo = { minWidth: 1600, minHeight: 2000 };
  expect(checkDimensions(photo, 1599, 2000)).toBe("undersized");
  expect(checkDimensions(photo, 1600, 1999)).toBe("undersized");
  expect(checkDimensions(photo, 1600, 2000)).toBe("meets dimensions");
  expect(checkDimensions(photo, 1664, 2080)).toBe("meets dimensions");
  expect(checkDimensions(photo, 2000, 2000)).toBe("wrong ratio");
  const mobile = { minWidth: 1440, minHeight: 2160 };
  expect(checkDimensions(mobile, 1024, 1536)).toBe("undersized");
  expect(checkDimensions(mobile, 1440, 2160)).toBe("meets dimensions");
});

it("applies only the minimum width to wide campaigns", () => {
  const banner = { minWidth: 2880, minHeight: null };
  expect(checkDimensions(banner, 2879, 1400)).toBe("undersized");
  expect(checkDimensions(banner, 2880, 1050)).toBe("meets dimensions");
});

it("checks both compact cover axes and preserves the wide knitwear frame", async () => {
  const rows = await inspectSources();
  const studio = rows.find((r) => r.file === "studio-compact.webp")!;
  const knit = rows.find((r) => r.file === "knit-hero-compact.webp")!;
  expect(checkDimensions(studio, 1397, 1700)).toBe("undersized");
  expect(checkDimensions(studio, 3400, 1699)).toBe("undersized");
  expect(checkDimensions(studio, 3400, 1700)).toBe("meets dimensions");
  expect(checkDimensions(knit, 3400, 1700)).toBe("wrong ratio");
  expect(checkDimensions(knit, 4164, 1700)).toBe("meets dimensions");
});

it("checks compact scenes alone and alongside passing masters", async () => {
  const directory = mkdtempSync(join(tmpdir(), "habibi-scenes-"));
  const scene = join(directory, "studio-compact.webp");
  const hero = join(directory, "hero.webp");
  try {
    copyFileSync("public/images/hero-1280.webp", scene);
    const failed = { file: "studio-compact.webp", status: "undersized" };
    expect(await inspectSources(directory)).toMatchObject([failed]);
    copyFileSync("public/images/hero.webp", hero);
    expect(await inspectSources(directory)).toMatchObject([
      { file: "hero.webp", status: "meets dimensions" },
      failed,
    ]);
  } finally {
    rmSync(scene, { force: true });
    rmSync(hero, { force: true });
    rmdirSync(directory);
  }
});

it("checks a partial delivery without substituting existing storefront photos", async () => {
  const directory = mkdtempSync(join(tmpdir(), "habibi-masters-"));
  const candidate = join(directory, "hero.webp");
  try {
    await expect(inspectSources(directory)).rejects.toThrow(
      "No matching master filenames",
    );
    copyFileSync("public/images/hero.webp", candidate);
    expect(await inspectSources(directory)).toMatchObject([
      { file: "hero.webp", status: "meets dimensions" },
    ]);
    writeFileSync(candidate, "broken image");
    expect(await inspectSources(directory)).toMatchObject([
      { file: "hero.webp", status: "unreadable" },
    ]);
  } finally {
    rmSync(candidate, { force: true });
    rmdirSync(directory);
  }
});
