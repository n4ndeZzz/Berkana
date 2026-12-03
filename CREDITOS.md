# Créditos y licencias

## Material de la marca (Berkana)
Archivos originales en `assets-fuente/`, entregados por el dueño. Las versiones optimizadas están en `public/` y `src/assets/` y se generan con `npm run assets`.
- **Etiqueta frontal y trasera** (`Reordenada_Etiqueta Berkana Semiseca.pdf`): de ahí salen el wordmark «Berkana» (vectores), el monograma «B», las texturas de etiqueta para la botella 3D, las texturas de papel y las ilustraciones (valquiria y bosque grabado).
  - `TODO(confirmar)` Origen y licencia de la **fotografía de la estatua de la valquiria**, del **grabado del bosque** y de las **texturas de papel** que trae el PDF. Si alguno es material de stock, conviene registrar la licencia aquí.
- **Carta de cócteles** (`Berkana_Carta_Cocteles.pdf`) y **fotografías de los cócteles** (`cocteles/`).
- **Fotografías de la botella** (`Berkana.jpeg`, `nevera.jpeg`) y **ficha técnica de la botella** (`botellas e info.png`).
- Tipografía de la etiqueta: **Aileron** (Dot Colon), identificada en el PDF. No se usa en el sitio por ahora.

## Ilustraciones del sitio
- **Lámina «Hoja trifoliolada de *Hevea brasiliensis*»**: dibujada por código para este sitio (`src/illustrations/hevea-hoja.ts`). Sin material de terceros.
- **Mapa del Neotrópico** (`scripts/build-map.mjs`): datos de [Natural Earth](https://www.naturalearthdata.com/) 1:110m, de dominio público, vía el paquete [world-atlas](https://github.com/topojson/world-atlas) (licencia ISC). Proyectado con d3-geo y grabado por código.

## Tipografías (autoalojadas, licencia SIL Open Font License 1.1)
- **Cormorant Garamond**: Christian Thalmann (Catharsis Fonts). Paquete `@fontsource/cormorant-garamond`.
- **IM Fell English** e **IM Fell DW Pica**: Igino Marini. Paquete `@fontsource/im-fell-*`.
- **Jost**: Owen Earl (indestructible type*). Paquete `@fontsource/jost`.

## Librerías
- **GSAP + ScrollTrigger**: GreenSock / Webflow. Licencia estándar de GSAP, gratuita para todo uso.
- **Lenis**: darkroom.engineering. Licencia MIT.
- **Three.js**: three.js authors. Licencia MIT (se usa en la Fase 3).

## Fuentes de datos

### Capítulo III — Neotrópico
- Extensión del Neotrópico (de las tierras bajas tropicales de México, por Centroamérica y las Antillas, a Suramérica) y el árbol de caucho entre sus plantas notables: [Encyclopaedia Britannica, «Neotropical region»](https://www.britannica.com/science/Neotropical-region) y [«Neotropical kingdom»](https://britannica.com/science/Neotropical-kingdom).
- «Más selva húmeda tropical que cualquier otro reino»: [Wikipedia, «Neotropical realm»](https://en.wikipedia.org/wiki/Neotropical_realm). El texto de la etiqueta trasera de la marca dice lo mismo.
- ≈ 27.860 especies de plantas y líquenes; 1.º en orquídeas y 3.º en palmas: [MinAmbiente, «Colombia, segundo país con mayor diversidad de plantas del planeta» (16 de mayo de 2019)](https://www.minambiente.gov.co/bosques-biodiversidad-y-servicios-ecosistemicos/colombia-segundo-pais-con-mayor-diversidad-de-plantas-del-planeta/), con datos del *Catálogo de plantas y líquenes de Colombia* (Bernal, Gradstein y Celis, eds., 2019). El [prólogo del catálogo](https://catalogoplantasdecolombia.unal.edu.co/en/cover-letter/) habla de «28.000» especies.
