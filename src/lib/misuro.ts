// Destinazione dell'azione principale di Misuro: la pagina Sfida, che porta
// la prova (dati di Parsa), i passi e il modulo Google incorporato.
// L'indirizzo del modulo vive in un solo punto: SFIDA_FORM_EMBED_URL in
// src/lib/sfida.ts.
import type { Lang } from '../i18n/ui';

export function misuroJoinHref(lang: Lang): string {
  return `/${lang}/sfida/`;
}

/** La pagina Sfida è interna al sito: si apre nella stessa scheda. */
export const misuroJoinIsExternal = () => false;
