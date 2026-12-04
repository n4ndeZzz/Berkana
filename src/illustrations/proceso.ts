// Láminas del capítulo V (del nectario a la botella), tinta sobre papel marfil.
// Usan los mismos atributos que el resto del herbario (data-trazo, data-trama, data-aparece)
// para dibujarse con drawTimeline cuando la estación entra en el riel.
import { heveaLeafSVG } from './hevea-hoja';
import { smooth, jitter, stipple, hatchLines, mulberry32, f, type Pt } from './engrave';
import producto from '../content/producto.json';

const estilo = `<style>
  .p-l{fill:none;stroke:var(--tinta);stroke-linecap:round;stroke-linejoin:round;stroke-width:1.5}
  .p-c{fill:none;stroke:var(--tinta);stroke-linecap:round;stroke-linejoin:round;stroke-width:2.2}
  .p-f{fill:none;stroke:var(--tinta);stroke-linecap:round;stroke-width:.9}
  .p-t{fill:none;stroke:var(--tinta);stroke-width:.7;opacity:.55}
  .p-p{fill:none;stroke:var(--tinta);stroke-width:1.1;stroke-linecap:round}
  .p-miel{fill:color-mix(in srgb,var(--ambar) 55%,transparent);stroke:none}
  .p-miel-solida{fill:var(--ambar);stroke:var(--tinta);stroke-width:.8}
  .p-agua{fill:color-mix(in srgb,var(--azul-tinta) 12%,transparent);stroke:none}
  .p-hoja{fill:color-mix(in srgb,var(--hoja-nueva) 30%,transparent);stroke:none}
  .p-rojo{fill:color-mix(in srgb,var(--lacre) 55%,transparent);stroke:none}
  .p-oro{fill:var(--oro-viejo);stroke:var(--tinta);stroke-width:.6}
  .p-negro{fill:var(--tinta)}
  .p-txt{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:15px;fill:var(--tinta)}
</style>`;

const lamina = (body: string, label: string, defs = '', vb = '0 0 300 300'): string =>
  `<svg class="lamina-svg proceso-svg" viewBox="${vb}" role="img" aria-label="${label}"><defs>${defs}</defs>${estilo}${body}</svg>`;

const gota = (x: number, y: number, r = 5): string =>
  `M${f(x)} ${f(y)}c${f(r * 0.7)} ${f(r * 0.95)} ${f(r)} ${f(r * 1.5)} ${f(r)} ${f(r * 1.95)}a${f(r)} ${f(r)} 0 0 1-${f(r * 2)} 0c0-${f(r * 0.45)} ${f(r * 0.3)}-${f(r)} ${f(r)}-${f(r * 1.95)}Z`;

/** 1 · Néctar extrafloral: aumento del ápice del pecíolo (la misma hoja de la portada). */
export function laminaNectar(label: string): string {
  return heveaLeafSVG({ idPrefix: 'pr-nect', callout: false, label })
    .replace('viewBox="0 0 600 900"', 'viewBox="212 338 176 176"')
    .replace('class="lamina-svg"', 'class="lamina-svg proceso-svg"');
}

