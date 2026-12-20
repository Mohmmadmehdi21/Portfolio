import { readdir, rm, rmdir, stat } from "node:fs/promises";
import path from "node:path";

const cacheRoots = [
  path.join(process.cwd(), ".next", "cache", "images"),
  path.join(process.cwd(), ".next", "dev", "cache", "images"),
];
const imageExtensions = new Set([".avif", ".gif", ".jpg", ".jpeg", ".png", ".webp"]);

async function cleanImageCache(cacheRoot) {
  let cacheKeys;
  try {
    cacheKeys = await readdir(cacheRoot, { withFileTypes: true });
  } catch (error) {
    if (error?.code === "ENOENT") return 0;
    throw error;
  }

  let removed = 0;
  for (const cacheKey of cacheKeys) {
    if (!cacheKey.isDirectory()) continue;

    const cacheKeyPath = path.join(cacheRoot, cacheKey.name);
    const entries = await readdir(cacheKeyPath, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !imageExtensions.has(path.extname(entry.name).toLowerCase())) continue;

      const filePath = path.join(cacheKeyPath, entry.name);
      if ((await stat(filePath)).size !== 0) continue;

      await rm(filePath);
      removed += 1;
    }

    // Next keys contain only their cached image files. Remove the key folder
    // only when it is empty after deleting a corrupt zero-byte entry.
    try {
      await rmdir(cacheKeyPath);
    } catch (error) {
      if (error?.code !== "ENOTEMPTY" && error?.code !== "ENOENT") throw error;
    }
  }

  return removed;
}

let removed = 0;
for (const root of cacheRoots) {
  removed += await cleanImageCache(root);
}

if (removed > 0) {
  console.info(`[image-cache] Removed ${removed} empty cache entr${removed === 1 ? "y" : "ies"}.`);
}
