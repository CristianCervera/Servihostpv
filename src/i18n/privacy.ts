// Privacy policy, in the three languages of the site. It describes what this website really does:
// no cookies, no analytics, one preference in localStorage (the language), Google Fonts and Cloudflare hosting.
// The demo form opens WhatsApp or email; when PUBLIC_CRM_LEADS_URL is set at build time it also saves the
// request in our CRM, and the texts below switch to say so.
import type { Lang } from './ui';
import { CRM_ENABLED as crm } from './crm';

// The owner's legal details, as published in the previous website's privacy policy. A value starting with "[" shows highlighted as pending.
export const OWNER = {
  name: 'TPV Servicios Informáticos y Hostelería, S.L.',
  nif: 'B-052894750',
  address: 'Av. de Portugal, 31, pta. 7, 46009 Valencia',
  email: 'info@servihostpv.com',
  phone: '633 748 236',
};

export const PRIVACY_PATHS: Record<Lang, string> = {
  es: '/politica-privacidad/',
  va: '/va/politica-privacitat/',
  en: '/en/privacy-policy/',
};

type Section = { h: string; p?: string[]; ul?: string[] };
type Doc = { title: string; description: string; updated: string; intro: string; back: string; owner: [string, string][]; sections: Section[] };

const o = OWNER;
const mail = `<a href="mailto:${o.email}">${o.email}</a>`;