/** 2 · Miel: panal con celdas llenas y operculadas, y una abeja. */
export function laminaPanal(label: string): string {
  const rnd = mulberry32(6);
  const r = 24, w = Math.sqrt(3) * r;
  let celdas = '', miel = '', operculo = '';
  const poly = (cx: number, cy: number, rr: number): string =>
    'M' + Array.from({ length: 6 }, (_, i) => `${f(cx + rr * Math.cos((Math.PI / 3) * i + Math.PI / 6) + (rnd() - 0.5))} ${f(cy + rr * Math.sin((Math.PI / 3) * i + Math.PI / 6) + (rnd() - 0.5))}`).join('L') + 'Z';
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 6; col++) {
      const cx = 40 + col * w + (row % 2) * (w / 2);
      const cy = 70 + row * r * 1.5;
      const d = Math.hypot(cx - 150, cy - 160);
      if (d > 128) continue;
      celdas += poly(cx, cy, r);
      const k = rnd();
      if (k < 0.45) miel += poly(cx, cy, r * 0.72);
      else if (k < 0.75) operculo += `<path d="${poly(cx, cy, r * 0.78)}" class="p-l"/><path class="p-t" d="${hatchLines({ x: cx - r, y: cy - r, w: r * 2, h: r * 2 }, 35, 3, rnd)}" clip-path="url(#pr-c${row}${col})"/>`;
    }
  }
  // recortes para la trama de las celdas operculadas
  let defs = '';
  for (let row = 0; row < 6; row++) for (let col = 0; col < 6; col++) {
    const cx = 40 + col * w + (row % 2) * (w / 2), cy = 70 + row * r * 1.5;
    defs += `<clipPath id="pr-c${row}${col}"><path d="${poly(cx, cy, r * 0.78)}"/></clipPath>`;
  }
  let b = `<path data-trama class="p-miel" d="${miel}"/>`;
  b += `<path data-trazo class="p-c" d="${celdas}"/>`;
  b += `<g data-trama>${operculo}</g>`;
  // abeja
  b += `<g data-aparece transform="translate(206 62) rotate(28)">
    <ellipse class="p-l" cx="0" cy="-26" rx="15" ry="9" fill="var(--latex)" opacity=".9"/><ellipse class="p-l" cx="12" cy="-22" rx="12" ry="7" fill="var(--latex)" opacity=".9"/>
    <ellipse cx="0" cy="0" rx="11" ry="17" fill="var(--ambar)" stroke="var(--tinta)" stroke-width="1.4"/>
    <path class="p-l" d="M-10.5 -4h21M-10 4h20M-7.5 11h15" stroke-width="3.2"/>
    <circle cx="0" cy="-21" r="7" class="p-negro"/>
    <path class="p-f" d="M-3 -27c-4-8-8-10-12-10M3 -27c4-8 8-10 12-10M-10 -6l-10-4M-10 2l-12 2M-9 9l-10 7M10 -6l10-4M10 2l12 2M9 9l10 7"/>
  </g>`;
  b += `<path data-aparece class="p-miel-solida" d="${gota(150, 262, 6)}"/>`;
  return lamina(b, label, defs);
}

/** 3 · Mosto: miel que cae en hilo dentro de una vasija con agua. */
export function laminaMosto(label: string): string {
  const rnd = mulberry32(3);
  const vasija: Pt[] = [[96, 110], [86, 140], [70, 190], [78, 240], [110, 270], [190, 270], [222, 240], [230, 190], [214, 140], [204, 110]];
  let b = '';
  const defs = `<clipPath id="pr-vasija"><path d="${smooth(vasija, true)}"/></clipPath>`;
  // agua con miel disolviéndose
  b += `<g clip-path="url(#pr-vasija)" data-trama><rect class="p-agua" x="60" y="150" width="190" height="130"/>`;
  b += `<path class="p-miel" d="M150 150C140 180 170 200 150 230C135 255 165 262 160 280L140 280C150 260 120 250 140 228C158 205 128 182 146 150Z" opacity=".7"/>`;
  b += `<path class="p-t" d="${hatchLines({ x: 160, y: 110, w: 80, h: 170 }, 70, 3.4, rnd)}"/></g>`;
  // superficie del agua con ondas
  b += `<path data-trazo class="p-l" d="${smooth(jitter([[78, 152], [100, 148], [122, 154], [150, 150], [178, 155], [204, 149], [226, 153]], rnd, 0.6))}"/>`;
  b += `<path data-trazo class="p-f" d="M126 160c8 4 40 4 48 0M112 168c14 6 62 6 76 0"/>`;
  // vasija
  b += `<path data-trazo class="p-c" d="${smooth(vasija)}"/>`;
  b += `<ellipse data-trazo class="p-c" cx="150" cy="108" rx="56" ry="9"/>`;
  b += `<path data-trazo class="p-l" d="M86 140C120 148 180 148 214 140"/>`;
  // cuchara de miel e hilo
  b += `<path data-trazo class="p-c" d="M60 28L148 54"/>`;
  b += `<path data-trazo class="p-c" d="M146 46c10-6 26-4 30 6c4 10-6 18-18 16c-10-2-16-12-12-22Z"/>`;
  b += `<path data-aparece class="p-miel-solida" d="M158 66C160 90 152 110 152 150L148 150C149 112 154 90 154 66Z"/>`;
  b += `<path data-aparece class="p-miel-solida" d="${gota(160, 70, 4)}"/>`;
  b += `<text data-aparece class="p-txt" x="232" y="132">agua</text><text data-aparece class="p-txt" x="176" y="40">miel</text>`;
  return lamina(b, label, defs);
}

