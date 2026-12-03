// Sello de cera (lacre u oro viejo) con la «B»; funciona como botón/ancla.
import { blobPath } from './paper';
import { mulberry32, hashSeed } from '../core/random';

interface SealOpts { tone?: 'lacre' | 'oro'; label?: string; href?: string; size?: number; letter?: string }

export function sealSVG(seedKey: string, tone: 'lacre' | 'oro' = 'lacre', letter = 'B'): string {
  const rnd = mulberry32(hashSeed(seedKey));
  const id = `s${hashSeed(seedKey + tone).toString(36)}`;
  const [c1, c2, c3] = tone === 'lacre' ? ['#a4452f', '#7a2e1f', '#4a170e'] : ['#ecc77a', '#c79a3b', '#7d5a1b'];
  const outer = blobPath(50, 50, 47, rnd, 18, 0.14);
  const inner = blobPath(50, 50, 33, rnd, 24, 0.04);
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id="${id}g" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>
      <filter id="${id}e"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant=".7" specularExponent="18" lighting-color="#fff" result="s"><fePointLight x="20" y="10" z="60"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/></filter>
    </defs>
    <g filter="url(#${id}e)">
      <path d="${outer}" fill="url(#${id}g)"/>
      <path d="${inner}" fill="none" stroke="${c3}" stroke-opacity=".55" stroke-width="1.6"/>
      <path d="${inner}" fill="none" stroke="${c1}" stroke-opacity=".5" stroke-width=".8" transform="translate(-.6 -.6)"/>
      <text x="50" y="62" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-weight="600" font-size="38" fill="${c3}" fill-opacity=".85">${letter}</text>
      <text x="49.4" y="61.3" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-weight="600" font-size="38" fill="${c1}" fill-opacity=".55">${letter}</text>
    </g>
  </svg>`;
}

export function seal({ tone = 'lacre', label, href, size = 92, letter = 'B' }: SealOpts = {}): string {
  const svg = sealSVG(`sello-${label ?? letter}`, tone, letter);
  const style = `style="--sello-tam:${size}px"`;
  if (href) return `<a class="sello" href="${href}" ${style} aria-label="${label ?? 'Sello de Berkana'}">${svg}</a>`;
  return `<span class="sello" ${style} ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${svg}</span>`;
}
