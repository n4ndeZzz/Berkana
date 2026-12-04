// Punto de entrada — Berkana · «El herbario del Neotrópico»
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource/im-fell-dw-pica/400.css';
import '@fontsource/im-fell-dw-pica/400-italic.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/pinyon-script/400.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/paper.css';
import './styles/components.css';
import './styles/preloader.css';
import './styles/chapters/portada.css';
import './styles/chapters/manifiesto.css';
import './styles/chapters/neotropico.css';
import './styles/chapters/caucho.css';
import './styles/chapters/proceso.css';
import './styles/chapters/maceracion.css';
import './styles/chapters/historia.css';
import './styles/chapters/cocteles.css';
import './styles/chapters/contacto.css';
import './styles/chapters/botella.css';

import { applyEnvironmentClasses } from './core/reduced-motion';
import { initScroll, ScrollTrigger, stopScroll, startScroll } from './core/scroll';
import { initPreloader } from './core/preloader';
import { initMenu } from './core/menu';
import { applyStains } from './components/paper';
import { renderPortada, introPortada } from './chapters/01-portada';
import { renderPendiente } from './chapters/pendientes';
import es from './content/es.json';
import { renderManifiesto, initManifiesto } from './chapters/02-manifiesto';
import { renderNeotropico, initNeotropico } from './chapters/03-neotropico';
import { renderCaucho, initCaucho } from './chapters/04-caucho';
import { renderProceso, initProceso } from './chapters/05-proceso';
import { renderBotella, initBotella } from './chapters/06-botella';
import { renderMaceracion, initMaceracion } from './chapters/07-maceracion';
import { renderHistoria, initHistoria } from './chapters/08-historia';
import { renderCocteles, initCocteles } from './chapters/09-cocteles';
import { renderContacto, initContacto } from './chapters/10-contacto';
import { renderPie } from './chapters/11-pie';

const base = import.meta.env.BASE_URL;

applyEnvironmentClasses();

const main = document.getElementById('contenido')!;
// Capítulos en el orden del índice: los construidos y, para el resto, su marcador
const capitulos: Record<string, () => string> = { portada: renderPortada, manifiesto: renderManifiesto, neotropico: renderNeotropico, caucho: renderCaucho, proceso: renderProceso, botella: renderBotella, maceracion: renderMaceracion, historia: renderHistoria, cocteles: renderCocteles, contacto: renderContacto };
main.innerHTML = es.capitulos.map((c) => capitulos[c.id]?.() ?? renderPendiente(c)).join('');
document.getElementById('pie')!.innerHTML = renderPie();
applyStains();
initMenu();
initScroll();
stopScroll();

initPreloader([
  `${base}textures/papel-arrugas.webp`,
  `${base}textures/papel-grano.webp`,
  `${base}textures/grano-fino.png`,
], { alSalir: introPortada }).then(() => {
  startScroll();
  initManifiesto();
  initNeotropico();
  initCaucho();
  initProceso();
  initBotella();
  initMaceracion();
  initHistoria();
  initCocteles();
  initContacto();
  ScrollTrigger.refresh();
});