/** 4 · Fermentación: levaduras gemando (célula madre con yemas). */
export function laminaLevadura(label: string): string {
  const rnd = mulberry32(44);
  const celulas: { x: number; y: number; r: number; a: number; yemas: number[] }[] = [
    { x: 120, y: 140, r: 46, a: -20, yemas: [40] },
    { x: 214, y: 92, r: 30, a: 30, yemas: [] },
    { x: 206, y: 212, r: 34, a: 10, yemas: [200, 300] },
    { x: 70, y: 240, r: 24, a: -40, yemas: [] },
  ];
  let b = '';
  celulas.forEach((c, i) => {
    const ry = c.r * 0.82;
    b += `<g transform="rotate(${c.a} ${c.x} ${c.y})">`;
    b += `<ellipse data-trazo class="p-c" cx="${c.x}" cy="${c.y}" rx="${c.r}" ry="${f(ry)}"/>`;
    b += `<ellipse data-trazo class="p-f" cx="${c.x - c.r * 0.1}" cy="${c.y}" rx="${f(c.r * 0.86)}" ry="${f(ry * 0.84)}"/>`;
    b += `<path data-trama class="p-p" d="${stipple(c.x - c.r * 0.2, c.y + 2, c.r * 0.3, 40, rnd, 0.6)}"/>`; // núcleo
    b += `<circle data-trazo class="p-f" cx="${f(c.x + c.r * 0.35)}" cy="${f(c.y - ry * 0.2)}" r="${f(c.r * 0.2)}"/>`; // vacuola
    b += `<path data-trama class="p-t" d="${hatchLines({ x: c.x, y: c.y - ry, w: c.r, h: ry * 2 }, 60, 3, rnd)}" clip-path="url(#pr-lev${i})"/>`;
    c.yemas.forEach((deg) => {
      const a = (deg * Math.PI) / 180;
      const bx = c.x + Math.cos(a) * (c.r + c.r * 0.28), by = c.y + Math.sin(a) * (ry + c.r * 0.22);
      b += `<ellipse data-trazo class="p-l" cx="${f(bx)}" cy="${f(by)}" rx="${f(c.r * 0.36)}" ry="${f(c.r * 0.3)}" transform="rotate(${deg} ${f(bx)} ${f(by)})"/>`;
    });
    b += `</g>`;
  });
  const defs = celulas.map((c, i) => `<clipPath id="pr-lev${i}"><ellipse cx="${c.x}" cy="${c.y}" rx="${c.r}" ry="${f(c.r * 0.82)}" transform="rotate(${c.a} ${c.x} ${c.y})"/></clipPath>`).join('');
  b += `<text data-aparece class="p-txt" x="18" y="40">yema</text><path data-aparece class="p-f" d="M54 36C80 40 110 50 140 78"/>`;
  return lamina(b, label, defs);
}

