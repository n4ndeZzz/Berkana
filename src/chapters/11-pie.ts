// Pie de página: colofón de libro + leyenda legal (texto exacto por verificar en la Fase 4).
import producto from '../content/producto.json';

export function renderPie(): string {
  return `
    <div class="pie-pagina__colofon">
      <p class="pie">Impreso en ${producto.origen}.</p>
      <p class="rotulo">${producto.nombre} · ${producto.descriptor}</p>
    </div>
    <p class="pie-pagina__legal rotulo">El exceso de alcohol es perjudicial para la salud. Prohíbase el expendio de bebidas embriagantes a menores de edad.</p>`;
}
