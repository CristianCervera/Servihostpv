// Success stories, taken from the "Casos de éxito" posts on the previous website (servihostpv.com/blog).
// Only facts stated in those posts; the place is left out where the post does not give it.
import type { ImageMetadata } from 'astro';
import type { Lang } from './ui';
import mamma from '../assets/casos/mamma-nostra-calpe.jpg';
import alymar from '../assets/casos/pollos-asados-alymar.jpg';
import jeronimo from '../assets/casos/casa-jeronimo-bar-restaurante.jpg';
import streetfood from '../assets/casos/street-food-by-chema-soler.jpg';
import tapas from '../assets/casos/las-tapas-de-san-lorenzo.jpg';
import amiaire from '../assets/casos/a-mi-aire-gastro-bar.jpg';
import friends from '../assets/casos/friends-segorbe.jpg';
import batanes from '../assets/casos/los-batanes-tienda-gourmet.jpg';
import globo from '../assets/casos/ferreteria-el-globo.jpg';
import madlab from '../assets/casos/madlab-zaragoza.jpg';

type Item = 'drawer' | 'tpv' | 'comanderas' | 'kds' | 'glory' | 'cashlogy' | 'printers' | 'software' | 'training' | 'multisite' | 'web' | 'loyalty';
type T = Record<Lang, string>;

export const ITEMS: Record<Item, T> = {
  drawer: { es: 'Cajón de cobro', va: 'Caixó de cobrament', en: 'Cash drawer' },
  tpv: { es: 'TPV táctil', va: 'TPV tàctil', en: 'Touchscreen POS' },
  comanderas: { es: 'Comanderas', va: 'Comanderes', en: 'Handhelds' },
  kds: { es: 'Monitor de cocina', va: 'Monitor de cuina', en: 'Kitchen display' },
  glory: { es: 'Cajón Glory CI-5', va: 'Caixó Glory CI-5', en: 'Glory CI-5 drawer' },
  cashlogy: { es: 'Cajón Cashlogy', va: 'Caixó Cashlogy', en: 'Cashlogy drawer' },
  printers: { es: 'Impresoras de cocina', va: 'Impressores de cuina', en: 'Kitchen printers' },
  software: { es: 'Software GLOP', va: 'Programari GLOP', en: 'GLOP software' },
  training: { es: 'Formación', va: 'Formació', en: 'Training' },
  multisite: { es: '3 locales en uno', va: '3 locals en un', en: '3 venues in one' },
  web: { es: 'Pedidos web', va: 'Comandes web', en: 'Web orders' },
  loyalty: { es: 'Fidelización', va: 'Fidelització', en: 'Loyalty' },
};

export interface Case { id: string; name: string; img: ImageMetadata; pos?: string; /** Index of the matching "Tu negocio" option in the demo form. */ opt: number; kind: T; place?: string; items: Item[]; text: T }

