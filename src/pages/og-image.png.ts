import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { site } from '../config';

const width = 1200;
const height = 630;

const escapeXml = (text: string) => text.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[char] ?? char);

const wrapLines = (text: string, maxLength: number) => {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && `${line} ${word}`.length > maxLength) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
};

export const GET: APIRoute = async () => {
  const colors = site.theme.dark;
  const accent = '#4ade80';
  const host = new URL(site.meta.siteUrl).hostname;
  const descriptionLines = wrapLines(site.meta.description, 40);
  const descriptionY = 400 - (descriptionLines.length - 1) * 23;
  const description = descriptionLines.map((line, index) =>
    `<tspan x="100" dy="${index ? 46 : 0}">${escapeXml(line)}</tspan>`
  ).join('');

  const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#ffffff" opacity="0.08"/>
      </pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="${colors.background}"/>
    <rect width="${width}" height="${height}" fill="url(#dots)"/>
    <rect x="100" y="150" width="64" height="10" rx="5" fill="${accent}"/>
    <text x="96" y="330" fill="${colors.foreground}" font-family="Space Grotesk, sans-serif" font-size="104" font-weight="500" letter-spacing="-3">${escapeXml(site.meta.title)}</text>
    <text x="100" y="${descriptionY}" fill="${colors.muted}" font-family="JetBrains Mono, monospace" font-size="30">${description}</text>
    <text x="100" y="548" fill="${colors.soft}" font-family="JetBrains Mono, monospace" font-size="26">${escapeXml(host)}</text>
  </svg>`);
  const image = await sharp(card).png({ compressionLevel: 9 }).toBuffer();

  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/png' },
  });
};