export const privacy: Record<Lang, Doc> = {
  es: {
    title: 'Política de privacidad | SERVIHOST TPV',
    description: 'Cómo trata SERVIHOST TPV los datos personales de quienes visitan su web o le piden información: qué datos, para qué, durante cuánto tiempo y tus derechos.',
    updated: 'Última actualización: 4 de diciembre de 2026',
    intro: 'Esta política explica qué datos personales tratamos cuando visitas esta web o te pones en contacto con nosotros, para qué los usamos y qué derechos tienes. Cumple el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
    back: 'Volver al inicio',
    owner: [['Titular', o.name], ['NIF', o.nif], ['Domicilio', o.address], ['Email', o.email], ['Teléfono', o.phone]],
    sections: [
      { h: '1. Quién es el responsable', p: ['El responsable del tratamiento de tus datos es el titular indicado arriba, que comercializa sus servicios con el nombre SERVIHOST TPV. Puedes escribirnos sobre cualquier asunto de privacidad a ' + mail + '.'] },
      { h: '2. Qué datos tratamos y de dónde salen', ul: [
        (crm
          ? '<strong>Solicitudes de demo e información.</strong> Cuando envías el formulario de esta web guardamos tu solicitud en nuestro sistema de gestión de clientes, para poder llamarte aunque no llegues a enviar el mensaje, y se abre WhatsApp (o tu programa de correo, si lo eliges) con un mensaje preparado. Los datos son los que escribes en el formulario (tu nombre, tu teléfono, tu email y el tipo de negocio), el idioma y la página desde la que nos escribes y, si llegas desde uno de nuestros casos de éxito, cuál.'
          : '<strong>Solicitudes de demo e información.</strong> El formulario de esta web no envía nada a nuestros servidores: abre WhatsApp (o tu programa de correo, si lo eliges) con un mensaje preparado. Solo recibimos tus datos si decides enviar ese mensaje. Normalmente son tu nombre, tu teléfono, tu email y el tipo de negocio.'),
        '<strong>Llamadas, correos y WhatsApp.</strong> Los datos que nos des al contactarnos: nombre, teléfono, email, nombre del establecimiento y lo que nos cuentes sobre tu consulta.',
        '<strong>Datos técnicos de la visita.</strong> Como cualquier web, el servidor que la aloja recibe tu dirección IP, el navegador y la página que pides, para poder enviártela y protegerla de ataques. No los usamos para identificarte ni para hacer perfiles.',
      ] },
      { h: '3. Para qué los usamos y con qué base legal', ul: [
        '<strong>Atender tu solicitud</strong>: preparar la demo, enviarte un presupuesto o resolver tu consulta. Base legal: aplicar medidas precontractuales a petición tuya (art. 6.1.b RGPD).',
        '<strong>Prestar el servicio técnico y gestionar la relación</strong> si te haces cliente. Base legal: la ejecución del contrato (art. 6.1.b RGPD) y el cumplimiento de obligaciones fiscales y contables (art. 6.1.c RGPD).',
        '<strong>Mantener la web disponible y segura.</strong> Base legal: nuestro interés legítimo en que funcione y no sufra ataques (art. 6.1.f RGPD).',
      ], p: ['No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos, y no te enviaremos publicidad si no nos lo pides.'] },
      { h: '4. Cuánto tiempo los guardamos', ul: [
        'Solicitudes que no acaban en contrato: el tiempo necesario para atenderlas y, como máximo, un año.',
        'Clientes: mientras dure la relación y, después, los plazos que exige la ley (por ejemplo, seis años para la documentación mercantil y cuatro para la fiscal).',
        'Registros técnicos del servidor: el tiempo que los conserva el proveedor de alojamiento por seguridad, normalmente unos días.',
      ] },
      { h: '5. Con quién los compartimos', p: [
        'No vendemos ni cedemos tus datos. Solo acceden a ellos proveedores que nos prestan un servicio y que tratan los datos siguiendo nuestras instrucciones:',
      ], ul: [
        crm ? '<strong>Cloudflare, Inc.</strong>, que aloja y sirve esta web y nuestro sistema de gestión de clientes.' : '<strong>Cloudflare, Inc.</strong>, que aloja y sirve esta web.',
        '<strong>Google</strong>, que sirve la tipografía de la web (Google Fonts). Para enviártela, tu navegador se conecta a sus servidores y les comunica tu dirección IP.',
        'Nuestro proveedor de correo electrónico, si nos escribes por email, y <strong>WhatsApp Ireland Limited</strong> (Meta), si nos escribes por WhatsApp.',
        'Si te haces cliente, el fabricante del software o del equipo contratado cuando sea necesario para darte soporte, y las administraciones públicas cuando la ley lo exija.',
      ] },
      { h: '6. Transferencias fuera del Espacio Económico Europeo', p: ['Cloudflare y Google son empresas de Estados Unidos y pueden tratar datos técnicos (como la dirección IP) fuera de la Unión Europea. Ambas están adheridas al Marco de Privacidad de Datos UE-EE. UU., que la Comisión Europea considera que ofrece un nivel de protección adecuado, y aplican además las cláusulas contractuales tipo aprobadas por la Comisión.'] },
      { h: '7. Cookies y almacenamiento local', p: [
        'Esta web no usa cookies, ni herramientas de analítica, ni publicidad.',
        'Solo guarda en tu navegador (almacenamiento local) el idioma que eliges en el pie de página, si lo cambias, para mostrarte la web en ese idioma la próxima vez. Es un dato técnico que no te identifica y que no sale de tu dispositivo. Puedes borrarlo cuando quieras desde la configuración de tu navegador.',
      ] },
      { h: '8. Tus derechos', p: [
        'Puedes pedirnos en cualquier momento acceder a tus datos, rectificarlos o suprimirlos, oponerte a su tratamiento o limitarlo, y recibirlos en un formato que puedas llevarte a otro proveedor (portabilidad). Escríbenos a ' + mail + ' indicando qué derecho quieres ejercer. Si no podemos saber que eres tú, te pediremos que lo acredites.',
        'Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).',
      ] },
      { h: '9. Seguridad', p: ['Aplicamos medidas técnicas y organizativas para proteger tus datos: la web se sirve siempre cifrada (HTTPS) y el acceso a la información de clientes está limitado a las personas que la necesitan para trabajar.'] },
      { h: '10. Cambios en esta política', p: ['Si cambiamos la forma de tratar los datos, actualizaremos esta página y su fecha. Si el cambio es importante y tenemos tu contacto, te avisaremos.'] },
    ],
  },
  va: {
    title: 'Política de privacitat | SERVIHOST TPV',
    description: 'Com tracta SERVIHOST TPV les dades personals de qui visita la seua web o li demana informació: quines dades, per a què, durant quant de temps i els teus drets.',
    updated: 'Última actualització: 4 de desembre de 2026',
    intro: 'Esta política explica quines dades personals tractem quan visites esta web o et poses en contacte amb nosaltres, per a què les utilitzem i quins drets tens. Complix el Reglament General de Protecció de Dades (RGPD) i la Llei Orgànica 3/2018 (LOPDGDD).',
    back: 'Torna a l’inici',
    owner: [['Titular', o.name], ['NIF', o.nif], ['Domicili', o.address], ['Correu electrònic', o.email], ['Telèfon', o.phone]],
    sections: [
      { h: '1. Qui és el responsable', p: ['El responsable del tractament de les teues dades és el titular indicat més amunt, que comercialitza els seus servicis amb el nom SERVIHOST TPV. Pots escriure’ns sobre qualsevol assumpte de privacitat a ' + mail + '.'] },
      { h: '2. Quines dades tractem i d’on ixen', ul: [
        (crm
          ? '<strong>Sol·licituds de demo i d’informació.</strong> Quan envies el formulari d’esta web guardem la teua sol·licitud en el nostre sistema de gestió de clients, per a poder telefonar-te encara que no arribes a enviar el missatge, i s’obri WhatsApp (o el teu programa de correu, si el tries) amb un missatge preparat. Les dades són les que escrius en el formulari (el teu nom, el teu telèfon, el teu correu i el tipus de negoci), l’idioma i la pàgina des de la qual ens escrius i, si arribes des d’un dels nostres casos d’èxit, quin.'
          : '<strong>Sol·licituds de demo i d’informació.</strong> El formulari d’esta web no envia res als nostres servidors: obri WhatsApp (o el teu programa de correu, si el tries) amb un missatge preparat. Només rebem les teues dades si decidixes enviar eixe missatge. Normalment són el teu nom, el teu telèfon, el teu correu i el tipus de negoci.'),
        '<strong>Telefonades, correus i WhatsApp.</strong> Les dades que ens dones quan contactes amb nosaltres: nom, telèfon, correu, nom de l’establiment i el que ens contes sobre la teua consulta.',
        '<strong>Dades tècniques de la visita.</strong> Com qualsevol web, el servidor que l’allotja rep la teua adreça IP, el navegador i la pàgina que demanes, per a poder enviar-te-la i protegir-la d’atacs. No les utilitzem per a identificar-te ni per a fer perfils.',
      ] },
      { h: '3. Per a què les utilitzem i amb quina base legal', ul: [
        '<strong>Atendre la teua sol·licitud</strong>: preparar la demo, enviar-te un pressupost o resoldre la teua consulta. Base legal: aplicar mesures precontractuals a petició teua (art. 6.1.b RGPD).',
        '<strong>Prestar el servici tècnic i gestionar la relació</strong> si et fas client. Base legal: l’execució del contracte (art. 6.1.b RGPD) i el compliment d’obligacions fiscals i comptables (art. 6.1.c RGPD).',
        '<strong>Mantindre la web disponible i segura.</strong> Base legal: el nostre interés legítim que funcione i no patisca atacs (art. 6.1.f RGPD).',
      ], p: ['No prenem decisions automatitzades ni elaborem perfils amb les teues dades, i no t’enviarem publicitat si no ens la demanes.'] },
      { h: '4. Quant de temps les guardem', ul: [
        'Sol·licituds que no acaben en contracte: el temps necessari per a atendre-les i, com a màxim, un any.',
        'Clients: mentre dure la relació i, després, els terminis que exigix la llei (per exemple, sis anys per a la documentació mercantil i quatre per a la fiscal).',
        'Registres tècnics del servidor: el temps que els conserva el proveïdor d’allotjament per seguretat, normalment uns dies.',
      ] },
      { h: '5. Amb qui les compartim', p: [
        'No venem ni cedim les teues dades. Només hi accedixen proveïdors que ens presten un servici i que tracten les dades seguint les nostres instruccions:',
      ], ul: [
        crm ? '<strong>Cloudflare, Inc.</strong>, que allotja i servix esta web i el nostre sistema de gestió de clients.' : '<strong>Cloudflare, Inc.</strong>, que allotja i servix esta web.',
        '<strong>Google</strong>, que servix la tipografia de la web (Google Fonts). Per a enviar-te-la, el teu navegador es connecta als seus servidors i els comunica la teua adreça IP.',
        'El nostre proveïdor de correu electrònic, si ens escrius per correu, i <strong>WhatsApp Ireland Limited</strong> (Meta), si ens escrius per WhatsApp.',
        'Si et fas client, el fabricant del programari o de l’equip contractat quan siga necessari per a donar-te suport, i les administracions públiques quan la llei ho exigisca.',
      ] },
      { h: '6. Transferències fora de l’Espai Econòmic Europeu', p: ['Cloudflare i Google són empreses dels Estats Units i poden tractar dades tècniques (com l’adreça IP) fora de la Unió Europea. Totes dues estan adherides al Marc de Privacitat de Dades UE-EUA, que la Comissió Europea considera que oferix un nivell de protecció adequat, i apliquen a més les clàusules contractuals tipus aprovades per la Comissió.'] },
      { h: '7. Galetes i emmagatzematge local', p: [
        'Esta web no utilitza galetes, ni eines d’analítica, ni publicitat.',
        'Només guarda en el teu navegador (emmagatzematge local) l’idioma que tries al peu de pàgina, si el canvies, per a mostrar-te la web en eixe idioma la pròxima vegada. És una dada tècnica que no t’identifica i que no ix del teu dispositiu. Pots esborrar-la quan vulgues des de la configuració del navegador.',
      ] },
      { h: '8. Els teus drets', p: [
        'Pots demanar-nos en qualsevol moment accedir a les teues dades, rectificar-les o suprimir-les, oposar-te al seu tractament o limitar-lo, i rebre-les en un format que pugues portar a un altre proveïdor (portabilitat). Escriu-nos a ' + mail + ' indicant quin dret vols exercir. Si no podem saber que eres tu, et demanarem que ho acredites.',
        'Si creus que no hem tractat bé les teues dades, pots reclamar davant de l’Agència Espanyola de Protecció de Dades (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).',
      ] },
      { h: '9. Seguretat', p: ['Apliquem mesures tècniques i organitzatives per a protegir les teues dades: la web se servix sempre xifrada (HTTPS) i l’accés a la informació de clients està limitat a les persones que la necessiten per a treballar.'] },
      { h: '10. Canvis en esta política', p: ['Si canviem la manera de tractar les dades, actualitzarem esta pàgina i la seua data. Si el canvi és important i tenim el teu contacte, t’avisarem.'] },
    ],
  },
  en: {
    title: 'Privacy policy | SERVIHOST POS',
    description: 'How SERVIHOST TPV handles the personal data of people who visit its website or ask for information: what data, why, for how long, and your rights.',
    updated: 'Last updated: 4 December 2026',
    intro: 'This policy explains what personal data we process when you visit this website or get in touch with us, what we use it for and what rights you have. It complies with the General Data Protection Regulation (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).',
    back: 'Back to home',
    owner: [['Owner', o.name], ['Tax ID (NIF)', o.nif], ['Address', o.address], ['Email', o.email], ['Phone', '+34 ' + o.phone]],
    sections: [
      { h: '1. Who is responsible', p: ['The controller of your data is the owner shown above, which trades as SERVIHOST TPV. You can write to us about any privacy matter at ' + mail + '.'] },
      { h: '2. What data we process and where it comes from', ul: [
        (crm
          ? '<strong>Demo and information requests.</strong> When you send the form on this website we save your request in our customer management system, so we can call you even if you do not end up sending the message, and WhatsApp (or your email app, if you choose) opens with a message ready to send. The data is what you type in the form (your name, phone number, email and type of business), the language and page you write from and, if you come from one of our success stories, which one.'
          : '<strong>Demo and information requests.</strong> The form on this website does not send anything to our servers: it opens WhatsApp (or your email app, if you choose) with a message ready to send. We only receive your data if you choose to send that message. It is usually your name, phone number, email and type of business.'),
        '<strong>Calls, emails and WhatsApp.</strong> The data you give us when you contact us: name, phone number, email, the name of your venue and what you tell us about your enquiry.',
        '<strong>Technical data from your visit.</strong> Like any website, the server that hosts it receives your IP address, browser and the page you request, so that it can send it to you and protect it from attacks. We do not use this data to identify you or build profiles.',
      ] },
      { h: '3. What we use it for and the legal basis', ul: [
        '<strong>Handling your request</strong>: arranging the demo, sending you a quote or answering your question. Legal basis: steps taken at your request before entering into a contract (Art. 6(1)(b) GDPR).',
        '<strong>Providing technical support and managing the relationship</strong> if you become a client. Legal basis: performance of the contract (Art. 6(1)(b) GDPR) and compliance with tax and accounting obligations (Art. 6(1)(c) GDPR).',
        '<strong>Keeping the website available and secure.</strong> Legal basis: our legitimate interest in it working and not being attacked (Art. 6(1)(f) GDPR).',
      ], p: ['We do not make automated decisions or build profiles with your data, and we will not send you advertising unless you ask for it.'] },
      { h: '4. How long we keep it', ul: [
        'Requests that do not lead to a contract: as long as needed to handle them, and for one year at most.',
        'Clients: for as long as the relationship lasts and, after that, for the periods required by law (for example, six years for commercial records and four for tax records).',
        'Server technical logs: for as long as the hosting provider keeps them for security, usually a few days.',
      ] },
      { h: '5. Who we share it with', p: [
        'We do not sell or give away your data. It is only accessed by providers that supply a service to us and process the data on our instructions:',
      ], ul: [
        crm ? '<strong>Cloudflare, Inc.</strong>, which hosts and serves this website and our customer management system.' : '<strong>Cloudflare, Inc.</strong>, which hosts and serves this website.',
        '<strong>Google</strong>, which serves the website’s typeface (Google Fonts). To deliver it, your browser connects to Google’s servers and shares your IP address with them.',
        'Our email provider, if you email us, and <strong>WhatsApp Ireland Limited</strong> (Meta), if you message us on WhatsApp.',
        'If you become a client, the maker of the software or equipment you hire when needed to support you, and public authorities when the law requires it.',
      ] },
      { h: '6. Transfers outside the European Economic Area', p: ['Cloudflare and Google are US companies and may process technical data (such as your IP address) outside the European Union. Both are certified under the EU-US Data Privacy Framework, which the European Commission considers to provide an adequate level of protection, and they also apply the standard contractual clauses approved by the Commission.'] },
      { h: '7. Cookies and local storage', p: [
        'This website does not use cookies, analytics tools or advertising.',
        'It only stores in your browser (local storage) the language you choose in the footer, if you change it, so it can show you the website in that language next time. It is a technical setting that does not identify you and never leaves your device. You can delete it at any time from your browser settings.',
      ] },
      { h: '8. Your rights', p: [
        'At any time you can ask us to give you access to your data, correct or erase it, object to or restrict its processing, and receive it in a format you can take to another provider (portability). Write to us at ' + mail + ' saying which right you want to exercise. If we cannot tell that it is you, we will ask you to prove your identity.',
        'If you believe we have not handled your data properly, you can complain to the Spanish Data Protection Agency (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).',
      ] },
      { h: '9. Security', p: ['We apply technical and organisational measures to protect your data: the website is always served encrypted (HTTPS), and access to client information is limited to the people who need it for their work.'] },
      { h: '10. Changes to this policy', p: ['If we change the way we process data, we will update this page and its date. If the change is significant and we have your contact details, we will let you know.'] },
    ],
  },
};
