// Viñetas grabadas para los hitos del capítulo VIII (historia de la hidromiel).
import { smooth, quad, stipple, hatchLines, leafletShape, mulberry32, f, type Pt } from './engrave';

const estilo = `<style>
  .h-l{fill:none;stroke:var(--tinta);stroke-linecap:round;stroke-linejoin:round;stroke-width:1.5}
  .h-c{fill:none;stroke:var(--tinta);stroke-linecap:round;stroke-linejoin:round;stroke-width:2.1}
  .h-t{fill:none;stroke:var(--tinta);stroke-width:.65;opacity:.5}
  .h-p{fill:none;stroke:var(--tinta);stroke-width:1.1;stroke-linecap:round}
  .h-barro{fill:color-mix(in srgb,var(--ambar-profundo) 30%,transparent);stroke:none}
  .h-miel{fill:color-mix(in srgb,var(--ambar) 60%,transparent);stroke:none}
  .h-verde{fill:color-mix(in srgb,var(--hoja-nueva) 32%,transparent);stroke:none}
  .h-txt{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;fill:var(--tinta)}
</style>`;
const viñeta = (b: string, defs = '', vb = '0 0 200 200'): string =>
  `<svg class="lamina-svg hito-svg" viewBox="${vb}" aria-hidden="true" focusable="false"><defs>${defs}</defs>${estilo}${b}</svg>`;

/** Silueta de vasija por revolución: perfil derecho → contorno simétrico. */
function vasija(perfil: Pt[], cx: number): Pt[] {
  return [...perfil.map(([x, y]) => [cx - x, y] as Pt).reverse(), ...perfil.map(([x, y]) => [cx + x, y] as Pt)];
}

