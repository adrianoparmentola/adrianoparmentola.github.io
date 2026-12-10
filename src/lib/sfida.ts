// Pagina /{lang}/sfida/ — atterraggio del QR sul biglietto da visita Misuro.
// Il modulo è un Google Form (creato con lo script Apps Script della sfida):
// incolla qui il link "da incorporare" che lo script stampa nel log
// (finisce con "viewform?embedded=true"). Finché è vuoto la pagina mostra
// un ripiego con il link email.
import type { Lang } from '../i18n/ui';

export const SFIDA_FORM_EMBED_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdEOCXB88WAHUs1mKkfbwH8xqxw1eqtG7o7hgNyzguZ4T4GWA/viewform?embedded=true';

// Dati di Parsa, Self, Njite & King (2005), Cornell Hotel and Restaurant
// Administration Quarterly 46(3): 2.439 ristoranti a Columbus (Ohio),
// 1996–1999. Quota di indipendenti ancora aperti all'apertura, dopo 1 anno e
// dopo 3 anni. Lo studio non misura l'anno 2: nel grafico non c'è un punto.
export const SURVIVAL = { open: 100, year1: 73.84, year3: 38.64 };

interface SfidaCopy {
  seoTitle: string;
  kicker: string;
  h1: string;
  h1Muted: string;
  lead: string;
  cta: string;
  stat: { kicker: string; h2: string; h2Muted: string; y0: string; y1: string; y3: string; lost1: string; lost3: string; source: string };
  steps: { kicker: string; h2: string; items: { t: string; d: string }[] };
  form: { kicker: string; h2: string; lead: string; open: string; fallback: string; fallbackCta: string; subject: string };
  faq: { kicker: string; h2: string; items: { q: string; a: string }[]; more: string };
  privacy: { kicker: string; h2: string; rows: { k: string; v: string }[]; note: string };
}

