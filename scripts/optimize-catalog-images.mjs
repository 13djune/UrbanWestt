import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SOURCE_DIR = path.join(ROOT_DIR, 'public/assets/aistudio');
const PUBLIC_OPTIMIZED_DIR = path.join(ROOT_DIR, 'public/assets/optimized');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_OPTIMIZED_DIR = path.join(DIST_DIR, 'assets/optimized');
const DIST_RAW_DIR = path.join(DIST_DIR, 'assets/aistudio');
const MANIFEST_PATH = path.join(PUBLIC_OPTIMIZED_DIR, '.webp-manifest.json');

// Bump when encoding parameters change to trigger clean regeneration
const PIPELINE_VERSION = 2;

const CATALOG_IMAGE_JOBS = [
  { source: 'puffer2_0f4eea39.png', output: 'puffer2_0f4eea39', kind: 'catalog' },
  { source: 'puffer_271da4b8.png', output: 'puffer_271da4b8', kind: 'catalog' },
  {
    source: 'chaqueta_Periodico_c025d487.png',
    output: 'chaqueta_Periodico_c025d487',
    kind: 'catalog',
  },
  {
    source: 'pantalones_periodico_ce851c48.png',
    output: 'pantalones_periodico_ce851c48',
    kind: 'catalog',
  },
  { source: 'ark2_203554e3.png', output: 'ark2_203554e3', kind: 'catalog' },
  { source: 'ark3_e20f0652.png', output: 'ark3_e20f0652', kind: 'catalog' },
  { source: 'ark1_ca462932.png', output: 'ark1_ca462932', kind: 'catalog' },
  { source: 'chandal-Ark_0601b604.png', output: 'chandal-Ark_0601b604', kind: 'catalog' },
  { source: 'chandal-Ark2_b7bcf37c.png', output: 'chandal-Ark2_b7bcf37c', kind: 'catalog' },
  { source: 'mochila1_72fedf49.png', output: 'mochila1_72fedf49', kind: 'catalog' },
  { source: 'mochila2_a8646c52.png', output: 'mochila2_a8646c52', kind: 'catalog' },
  { source: 'mochila3_456f031d.png', output: 'mochila3_456f031d', kind: 'catalog' },
  { source: 'mochila4_4be04b0d.png', output: 'mochila4_4be04b0d', kind: 'catalog' },
  { source: 'logo_B_00375194.png', output: 'logo-white', kind: 'logo' },
  { source: 'logo_N_58d81f8d.png', output: 'logo-black', kind: 'logo' },
  { source: 'vallas_68419faa.png', output: 'vallas', kind: 'backdrop' },
];

const RASTER_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg']);
const PRESERVED_PNG_FILES = new Set(['favicon-light.png', 'favicon-dark.png']);

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function readManifest() {
  try {
    const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && parsed.version === PIPELINE_VERSION && parsed.entries) {
      return parsed;
    }
  } catch {
    // Missing or outdated manifest triggers fresh pass
  }
  return { version: PIPELINE_VERSION, entries: {} };
}

async function encodeVariant(sourcePath, targetPath, { maxDimension, lossless, quality }) {
  const pipeline = sharp(sourcePath)
    .rotate()
    .resize({
      width: maxDimension,
      height: maxDimension,
      fit: 'inside',
      withoutEnlargement: true,
    });

  if (lossless) {
    // Strict pixel-exact VP8L lossless WebP for logos & graphic marks
    pipeline.webp({
      lossless: true,
      effort: 6,
      alphaQuality: 100,
    });
  } else {
    // WebP VP8L near-lossless mode: lossless bitstream with gentle studio-grain filtering
    pipeline.webp({
      nearLossless: true,
      quality,
      effort: 6,
      alphaQuality: 100,
    });
  }

  await pipeline.toFile(targetPath);
  const stat = await fs.stat(targetPath);
  return stat.size;
}