export function vinetaJiahu(): string {
  const rnd = mulberry32(7000);
  const perfil: Pt[] = [[14, 30], [12, 46], [30, 70], [52, 104], [54, 134], [40, 166], [18, 178]];
  const c = vasija(perfil, 100);
  const defs = `<clipPath id="hi-jiahu"><path d="${smooth(c, true)}"/></clipPath>`;
  let b = `<path data-trama class="h-barro" d="${smooth(c, true)}"/>`;
  b += `<g clip-path="url(#hi-jiahu)" data-trama><path class="h-t" d="${hatchLines({ x: 100, y: 20, w: 60, h: 170 }, 72, 3, rnd)}"/></g>`;
  b += `<path data-trazo class="h-c" d="${smooth(c, true)}"/>`;
  b += `<ellipse data-trazo class="h-l" cx="100" cy="30" rx="14" ry="3.5"/>`;
  // asas y decoración incisa
  b += `<path data-trazo class="h-l" d="M50 96c-16-4-18 22-2 22M150 96c16-4 18 22 2 22"/>`;
  b += `<path data-trazo class="h-l" d="M60 82Q100 92 140 82M50 120Q100 132 150 120"/>`;
  // granos de arroz y espinos
  let granos = '';
  for (let i = 0; i < 8; i++) { const x = 20 + rnd() * 40, y = 176 + rnd() * 14; granos += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3" ry="1.4" transform="rotate(${f(rnd() * 180)} ${f(x)} ${f(y)})"/>`; }
  b += `<g data-aparece class="h-l" style="stroke-width:.9">${granos}</g>`;
  b += `<g data-aparece><circle cx="160" cy="182" r="6" fill="var(--lacre)" stroke="var(--tinta)"/><circle cx="174" cy="186" r="5" fill="var(--lacre)" stroke="var(--tinta)"/></g>`;
  return viñeta(b, defs);
}

export function vinetaMedhu(): string {
  // árbol tipográfico de la raíz indoeuropea
  const hojas: [string, number, number][] = [['mead', 30, 46], ['Met', 82, 30], ['медовуха', 138, 46], ['μέθυ', 172, 96], ['mjöður', 26, 104]];
  let b = `<text data-aparece class="h-txt" x="100" y="176" text-anchor="middle" font-size="26">*médʰu</text>`;
  b += `<path data-trazo class="h-c" d="M100 156C100 130 100 116 100 100"/>`;
  hojas.forEach(([w, x, y]) => {
    b += `<path data-trazo class="h-l" d="M100 ${100 + (y > 80 ? 14 : 0)}Q${f((100 + x) / 2)} ${f(Math.max(y, 70) + 10)} ${x} ${y + 8}"/>`;
    b += `<text data-aparece class="h-txt" x="${x}" y="${y}" text-anchor="middle" font-size="17">${w}</text>`;
  });
  return viñeta(b);
}

export function vinetaHydromeli(): string {
  const rnd = mulberry32(77);
  const perfil: Pt[] = [[8, 24], [9, 40], [34, 64], [40, 96], [32, 140], [14, 172], [5, 186]];
  const c = vasija(perfil, 100);
  const defs = `<clipPath id="hi-anfora"><path d="${smooth(c, true)}"/></clipPath>`;
  let b = `<path data-trama class="h-barro" d="${smooth(c, true)}"/>`;
  b += `<g clip-path="url(#hi-anfora)" data-trama><path class="h-t" d="${hatchLines({ x: 104, y: 20, w: 50, h: 170 }, 76, 2.8, rnd)}"/></g>`;
  b += `<path data-trazo class="h-c" d="${smooth(c, true)}"/>`;
  b += `<path data-trazo class="h-c" d="M92 30C70 30 64 50 70 64M108 30C130 30 136 50 130 64"/>`;
  b += `<path data-trazo class="h-l" d="M70 90Q100 98 130 90"/>`;
  // greca
  let greca = 'M68 108';
  for (let i = 0; i < 8; i++) greca += `h4v-6h4v6`;
  b += `<path data-trazo class="h-l" d="${greca}" style="stroke-width:1.1"/>`;
  // gota de miel y de agua
  b += `<path data-aparece class="h-miel" d="M160 40c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z" stroke="var(--tinta)" stroke-width="1"/>`;
  b += `<path data-aparece d="M40 40c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z" fill="color-mix(in srgb,var(--azul-tinta) 18%,transparent)" stroke="var(--tinta)" stroke-width="1"/>`;
  b += `<text data-aparece class="h-txt" x="40" y="86" text-anchor="middle" font-size="15">ὕδωρ</text><text data-aparece class="h-txt" x="160" y="86" text-anchor="middle" font-size="15">μέλι</text>`;
  return viñeta(b, defs);
}

export function vinetaKvasir(): string {
  const rnd = mulberry32(13);
  // cuerno de beber, sobrio, con bocal de metal
  const sup: Pt[] = quad([30, 70], [110, 40], [176, 150], 14);
  const inf: Pt[] = quad([36, 104], [104, 86], [172, 156], 14);
  const c = [...sup, ...inf.slice().reverse()];
  const defs = `<clipPath id="hi-cuerno"><path d="${smooth(c, true)}"/></clipPath>`;
  let b = `<path data-trama class="h-miel" d="${smooth(c, true)}" style="opacity:.55"/>`;
  b += `<g clip-path="url(#hi-cuerno)" data-trama><path class="h-t" d="${hatchLines({ x: 30, y: 90, w: 150, h: 70 }, -30, 3, rnd)}"/></g>`;
  b += `<path data-trazo class="h-c" d="${smooth(sup)}"/><path data-trazo class="h-c" d="${smooth(inf)}"/>`;
  b += `<ellipse data-trazo class="h-c" cx="33" cy="87" rx="7" ry="17"/>`;
  b += `<path data-trazo class="h-l" d="M50 64C52 78 54 90 54 100M60 60C62 74 64 88 64 98"/>`;
  b += `<path data-trazo class="h-l" d="M172 152l6 8"/>`;
  // tres gotas: los tres sorbos
  [0, 1, 2].forEach((i) => { b += `<path data-aparece class="h-miel" d="M30 ${126 + i * 18}c3 4 5 7 5 9a5 5 0 0 1-10 0c0-2 2-5 5-9Z" stroke="var(--tinta)" stroke-width=".8" transform="translate(${i * 12} 0)"/>`; });
  return viñeta(b, defs);
}

export function vinetaBalche(): string {
  const rnd = mulberry32(850);
  // vaso cilíndrico de mármol con voluta (estilo Ulúa, simplificado)
  let b = `<path data-trama class="h-barro" d="M86 70h76v110h-76Z" style="opacity:.35"/>`;
  b += `<g data-trama><path class="h-t" d="${hatchLines({ x: 136, y: 70, w: 26, h: 110 }, 80, 2.6, rnd)}" clip-path="url(#hi-vaso)"/></g>`;
  b += `<path data-trazo class="h-c" d="M86 70v110h76V70"/><ellipse data-trazo class="h-c" cx="124" cy="70" rx="38" ry="7"/>`;
  b += `<path data-trazo class="h-l" d="M100 110c0-14 20-14 20 0s-14 10-14 2M128 140c0-14 20-14 20 0s-14 10-14 2"/>`;
  b += `<path data-trazo class="h-l" d="M86 92h76M86 164h76"/>`;
  // hoja compuesta imparipinnada de Lonchocarpus
  b += `<path data-trazo class="h-l" d="M20 190C30 140 40 96 62 40"/>`;
  for (let i = 0; i < 4; i++) {
    const t = 0.25 + i * 0.18;
    const p: Pt = [20 + (62 - 20) * t + 4 * Math.sin(t * 3), 190 - (190 - 40) * t];
    for (const side of [-1, 1]) {
      const s = leafletShape(30, 13, { acumen: 0.1 });
      b += `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${side * 62 + 14})"><path data-trama class="h-verde" d="${s.outline}"/><path data-trazo class="h-l" style="stroke-width:1.1" d="${s.outline}"/></g>`;
    }
  }
  const s = leafletShape(34, 14, { acumen: 0.1 });
  b += `<g transform="translate(62 40) rotate(20)"><path data-trama class="h-verde" d="${s.outline}"/><path data-trazo class="h-l" style="stroke-width:1.1" d="${s.outline}"/></g>`;
  return viñeta(b, `<clipPath id="hi-vaso"><rect x="86" y="70" width="76" height="110"/></clipPath>`);
}

export function vinetaMelipona(): string {
  const rnd = mulberry32(1492);
  let b = '';
  // tubo de cera de la entrada al nido, en un tronco
  b += `<path data-trama d="M0 0H70V200H0Z" class="h-barro" style="opacity:.4"/>`;
  b += `<g data-trama><path class="h-t" d="${hatchLines({ x: 0, y: 0, w: 70, h: 200 }, 88, 3.4, rnd)}" clip-path="url(#hi-tronco)"/></g>`;
  b += `<path data-trazo class="h-c" d="M70 0C66 60 74 140 70 200"/>`;
  b += `<path data-trazo class="h-c" d="M68 92C84 88 100 92 108 98M68 118C84 120 100 114 108 108"/>`;
  b += `<ellipse data-trazo class="h-l" cx="108" cy="103" rx="4" ry="6"/>`;
  b += `<path data-trama class="h-p" d="${stipple(88, 104, 10, 26, rnd, 0.6)}"/>`;
  // abeja sin aguijón: robusta, vellosa, alas cortas
  b += `<g data-aparece transform="translate(146 90) rotate(-20)">
    <ellipse cx="0" cy="-15" rx="13" ry="7" fill="var(--latex)" stroke="var(--tinta)" stroke-width="1.1" opacity=".9"/>
    <ellipse cx="-2" cy="4" rx="12" ry="16" fill="var(--ambar-profundo)" stroke="var(--tinta)" stroke-width="1.4"/>
    <path class="h-l" d="M-12 0h20M-11 8h18M-8 15h12" style="stroke-width:2.4"/>
    <circle cx="-2" cy="-16" r="8" fill="var(--tinta)"/>
    <path class="h-l" d="M-6-22c-4-8-8-10-12-10M2-22c4-8 8-10 12-10M-12-2l-12-6M-13 6l-14 2M-11 13l-11 8M8-2l12-6M9 6l14 2M7 13l11 8" style="stroke-width:.9"/>
  </g>`;
  b += `<text data-aparece class="h-txt" x="150" y="160" text-anchor="middle" font-size="16">xunán kab</text>`;
  return viñeta(b, `<clipPath id="hi-tronco"><path d="M0 0H70C66 60 74 140 70 200H0Z"/></clipPath>`);
}

export const vinetas: Record<string, () => string> = {
  jiahu: vinetaJiahu, medhu: vinetaMedhu, hydromeli: vinetaHydromeli, kvasir: vinetaKvasir, balche: vinetaBalche, meliponas: vinetaMelipona,
};