export const sfidaCopy: Record<Lang, SfidaCopy> = {
  it: {
    seoTitle: 'Sfida Misuro · Un mese sul tuo locale',
    kicker: 'La sfida',
    h1: 'Un mese sul tuo locale.',
    h1Muted: 'Senza costi.',
    lead: 'Osservo il servizio, misuro tempi, errori e sprechi, riprogetto i punti critici e ti mostro i risultati con i tuoi numeri.',
    cta: 'Accetta la sfida ↓',
    stat: {
      kicker: 'Perché misurare',
      h2: '6 ristoranti indipendenti su 10',
      h2Muted: 'chiudono entro 3 anni.',
      y0: 'apertura',
      y1: '1 anno',
      y3: '3 anni',
      lost1: 'chiude nel primo anno',
      lost3: 'ha chiuso entro 3 anni',
      source: 'Fonte: Parsa, Self, Njite & King (2005), Cornell Hotel and Restaurant Administration Quarterly · 2.439 ristoranti, Columbus (Ohio).',
    },
    steps: {
      kicker: 'Come funziona',
      h2: 'Tre passaggi',
      items: [
        { t: 'Compili il modulo', d: 'Meno di un minuto: che locale hai, dove ti costa di più, come vuoi essere ricontattato.' },
        { t: 'Ci sentiamo', d: 'Ti ricontatto nel modo che hai scelto e capiamo insieme da dove partire.' },
        { t: 'Un mese di lavoro', d: 'Osservo e misuro il servizio, propongo le modifiche e alla fine ti mostro i numeri.' },
      ],
    },
    form: {
      kicker: 'Il modulo',
      h2: 'Accetta la sfida',
      lead: 'Due pagine: tre scelte veloci, poi i tuoi contatti.',
      open: 'Apri il modulo in una nuova scheda ↗',
      fallback: 'Il modulo è in arrivo. Nel frattempo scrivimi e ti ricontatto io.',
      fallbackCta: 'Scrivimi un\'email',
      subject: 'Sfida Misuro',
    },
    faq: {
      kicker: 'Domande',
      h2: 'Prima che tu lo chieda',
      items: [
        { q: 'Quanto costa?', a: 'Nulla. Il lavoro fa parte della mia ricerca all\'Università di Bologna.' },
        { q: 'Cosa devo mettere io?', a: 'Accesso per osservare il servizio e un contatto per i dati.' },
        { q: 'Che fine fanno i miei dati?', a: 'Sono riservati. Decidi tu quali cifre si possono usare.' },
        { q: 'E se non ne esce nulla di utile?', a: 'Ogni proposta si basa su un dato misurato. Se il dato non la sostiene, non la propongo.' },
      ],
      more: 'Il metodo completo e le altre domande →',
    },
    privacy: {
      kicker: 'Privacy',
      h2: 'Informativa sul modulo',
      rows: [
        { k: 'Titolare', v: 'Adriano Parmentola, Bologna' },
        { k: 'Contatto', v: 'adrianoparmentola03@gmail.com' },
        { k: 'Dati', v: 'Quelli che inserisci nel modulo: tipo di locale, problemi indicati, preferenze di contatto, nome, locale, telefono o email.' },
        { k: 'Perché', v: 'Solo per ricontattarti su questa candidatura. Base giuridica: il tuo consenso.' },
        { k: 'Strumenti', v: 'Google Forms e Google Fogli (Google come fornitore del servizio).' },
        { k: 'Per quanto', v: 'Fino a 12 mesi dall\'invio, o prima se ritiri il consenso.' },
        { k: 'I tuoi diritti', v: 'Accesso, rettifica, cancellazione e revoca del consenso, scrivendo all\'email qui sopra. Puoi anche rivolgerti al Garante per la protezione dei dati personali.' },
      ],
      note: 'I dati non vengono venduti né usati per pubblicità.',
    },
  },

  en: {
    seoTitle: 'Misuro challenge · One month on your restaurant',
    kicker: 'The challenge',
    h1: 'One month on your restaurant.',
    h1Muted: 'Free of charge.',
    lead: 'I observe your service, measure waiting times, order errors and waste, redesign the weak points and show you the results in your own numbers.',
    cta: 'Take the challenge ↓',
    stat: {
      kicker: 'Why measure',
      h2: '6 in 10 independent restaurants',
      h2Muted: 'close within 3 years.',
      y0: 'opening',
      y1: '1 year',
      y3: '3 years',
      lost1: 'close in the first year',
      lost3: 'closed within 3 years',
      source: 'Source: Parsa, Self, Njite & King (2005), Cornell Hotel and Restaurant Administration Quarterly · 2,439 restaurants, Columbus (Ohio).',
    },
    steps: {
      kicker: 'How it works',
      h2: 'Three steps',
      items: [
        { t: 'Fill in the form', d: 'Under a minute: your type of venue, where it costs you most, how you want to be contacted.' },
        { t: 'We talk', d: 'I get back to you the way you chose and we decide together where to start.' },
        { t: 'One month of work', d: 'I observe and measure the service, propose changes and show you the numbers at the end.' },
      ],
    },
    form: {
      kicker: 'The form',
      h2: 'Take the challenge',
      lead: 'Two pages: three quick choices, then your contact details.',
      open: 'Open the form in a new tab ↗',
      fallback: 'The form is on its way. In the meantime, write to me and I will get back to you.',
      fallbackCta: 'Send me an email',
      subject: 'Misuro challenge',
    },
    faq: {
      kicker: 'Questions',
      h2: 'Before you ask',
      items: [
        { q: 'How much does it cost?', a: 'Nothing. The work is part of my research at the University of Bologna.' },
        { q: 'What do I need to provide?', a: 'Access to observe the service and one contact person for the data.' },
        { q: 'What happens to my data?', a: 'It stays confidential. You decide which figures can be used.' },
        { q: 'What if nothing useful comes out?', a: 'Every proposal rests on a measured figure. If the figure does not support it, I do not propose it.' },
      ],
      more: 'The full method and more questions →',
    },
    privacy: {
      kicker: 'Privacy',
      h2: 'Form privacy notice',
      rows: [
        { k: 'Controller', v: 'Adriano Parmentola, Bologna (Italy)' },
        { k: 'Contact', v: 'adrianoparmentola03@gmail.com' },
        { k: 'Data', v: 'What you enter in the form: type of venue, issues selected, contact preferences, name, venue, phone or email.' },
        { k: 'Purpose', v: 'Only to contact you about this application. Legal basis: your consent.' },
        { k: 'Tools', v: 'Google Forms and Google Sheets (Google as service provider).' },
        { k: 'Retention', v: 'Up to 12 months from submission, or earlier if you withdraw consent.' },
        { k: 'Your rights', v: 'Access, rectification, erasure and withdrawal of consent by writing to the email above. You may also lodge a complaint with the Italian Data Protection Authority (Garante).' },
      ],
      note: 'Data is never sold or used for advertising.',
    },
  },

  es: {
    seoTitle: 'Reto Misuro · Un mes en tu local',
    kicker: 'El reto',
    h1: 'Un mes en tu local.',
    h1Muted: 'Sin coste.',
    lead: 'Observo el servicio, mido tiempos, errores y desperdicio, rediseño los puntos críticos y te muestro los resultados con tus propios números.',
    cta: 'Acepta el reto ↓',
    stat: {
      kicker: 'Por qué medir',
      h2: '6 de cada 10 restaurantes independientes',
      h2Muted: 'cierran en 3 años.',
      y0: 'apertura',
      y1: '1 año',
      y3: '3 años',
      lost1: 'cierra el primer año',
      lost3: 'cerró en 3 años',
      source: 'Fuente: Parsa, Self, Njite & King (2005), Cornell Hotel and Restaurant Administration Quarterly · 2.439 restaurantes, Columbus (Ohio).',
    },
    steps: {
      kicker: 'Cómo funciona',
      h2: 'Tres pasos',
      items: [
        { t: 'Rellenas el formulario', d: 'Menos de un minuto: qué local tienes, dónde te cuesta más y cómo quieres que te contacte.' },
        { t: 'Hablamos', d: 'Te contacto como hayas elegido y vemos juntos por dónde empezar.' },
        { t: 'Un mes de trabajo', d: 'Observo y mido el servicio, propongo cambios y al final te enseño los números.' },
      ],
    },
    form: {
      kicker: 'El formulario',
      h2: 'Acepta el reto',
      lead: 'Dos páginas: tres elecciones rápidas y luego tus datos de contacto.',
      open: 'Abrir el formulario en otra pestaña ↗',
      fallback: 'El formulario llega pronto. Mientras tanto, escríbeme y te contacto yo.',
      fallbackCta: 'Escríbeme un email',
      subject: 'Reto Misuro',
    },
    faq: {
      kicker: 'Preguntas',
      h2: 'Antes de que lo preguntes',
      items: [
        { q: '¿Cuánto cuesta?', a: 'Nada. El trabajo forma parte de mi investigación en la Universidad de Bolonia.' },
        { q: '¿Qué tengo que aportar?', a: 'Acceso para observar el servicio y un contacto para los datos.' },
        { q: '¿Qué pasa con mis datos?', a: 'Son confidenciales. Tú decides qué cifras se pueden usar.' },
        { q: '¿Y si no sale nada útil?', a: 'Cada propuesta se basa en un dato medido. Si el dato no la respalda, no la propongo.' },
      ],
      more: 'El método completo y más preguntas →',
    },
    privacy: {
      kicker: 'Privacidad',
      h2: 'Información sobre el formulario',
      rows: [
        { k: 'Responsable', v: 'Adriano Parmentola, Bolonia (Italia)' },
        { k: 'Contacto', v: 'adrianoparmentola03@gmail.com' },
        { k: 'Datos', v: 'Lo que introduces en el formulario: tipo de local, problemas indicados, preferencias de contacto, nombre, local, teléfono o email.' },
        { k: 'Para qué', v: 'Solo para contactarte sobre esta solicitud. Base jurídica: tu consentimiento.' },
        { k: 'Herramientas', v: 'Google Forms y Hojas de cálculo de Google (Google como proveedor del servicio).' },
        { k: 'Conservación', v: 'Hasta 12 meses desde el envío, o antes si retiras el consentimiento.' },
        { k: 'Tus derechos', v: 'Acceso, rectificación, supresión y retirada del consentimiento escribiendo al email indicado. También puedes reclamar ante la autoridad italiana de protección de datos (Garante).' },
      ],
      note: 'Los datos no se venden ni se usan para publicidad.',
    },
  },
};