/** 5 · Maceración: uchuva con su cáliz, fresa, cereza y canela en rama. */
export function laminaMaceracion(label: string): string {
  const rnd = mulberry32(55);
  let b = '';
  // Uchuva: cáliz de papel abierto (farolito) con el fruto dentro
  const caliz: Pt[] = [[80, 40], [56, 66], [46, 104], [60, 132], [80, 142], [100, 132], [114, 104], [104, 66]];
  b += `<path data-trazo class="p-c" d="${smooth(caliz, true)}"/>`;
  b += `<path data-trazo class="p-f" d="M80 40C70 70 66 110 80 142M80 40C92 70 96 110 80 142M80 40C60 76 54 110 62 132M80 40C100 76 106 110 98 132"/>`;
  b += `<circle data-aparece cx="80" cy="108" r="18" fill="var(--ambar-luz)" stroke="var(--tinta)" stroke-width="1.4"/>`;
  b += `<path data-trazo class="p-l" d="M80 40C80 30 84 22 92 16"/>`;
  b += `<text data-aparece class="p-txt" x="44" y="168">uchuva</text>`;
  // Fresa
  const fresa: Pt[] = [[208, 54], [232, 60], [244, 84], [236, 116], [214, 146], [196, 128], [184, 96], [188, 66]];
  b += `<path data-trama class="p-rojo" d="${smooth(fresa, true)}"/>`;
  b += `<path data-trazo class="p-c" d="${smooth(fresa, true)}"/>`;
  let aquenios = '';
  for (let i = 0; i < 26; i++) {
    const x = 192 + rnd() * 46, y = 68 + rnd() * 66;
    if (Math.abs(x - 214) > 30 - (y - 60) * 0.25) continue;
    aquenios += `M${f(x)} ${f(y)}l1.4 2.4`;
  }
  b += `<path data-trama class="p-p" d="${aquenios}"/>`;
  b += `<path data-trazo class="p-l" d="M190 60c6-14 14-12 18-4c4-10 14-12 20 0c8-6 16 0 14 8M212 52c0-10 2-18 8-26"/>`;
  b += `<path data-trama class="p-hoja" d="M190 60c6-14 14-12 18-4c4-10 14-12 20 0c8-6 16 0 14 8c-16 2-38 4-52-4Z"/>`;
  b += `<text data-aparece class="p-txt" x="194" y="168">fresa</text>`;
  // Cerezas
  b += `<path data-trazo class="p-l" d="M64 268C70 230 84 206 110 192M108 270C108 236 110 210 112 192"/>`;
  b += `<path data-trazo class="p-l" d="M112 192c10-10 24-12 36-6c-12 8-24 10-36 6Z"/>`;
  b += `<circle data-aparece cx="62" cy="270" r="16" fill="var(--lacre)" stroke="var(--tinta)" stroke-width="1.4"/><circle data-aparece cx="108" cy="272" r="17" fill="var(--lacre)" stroke="var(--tinta)" stroke-width="1.4"/>`;
  b += `<path data-aparece d="M56 262c3-3 7-4 10-3M101 264c3-3 7-4 10-3" stroke="var(--latex)" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  b += `<text data-aparece class="p-txt" x="134" y="276">cereza</text>`;
  // Canela: dos rollos de corteza
  let defsCan = '';
  [[196, 206, -18], [204, 236, -12]].forEach(([x, y, a], i) => {
    defsCan += `<clipPath id="pr-can${i}"><rect x="${x}" y="${y - 9}" width="84" height="18"/></clipPath>`;
    b += `<g transform="rotate(${a} ${x} ${y})">`;
    b += `<path data-trazo class="p-c" d="M${x} ${y - 9}H${x + 84}M${x} ${y + 9}H${x + 84}"/>`;
    b += `<path data-trama d="M${x} ${y - 9}H${x + 84}V${y + 9}H${x}Z" fill="color-mix(in srgb,var(--ambar-profundo) 45%,transparent)"/>`;
    b += `<path data-trama class="p-t" d="${hatchLines({ x, y: y - 9, w: 84, h: 18 }, 4, 2.6, rnd)}" clip-path="url(#pr-can${i})"/>`;
    b += `<path data-trazo class="p-l" d="M${x + 84} ${y - 9}c6 0 9 4 9 9s-3 9-9 9c-4 0-6-3-6-6s2-5 5-5"/>`;
    b += `<ellipse data-trazo class="p-l" cx="${x}" cy="${y}" rx="4" ry="9"/>`;
    b += `</g>`;
  });
  b += `<text data-aparece class="p-txt" x="214" y="276">canela</text>`;
  return lamina(b, label, defsCan);
}

/** 6 · Reposo y botella: silueta de la botella (proporciones estimadas de la foto). */
export function laminaBotella(label: string): string {
  const rnd = mulberry32(750);
  const b0 = producto.botella;
  const H = 270, base = 286;
  const D = H / (b0.alturaMm / b0.diametroMm);
  const cx = 150, R = D / 2, rc = R * 0.34;
  const hombro = base - H * 0.62, cuello = base - H * 0.86, boca = base - H;
  const perfil: Pt[] = [
    [cx - rc - 1.5, boca + 2], [cx - rc, cuello], [cx - rc - 1, hombro - 34], [cx - R * 0.8, hombro - 8], [cx - R, hombro + 14], [cx - R, base - 6], [cx - R + 6, base],
  ];
  const der: Pt[] = perfil.map(([x, y]) => [2 * cx - x, y] as Pt).reverse();
  const contorno = [...perfil, ...der];
  const defs = `<clipPath id="pr-bot"><path d="${smooth(contorno, true)}"/></clipPath>`;
  const lbBase = base - (b0.etiquetaMm.baseDesdeFondo / b0.alturaMm) * H;
  const lbH = (b0.etiquetaMm.alto / b0.alturaMm) * H;
  let s = '';
  s += `<g clip-path="url(#pr-bot)" data-trama><rect class="p-miel" x="${cx - R}" y="${f(hombro - 10)}" width="${D}" height="${f(base - hombro + 10)}"/>`;
  s += `<path class="p-t" d="${hatchLines({ x: cx + R * 0.35, y: boca, w: R, h: H }, 80, 3, rnd)}"/>`;
  s += `<path d="M${f(cx - R * 0.6)} ${f(hombro + 10)}V${base - 14}" stroke="var(--latex)" stroke-width="4" stroke-linecap="round" opacity=".75"/></g>`;
  s += `<path data-trazo class="p-c" d="${smooth(contorno, true)}"/>`;
  // nivel del líquido
  s += `<path data-trazo class="p-f" d="M${f(cx - R * 0.83)} ${f(hombro - 10)}Q${cx} ${f(hombro - 6)} ${f(cx + R * 0.83)} ${f(hombro - 10)}"/>`;
  // etiqueta
  s += `<rect data-trazo class="p-l" x="${f(cx - R + 1)}" y="${f(lbBase - lbH)}" width="${f(D - 2)}" height="${f(lbH)}" style="fill:var(--papel-salvia)"/>`;
  s += `<text data-aparece class="p-txt" x="${cx}" y="${f(lbBase - lbH * 0.62)}" text-anchor="middle" font-size="13">Berkana</text>`;
  s += `<path data-aparece class="p-f" d="M${f(cx - R * 0.6)} ${f(lbBase - lbH * 0.5)}h${f(R * 1.2)}M${f(cx - R * 0.6)} ${f(lbBase - lbH * 0.4)}h${f(R * 1.2)}"/>`;
  // cápsula termoencogible negra con cuadrito dorado y tope dorado
  s += `<path data-aparece class="p-negro" d="M${f(cx - rc - 2.5)} ${f(boca)}H${f(cx + rc + 2.5)}V${f(boca + H * 0.13)}H${f(cx - rc - 2.5)}Z"/>`;
  s += `<rect data-aparece class="p-oro" x="${f(cx - 4)}" y="${f(boca + H * 0.06)}" width="8" height="8"/>`;
  s += `<rect data-aparece class="p-oro" x="${f(cx - rc - 2.5)}" y="${f(boca - 3)}" width="${f(rc * 2 + 5)}" height="4" rx="1"/>`;
  s += `<text data-aparece class="p-txt" x="${f(cx + R + 12)}" y="${f(base - 40)}">${producto.volumenMl} ml</text>`;
  s += `<text data-aparece class="p-txt" x="${f(cx + R + 12)}" y="${f(base - 20)}">${producto.abv} % vol.</text>`;
  return lamina(s, label, defs);
}
