#!/usr/bin/env node

import { existsSync } from 'node:fs';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const HOUSE_NAMES = [
  'house-chance.svg',
  'house-engine.svg',
  'house-last-hour.svg',
  'house-mark.svg',
  'house-reptiles.svg',
  'house-signal.svg',
  'house-spiral.svg',
  'house-star.svg',
];

async function walk(dir, extension) {
  if (!existsSync(dir)) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(target, extension)));
    else if (entry.isFile() && (!extension || target.endsWith(extension))) files.push(target);
  }
  return files;
}

export function pngDimensions(buffer) {
  if (buffer.length < 24 || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error('Not a PNG file');
  }
  if (buffer.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('PNG does not start with an IHDR chunk');
  }
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function dimensionsFromFilename(file) {
  const match = path.basename(file).match(/-(\d+)(?:x(\d+))?\.png$/i);
  if (!match) return null;
  const width = Number(match[1]);
  return { width, height: match[2] === undefined ? null : Number(match[2]) };
}

async function localMarkdownLinks(file) {
  const source = await readFile(file, 'utf8');
  const links = [];
  const pattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of source.matchAll(pattern)) {
    const raw = match[1].replace(/^<|>$/g, '');
    if (/^(?:https?:|mailto:|#)/.test(raw)) continue;
    const target = raw.split('#')[0];
    if (!target) continue;
    links.push({ raw, target: path.resolve(path.dirname(file), decodeURIComponent(target)) });
  }
  return links;
}

export async function verifyAssets(root = ROOT) {
  const errors = [];
  const checked = { png: 0, svg: 0, json: 0, markdown: 0 };
  const rel = (file) => path.relative(root, file);
  const requireFile = async (file, why) => {
    if (!(await stat(path.resolve(root, file)).catch(() => null))) {
      errors.push(`missing ${file}${why ? ` (${why})` : ''}`);
      return false;
    }
    return true;
  };

  const pngFiles = await walk(root, '.png');
  for (const file of pngFiles) {
    checked.png += 1;
    try {
      const actual = pngDimensions(await readFile(file));
      const relative = rel(file);
      if (relative.startsWith('identity/png/') || relative.startsWith('bold/') || relative.startsWith('app/')) {
        const expected = dimensionsFromFilename(file);
        if (
          expected &&
          (actual.width !== expected.width || (expected.height !== null && actual.height !== expected.height))
        ) {
          const expectedLabel = expected.height === null ? `${expected.width}px wide` : `${expected.width}x${expected.height}`;
          errors.push(
            `${relative}: filename says ${expectedLabel}, PNG is ${actual.width}x${actual.height}`,
          );
        }
      }
    } catch (error) {
      errors.push(`${rel(file)}: ${error.message}`);
    }
  }

  const svgFiles = await walk(root, '.svg');
  for (const file of svgFiles) {
    checked.svg += 1;
    const relative = rel(file);
    const source = await readFile(file, 'utf8');
    if (!/<svg[\s>]/.test(source)) errors.push(`${relative}: no <svg> root`);
    if (!/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(source)) {
      errors.push(`${relative}: missing SVG namespace`);
    }
    if (relative.startsWith('bold/')) {
      for (const banned of ['<script', '<foreignObject', '<image', 'data:image', 'xlink:href']) {
        if (source.includes(banned)) errors.push(`${relative}: forbidden ${banned}`);
      }
    }
  }

  const jsonFiles = await walk(root, '.json');
  for (const file of jsonFiles) {
    checked.json += 1;
    try {
      JSON.parse(await readFile(file, 'utf8'));
    } catch (error) {
      errors.push(`${rel(file)}: invalid JSON (${error.message})`);
    }
  }

  const boldManifestFile = path.join(root, 'bold/logo/manifest.json');
  if (await requireFile('bold/logo/manifest.json', 'BOLD mark manifest')) {
    try {
      const manifest = JSON.parse(await readFile(boldManifestFile, 'utf8'));
      for (const asset of manifest.assets ?? []) {
        await requireFile(`bold/logo/${asset.file}`, `BOLD ${asset.role} asset`);
      }
    } catch {
      // The JSON parse loop above records the syntax error.
    }
  }

  const appManifestFile = path.join(root, 'app/store/bold/manifest.json');
  if (await requireFile('app/store/bold/manifest.json', 'BOLD app promotion manifest')) {
    try {
      const manifest = JSON.parse(await readFile(appManifestFile, 'utf8'));
      for (const asset of manifest.assets ?? []) {
        const target = path.join(root, 'app/store/bold', asset.path);
        if (await requireFile(path.relative(root, target), 'BOLD app promotion asset')) {
          const actual = pngDimensions(await readFile(target));
          if (actual.width !== asset.width || actual.height !== asset.height) {
            errors.push(
              `${path.relative(root, target)}: manifest says ${asset.width}x${asset.height}, PNG is ${actual.width}x${actual.height}`,
            );
          }
        }
      }
    } catch {
      // The JSON parse loop above records the syntax error.
    }
  }

  const houseFiles = await walk(path.join(root, 'bold/houses'), '.svg');
  const houseNames = houseFiles.map((file) => path.basename(file)).sort();
  if (JSON.stringify(houseNames) !== JSON.stringify(HOUSE_NAMES)) {
    errors.push(`bold/houses: expected ${HOUSE_NAMES.length} House emblems, found ${houseNames.join(', ')}`);
  }
  for (const file of houseFiles) {
    const source = await readFile(file, 'utf8');
    if (!source.includes('viewBox="0 0 24 24"')) errors.push(`${rel(file)}: missing 24px viewBox`);
    if (!source.includes('currentColor')) errors.push(`${rel(file)}: missing currentColor`);
    if (/fill="#|stroke="#/.test(source)) errors.push(`${rel(file)}: hard-coded emblem colour`);
  }

  const markdownFiles = await walk(root, '.md');
  for (const file of markdownFiles) {
    checked.markdown += 1;
    for (const link of await localMarkdownLinks(file)) {
      if (!existsSync(link.target)) {
        errors.push(`${rel(file)}: broken local link ${link.raw}`);
      }
    }
  }

  for (const file of [
    'README.md',
    'AGENTS.md',
    'identity/README.md',
    'bold/README.md',
    'bold/logo/README.md',
    'bold/motion/README.md',
    'bold/houses/README.md',
    'app/README.md',
    'characters/README.md',
    'collectibles/maikers-breaker/README.md',
  ]) {
    await requireFile(file, 'documentation index');
  }

  return { errors, checked, houses: houseNames.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await verifyAssets();
  if (report.errors.length) {
    for (const error of report.errors) process.stderr.write(`${error}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write(
      `verified ${report.checked.png} PNG, ${report.checked.svg} SVG, ${report.checked.json} JSON, ` +
        `${report.checked.markdown} Markdown files and ${report.houses} House emblems\n`,
    );
  }
}