async function processJob(job, manifest, forceRebuild) {
  const sourcePath = path.join(SOURCE_DIR, job.source);
  if (!existsSync(sourcePath)) {
    return null;
  }

  const sourceStat = await fs.stat(sourcePath);
  const fingerprint = `${sourceStat.size}:${Math.trunc(sourceStat.mtimeMs)}`;

  const desktopFilename = `${job.output}.webp`;
  const mobileFilename = `${job.output}-sm.webp`;

  const publicDesktopPath = path.join(PUBLIC_OPTIMIZED_DIR, desktopFilename);
  const publicMobilePath = path.join(PUBLIC_OPTIMIZED_DIR, mobileFilename);

  const needsMobileVariant = job.kind === 'catalog';
  const cached = manifest.entries[job.output];
  const outputsExist =
    existsSync(publicDesktopPath) && (!needsMobileVariant || existsSync(publicMobilePath));

  let desktopBytes = 0;
  let mobileBytes = 0;
  let converted = false;

  if (!forceRebuild && cached && cached.fingerprint === fingerprint && outputsExist) {
    desktopBytes = (await fs.stat(publicDesktopPath)).size;
    if (needsMobileVariant) {
      mobileBytes = (await fs.stat(publicMobilePath)).size;
    }
  } else {
    converted = true;
    if (job.kind === 'logo') {
      desktopBytes = await encodeVariant(sourcePath, publicDesktopPath, {
        maxDimension: 900,
        lossless: true,
        quality: 100,
      });
    } else if (job.kind === 'backdrop') {
      desktopBytes = await encodeVariant(sourcePath, publicDesktopPath, {
        maxDimension: 1400,
        lossless: false,
        quality: 60,
      });
    } else {
      // Catalog studio images: desktop (1000px) + mobile-first (560px) WebP VP8L near-lossless
      [desktopBytes, mobileBytes] = await Promise.all([
        encodeVariant(sourcePath, publicDesktopPath, {
          maxDimension: 1000,
          lossless: false,
          quality: 65,
        }),
        encodeVariant(sourcePath, publicMobilePath, {
          maxDimension: 560,
          lossless: false,
          quality: 65,
        }),
      ]);
    }

    manifest.entries[job.output] = {
      fingerprint,
      desktopBytes,
      mobileBytes,
    };
  }

  // Sync generated WebP files into dist/assets/optimized when running post-build
  if (existsSync(DIST_DIR)) {
    await fs.mkdir(DIST_OPTIMIZED_DIR, { recursive: true });
    await fs.copyFile(publicDesktopPath, path.join(DIST_OPTIMIZED_DIR, desktopFilename));
    if (needsMobileVariant) {
      await fs.copyFile(publicMobilePath, path.join(DIST_OPTIMIZED_DIR, mobileFilename));
    }
  }

  return {
    output: job.output,
    sourceBytes: sourceStat.size,
    desktopBytes,
    mobileBytes,
    converted,
  };
}

async function convertAnyExtraDistRasters() {
  if (!existsSync(DIST_OPTIMIZED_DIR)) return 0;

  const entries = await fs.readdir(DIST_OPTIMIZED_DIR, { withFileTypes: true });
  let convertedExtras = 0;

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (PRESERVED_PNG_FILES.has(entry.name)) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (!RASTER_EXTENSIONS.has(ext)) continue;

    const fullPath = path.join(DIST_OPTIMIZED_DIR, entry.name);
    const baseName = path.basename(entry.name, ext);
    const webpPath = path.join(DIST_OPTIMIZED_DIR, `${baseName}.webp`);

    await encodeVariant(fullPath, webpPath, {
      maxDimension: 1000,
      lossless: true,
      quality: 100,
    });
    await fs.rm(fullPath, { force: true });
    convertedExtras += 1;
  }

  // Never ship internal cache manifest or raw uncompressed uploads inside dist/
  await fs.rm(path.join(DIST_OPTIMIZED_DIR, '.webp-manifest.json'), { force: true });
  if (existsSync(DIST_RAW_DIR)) {
    await fs.rm(DIST_RAW_DIR, { recursive: true, force: true });
  }

  return convertedExtras;
}

async function runWithConcurrency(items, concurrency, worker) {
  const results = [];
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => next())
  );
  return results;
}

async function main() {
  const startedAt = Date.now();
  const forceRebuild = process.argv.includes('--force');

  await fs.mkdir(PUBLIC_OPTIMIZED_DIR, { recursive: true });
  const manifest = await readManifest();

  const results = (
    await runWithConcurrency(CATALOG_IMAGE_JOBS, 4, (job) =>
      processJob(job, manifest, forceRebuild)
    )
  ).filter(Boolean);

  await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  const extraCount = await convertAnyExtraDistRasters();

  const totalSource = results.reduce((sum, r) => sum + r.sourceBytes, 0);
  const totalDesktop = results.reduce((sum, r) => sum + r.desktopBytes, 0);
  const totalMobile = results.reduce((sum, r) => sum + r.mobileBytes, 0);
  const convertedCount = results.filter((r) => r.converted).length;
  const savingsPct =
    totalSource > 0 ? ((1 - totalDesktop / totalSource) * 100).toFixed(1) : '0.0';
  const elapsedMs = Date.now() - startedAt;

  console.log(
    `[webp-postbuild] ${results.length} catalog/brand assets ready (${convertedCount} converted, ${
      results.length - convertedCount
    } cached${extraCount > 0 ? `, ${extraCount} extra converted` : ''}) in ${elapsedMs}ms`
  );
  console.log(
    `[webp-postbuild] Originals: ${formatBytes(totalSource)} -> WebP desktop: ${formatBytes(
      totalDesktop
    )} (-${savingsPct}%) | WebP mobile (560px): ${formatBytes(totalMobile)}`
  );
}

main().catch((error) => {
  console.error('[webp-postbuild] Image optimization failed:', error);
  process.exitCode = 1;
});