export const CASES: Case[] = [
  {
    id: 'mamma-nostra', opt: 1, name: 'Mamma Nostra', img: mamma, place: 'Calpe',
    kind: { es: 'Restaurante', va: 'Restaurant', en: 'Restaurant' },
    items: ['comanderas', 'printers', 'glory', 'tpv'],
    text: {
      es: 'Comanderas que imprimen en cocina por zonas, con 4 impresoras. Desde el mismo sistema trabajan 5 camareros y 4 cocineros.',
      va: 'Comanderes que imprimixen en la cuina per zones, amb 4 impressores. Des del mateix sistema treballen 5 cambrers i 4 cuiners.',
      en: 'Handhelds that print to the kitchen by station, across 4 printers. Five waiters and four cooks work from the same system.',
    },
  },
  {
    id: 'casa-jeronimo', opt: 1, name: 'Casa Jerónimo', img: jeronimo, pos: '50% 0%',
    kind: { es: 'Bar restaurante', va: 'Bar restaurant', en: 'Bar and restaurant' },
    items: ['multisite', 'comanderas', 'kds', 'glory'],
    text: {
      es: 'Sus 3 locales, gestionados desde un sistema centralizado. Equipos conectados entre sí, comanderas y monitores de cocina para servir más rápido.',
      va: 'Els seus 3 locals, gestionats des d’un sistema centralitzat. Equips connectats entre si, comanderes i monitors de cuina per a servir més ràpid.',
      en: 'Its three venues, run from one central system. Connected equipment, handhelds and kitchen displays for faster service.',
    },
  },
  {
    id: 'alymar', opt: 2, name: 'Pollos Asados Alymar', img: alymar,
    kind: { es: 'Asador', va: 'Rostidor', en: 'Rotisserie' },
    items: ['glory', 'software', 'training'],
    text: {
      es: 'Venden mucho en pocas horas. Con el cajón Glory cobran en efectivo rápido, sin errores y sin tocar dinero. Programamos el software con su carta y formamos al equipo.',
      va: 'Venen molt en poques hores. Amb el caixó Glory cobren en efectiu ràpid, sense errors i sense tocar diners. Vam programar el programari amb la seua carta i vam formar l’equip.',
      en: 'They sell a lot in a few hours. With the Glory drawer they take cash fast, with no mistakes and no handling money. We set up the software with their menu and trained the team.',
    },
  },
  {
    id: 'street-food', opt: 1, name: 'Street Food by Chema Soler', img: streetfood,
    kind: { es: 'Gastro croquetería', va: 'Gastro croqueteria', en: 'Gourmet croquette bar' },
    items: ['tpv', 'kds', 'drawer'],
    text: {
      es: 'El proyecto gourmet del chef Chema Soler: TPV táctil, cajón de cobro, impresora y monitor de cocina para un servicio de alta demanda.',
      va: 'El projecte gurmet del xef Chema Soler: TPV tàctil, caixó de cobrament, impressora i monitor de cuina per a un servici d’alta demanda.',
      en: 'Chef Chema Soler’s gourmet project: touchscreen POS, cash drawer, printer and kitchen display for a busy service.',
    },
  },
  {
    id: 'tapas-san-lorenzo', opt: 0, name: 'Las Tapas de San Lorenzo', img: tapas, place: 'Valencia',
    kind: { es: 'Cervecería', va: 'Cerveseria', en: 'Tapas bar' },
    items: ['software', 'cashlogy', 'printers'],
    text: {
      es: 'Un bar de tapas con mucha afluencia en el centro. Software GLOP con cajones Cashlogy 1500 e impresoras de cocina para un servicio ágil y ordenado.',
      va: 'Un bar de tapes amb molta afluència al centre. Programari GLOP amb caixons Cashlogy 1500 i impressores de cuina per a un servici àgil i ordenat.',
      en: 'A busy tapas bar in the city centre. GLOP software with Cashlogy 1500 drawers and kitchen printers for fast, organised service.',
    },
  },
  {
    id: 'a-mi-aire', opt: 0, name: 'A Mi Aire Gastro Bar', img: amiaire, place: 'Calpe',
    kind: { es: 'Gastrobar', va: 'Gastrobar', en: 'Gastrobar' },
    items: ['cashlogy'],
    text: {
      es: 'Con vistas al mar y lleno en verano. Necesitaban cobrar rápido y sin descuadres; con Cashlogy los dueños tienen tiempo libre sin miedo a perder dinero.',
      va: 'Amb vistes a la mar i ple a l’estiu. Necessitaven cobrar ràpid i sense descuadraments; amb Cashlogy els amos tenen temps lliure sense por de perdre diners.',
      en: 'Sea views and packed in summer. They needed fast payments with no discrepancies; with Cashlogy the owners get time off without worrying about losing money.',
    },
  },
  {
    id: 'friends', opt: 0, name: 'Friends', img: friends, place: 'Segorbe',
    kind: { es: 'Pub', va: 'Pub', en: 'Pub' },
    items: ['tpv', 'comanderas'],
    text: {
      es: 'TPV con cinco comanderas y pedidos automáticos de los clientes: servicio más rápido y más beneficio.',
      va: 'TPV amb cinc comanderes i comandes automàtiques dels clients: servici més ràpid i més benefici.',
      en: 'POS with five handhelds and automatic customer orders: faster service and higher profits.',
    },
  },
  {
    id: 'los-batanes', opt: 3, name: 'Los Batanes', img: batanes,
    kind: { es: 'Tienda gourmet', va: 'Botiga gurmet', en: 'Gourmet shop' },
    items: ['software', 'web', 'loyalty', 'cashlogy'],
    text: {
      es: 'Productos manchegos premiados. GLOP con pedidos web, códigos de barras, catálogo digital y fidelización, más un cajón Cashlogy 1500.',
      va: 'Productes manxecs premiats. GLOP amb comandes web, codis de barres, catàleg digital i fidelització, i un caixó Cashlogy 1500.',
      en: 'Award-winning produce from La Mancha. GLOP with web orders, barcodes, a digital catalogue and loyalty, plus a Cashlogy 1500 drawer.',
    },
  },
  {
    id: 'el-globo', opt: 3, name: 'Ferretería El Globo', img: globo, place: 'Valencia',
    kind: { es: 'Comercio desde 1878', va: 'Comerç des de 1878', en: 'Shop since 1878' },
    items: ['software', 'training'],
    text: {
      es: 'Cinco generaciones en el centro. Al reabrir, programamos GLOP, cargamos artículos y clientes y formamos al equipo.',
      va: 'Cinc generacions al centre. En reobrir, vam programar GLOP, vam carregar articles i clients i vam formar l’equip.',
      en: 'Five generations in the city centre. When it reopened, we set up GLOP, loaded the products and customers and trained the team.',
    },
  },
  {
    id: 'madlab', opt: 4, name: 'MadLab', img: madlab, place: 'Zaragoza',
    kind: { es: 'Centro de ocio', va: 'Centre d’oci', en: 'Leisure centre' },
    items: ['software', 'training'],
    text: {
      es: 'Instalación, puesta en marcha y formación de un software de gestión para empresas de ocio.',
      va: 'Instal·lació, posada en marxa i formació d’un programari de gestió per a empreses d’oci.',
      en: 'Installation, setup and training for management software built for leisure businesses.',
    },
  },
];
