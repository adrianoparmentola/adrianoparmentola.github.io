import { defineConfig } from 'astro/config';

// Sito statico su GitHub Pages, scelta "repo utente" (adrianoparmentola.github.io).
// base '/' è corretto per questo tipo di repo.
export default defineConfig({
  site: 'https://adrianoparmentola.github.io',
  base: '/',
  trailingSlash: 'always',
  // Indirizzi brevi (docs/brief.md):
  // /misuro è stampato nel QR del biglietto: porta alla pagina Misuro, da cui
  //   si passa alla pagina Sfida e al modulo. Cambiando qui la destinazione
  //   non serve ristampare i biglietti.
  // /sfida era nel QR della prima versione del biglietto: resta attivo.
  redirects: {
    '/misuro': '/it/metodo/',
    '/sfida': '/it/sfida/',
  },
  i18n: {
    locales: ['en', 'it', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
    },
  },
  image: {
    // I sorgenti in "wbsite assets" arrivano fino a 65MB: forziamo un limite
    // di qualità/servizio ragionevole invece di servire i pesi originali.
    remotePatterns: [],
  },
});
