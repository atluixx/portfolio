import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { site } from '../config';

const width = 1200;
const height = 630;

const fontsDir = join(process.cwd(), 'src', 'assets', 'fonts');
const fontCache = new Map<string, opentype.Font>();
function loadFont(file: string): opentype.Font {
  let font = fontCache.get(file);
  if (!font) {
    font = opentype.parse(readFileSync(join(fontsDir, file)));
    fontCache.set(file, font);
  }
  return font;
}

/** Render one left-aligned line as an SVG path. Returns path data and width. */
function lineToPath(
  font: opentype.Font,
  line: string,
  x: number,
  baselineY: number,
  size: number,
  tracking: number,
): { d: string; width: number } {
  const scale = size / font.unitsPerEm;
  let pen = x;
  let d = '';
  let prev: opentype.Glyph | null = null;
  for (const ch of line) {
    const glyph = font.charToGlyph(ch);
    if (prev) pen += font.getKerningValue(prev, glyph) * scale;
    if (ch !== ' ') d += glyph.getPath(pen, baselineY, size).toPathData(2);
    pen += glyph.advanceWidth * scale + tracking;
    prev = glyph;
  }
  return { d, width: pen - x - tracking };
}

function measure(font: opentype.Font, text: string, size: number, tracking: number): number {
  return lineToPath(font, text, 0, 0, size, tracking).width;
}

function wrapLines(
  font: opentype.Font,
  text: string,
  size: number,
  tracking: number,
  maxWidth: number,
): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const trial = line ? `${line} ${word}` : word;
    if (line && measure(font, trial, size, tracking) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export const GET: APIRoute = async () => {
  const grotesk = loadFont('SpaceGrotesk-500.ttf');
  const mono = loadFont('JetBrainsMono-400.ttf');
  const colors = site.theme.dark;
  const accent = '#4ade80';
  const host = new URL(site.meta.siteUrl).hostname;

  const title = lineToPath(grotesk, site.meta.title, 96, 330, 104, -3);

  const descriptionLines = wrapLines(mono, site.meta.description, 30, 0, 1000);
  const descriptionY = 400 - (descriptionLines.length - 1) * 23;
  const description = descriptionLines
    .map((line, i) => {
      const { d } = lineToPath(mono, line, 100, descriptionY + i * 46, 30, 0);
      return `<path d="${d}" fill="${colors.muted}"/>`;
    })
    .join('');

  const domain = lineToPath(mono, host, 100, 548, 26, 0);

  const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#ffffff" opacity="0.08"/>
      </pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="${colors.background}"/>
    <rect width="${width}" height="${height}" fill="url(#dots)"/>
    <rect x="100" y="150" width="64" height="10" rx="5" fill="${accent}"/>
    <path d="${title.d}" fill="${colors.foreground}"/>
    ${description}
    <path d="${domain.d}" fill="${colors.soft}"/>
  </svg>`);
  const image = await sharp(card).png({ compressionLevel: 9 }).toBuffer();

  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/png' },
  });
};
